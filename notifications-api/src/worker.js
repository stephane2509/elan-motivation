import { buildPushPayload } from "@block65/webcrypto-web-push";
import {
  generateNotificationQuote,
  resolveLanguage,
  SUPPORTED_LANGUAGES
} from "../../src/js/i18n.js";

const BATCH_SIZE = 20;
const RETRY_DELAY_MS = 5 * 60 * 1000;
const MAX_RETRIES = 3;
const MAX_BODY_LENGTH = 16000;
const SUPPORTED_LANGUAGE_SET = new Set(SUPPORTED_LANGUAGES);
const ALLOWED_PUSH_HOSTS = [
  "fcm.googleapis.com",
  "web.push.apple.com",
  "push.apple.com",
  "push.services.mozilla.com"
];

function jsonResponse(body, status, origin, env) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin"
  });
  if (origin && origin === env.ALLOWED_ORIGIN) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "Content-Type");
    headers.set("Access-Control-Max-Age", "86400");
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function localDateParts(date, timeZone) {
  const values = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const parts = Object.fromEntries(values.map((part) => [part.type, part.value]));
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour),
    minute: Number(parts.minute)
  };
}

function timestampForLocalTime(year, month, day, hour, minute, timeZone) {
  const wanted = Date.UTC(year, month - 1, day, hour, minute);
  let timestamp = wanted;

  for (let attempt = 0; attempt < 4; attempt += 1) {
    const parts = localDateParts(new Date(timestamp), timeZone);
    const represented = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
    const difference = wanted - represented;
    timestamp += difference;
    if (difference === 0) break;
  }
  return timestamp;
}

export function nextReminderTimestamp(now, timeZone, sendTime) {
  const [hour, minute] = sendTime.split(":").map(Number);
  const localNow = localDateParts(now, timeZone);
  let candidate = timestampForLocalTime(
    localNow.year, localNow.month, localNow.day, hour, minute, timeZone
  );

  if (candidate <= now.getTime()) {
    const nextLocalDay = new Date(Date.UTC(localNow.year, localNow.month - 1, localNow.day + 1));
    candidate = timestampForLocalTime(
      nextLocalDay.getUTCFullYear(),
      nextLocalDay.getUTCMonth() + 1,
      nextLocalDay.getUTCDate(),
      hour,
      minute,
      timeZone
    );
  }
  return candidate;
}

function localDateKey(date, timeZone) {
  const parts = localDateParts(date, timeZone);
  return [
    parts.year,
    String(parts.month).padStart(2, "0"),
    String(parts.day).padStart(2, "0")
  ].join("-");
}

function localDateForQuote(date, timeZone) {
  const parts = localDateParts(date, timeZone);
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day));
}

function validPushEndpoint(value) {
  try {
    const endpoint = new URL(value);
    return endpoint.protocol === "https:"
      && !endpoint.username
      && !endpoint.password
      && ALLOWED_PUSH_HOSTS.some((host) => endpoint.hostname === host || endpoint.hostname.endsWith(`.${host}`));
  } catch (error) {
    return false;
  }
}

function validSubscription(subscription) {
  return subscription
    && typeof subscription.endpoint === "string"
    && validPushEndpoint(subscription.endpoint)
    && subscription.keys
    && typeof subscription.keys.p256dh === "string"
    && subscription.keys.p256dh.length >= 32
    && typeof subscription.keys.auth === "string"
    && subscription.keys.auth.length >= 16;
}

function isValidTimeZone(value) {
  if (typeof value !== "string" || value.length > 100) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: value });
    return true;
  } catch (error) {
    return false;
  }
}

async function saveSubscription(request, env, origin) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_LENGTH) {
    return jsonResponse({ error: "Request body is too large." }, 413, origin, env);
  }

  const text = await request.text();
  if (text.length > MAX_BODY_LENGTH) {
    return jsonResponse({ error: "Request body is too large." }, 413, origin, env);
  }

  let body;
  try {
    body = JSON.parse(text);
  } catch (error) {
    return jsonResponse({ error: "Request body must be valid JSON." }, 400, origin, env);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return jsonResponse({ error: "Subscription preferences are invalid." }, 400, origin, env);
  }

  const language = resolveLanguage(body.language);
  if (!/^[\da-f-]{36}$/i.test(body.id || "")
    || !validSubscription(body.subscription)
    || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(body.time || "")
    || !isValidTimeZone(body.timeZone)
    || !SUPPORTED_LANGUAGE_SET.has(language)) {
    return jsonResponse({ error: "Subscription preferences are invalid." }, 400, origin, env);
  }

  const now = new Date();
  const nextSendAt = nextReminderTimestamp(now, body.timeZone, body.time);
  await env.DB.prepare(`
    INSERT INTO subscriptions (
      id, endpoint, subscription_json, time_zone, language, send_time,
      next_send_at, last_sent_date, retry_count, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, 0, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      endpoint = excluded.endpoint,
      subscription_json = excluded.subscription_json,
      time_zone = excluded.time_zone,
      language = excluded.language,
      send_time = excluded.send_time,
      next_send_at = excluded.next_send_at,
      retry_count = 0,
      updated_at = excluded.updated_at
  `).bind(
    body.id,
    body.subscription.endpoint,
    JSON.stringify(body.subscription),
    body.timeZone,
    language,
    body.time,
    nextSendAt,
    now.getTime(),
    now.getTime()
  ).run();

  return jsonResponse({ ok: true }, 200, origin, env);
}

async function removeSubscription(id, env, origin) {
  if (!/^[\da-f-]{36}$/i.test(id)) {
    return jsonResponse({ error: "Subscription id is invalid." }, 400, origin, env);
  }
  await env.DB.prepare("DELETE FROM subscriptions WHERE id = ?").bind(id).run();
  return jsonResponse({ ok: true }, 200, origin, env);
}

async function sendReminder(row, env, now) {
  const dateKey = localDateKey(now, row.time_zone);
  if (row.last_sent_date === dateKey) {
    await env.DB.prepare(`
      UPDATE subscriptions SET next_send_at = ?, retry_count = 0, updated_at = ? WHERE id = ?
    `).bind(
      nextReminderTimestamp(now, row.time_zone, row.send_time),
      now.getTime(),
      row.id
    ).run();
    return;
  }

  let subscription;
  try {
    subscription = JSON.parse(row.subscription_json);
  } catch (error) {
    console.error("Stored push subscription is invalid:", row.id);
    await env.DB.prepare("DELETE FROM subscriptions WHERE id = ?").bind(row.id).run();
    return;
  }

  try {
    const quote = generateNotificationQuote(localDateForQuote(now, row.time_zone), row.language);
    const payload = await buildPushPayload({
      data: JSON.stringify(quote),
      options: { ttl: 3600, urgency: "normal", topic: "elan-daily" }
    }, subscription, {
      subject: env.VAPID_SUBJECT,
      publicKey: env.VAPID_PUBLIC_KEY,
      privateKey: env.VAPID_PRIVATE_KEY
    });
    const response = await fetch(subscription.endpoint, payload);

    if (response.status === 404 || response.status === 410) {
      await env.DB.prepare("DELETE FROM subscriptions WHERE id = ?").bind(row.id).run();
      return;
    }
    if (!response.ok) {
      throw new Error(`Push service returned ${response.status}`);
    }

    await env.DB.prepare(`
      UPDATE subscriptions
      SET next_send_at = ?, last_sent_date = ?, retry_count = 0, updated_at = ?
      WHERE id = ?
    `).bind(
      nextReminderTimestamp(now, row.time_zone, row.send_time),
      dateKey,
      now.getTime(),
      row.id
    ).run();
  } catch (error) {
    const retries = row.retry_count + 1;
    console.error("Daily push delivery failed:", row.id, error);
    const retryAt = retries <= MAX_RETRIES
      ? now.getTime() + RETRY_DELAY_MS
      : nextReminderTimestamp(now, row.time_zone, row.send_time);
    await env.DB.prepare(`
      UPDATE subscriptions
      SET next_send_at = ?, retry_count = ?, updated_at = ?
      WHERE id = ?
    `).bind(retryAt, retries <= MAX_RETRIES ? retries : 0, now.getTime(), row.id).run();
  }
}

async function deliverDueReminders(env) {
  const now = new Date();
  const due = await env.DB.prepare(`
    SELECT id, subscription_json, time_zone, language, send_time, next_send_at, last_sent_date, retry_count
    FROM subscriptions
    WHERE next_send_at <= ?
    ORDER BY next_send_at
    LIMIT ?
  `).bind(now.getTime(), BATCH_SIZE).all();

  for (const row of due.results) {
    await sendReminder(row, env, now);
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin");
    if (!origin || origin !== env.ALLOWED_ORIGIN) {
      return jsonResponse({ error: "Origin is not allowed." }, 403, null, env);
    }
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin"
        }
      });
    }

    const url = new URL(request.url);
    if (url.pathname === "/api/v1/config" && request.method === "GET") {
      if (!env.VAPID_PUBLIC_KEY) {
        return jsonResponse({ error: "Push notifications are not configured." }, 503, origin, env);
      }
      return jsonResponse({ applicationServerKey: env.VAPID_PUBLIC_KEY }, 200, origin, env);
    }

    if (url.pathname === "/api/v1/subscriptions" && request.method === "POST") {
      try {
        return await saveSubscription(request, env, origin);
      } catch (error) {
        console.error("Could not save push subscription:", error);
        return jsonResponse({ error: "Could not save the notification settings." }, 500, origin, env);
      }
    }

    const deleteMatch = url.pathname.match(/^\/api\/v1\/subscriptions\/([\da-f-]{36})$/i);
    if (deleteMatch && request.method === "DELETE") {
      try {
        return await removeSubscription(deleteMatch[1], env, origin);
      } catch (error) {
        console.error("Could not remove push subscription:", error);
        return jsonResponse({ error: "Could not remove the notification settings." }, 500, origin, env);
      }
    }

    return jsonResponse({ error: "Not found." }, 404, origin, env);
  },

  async scheduled(controller, env) {
    try {
      await deliverDueReminders(env);
    } catch (error) {
      console.error("Scheduled notification run failed:", error);
      throw error;
    }
  }
};
