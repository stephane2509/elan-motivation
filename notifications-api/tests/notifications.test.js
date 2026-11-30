import test from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LANGUAGE,
  getTranslations,
  generateLocalizedQuote,
  generateNotificationQuote,
  resolveLanguage,
  SUPPORTED_LANGUAGES
} from "../../src/js/i18n.js";
import notificationWorker, { nextReminderTimestamp } from "../src/worker.js";

function localClock(date, timeZone) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(date);
}

test("daily reminders use the requested local time", () => {
  const beforeNine = new Date("2026-01-15T07:30:00Z");
  const next = new Date(nextReminderTimestamp(beforeNine, "Europe/Paris", "09:00"));
  assert.equal(localClock(next, "Europe/Paris"), "09:00");
  assert.equal(next.toISOString(), "2026-01-15T08:00:00.000Z");
});

test("daily reminders move to tomorrow after today's local reminder", () => {
  const afterNine = new Date("2026-01-15T08:01:00Z");
  const next = new Date(nextReminderTimestamp(afterNine, "Europe/Paris", "09:00"));
  assert.equal(localClock(next, "Europe/Paris"), "09:00");
  assert.equal(next.toISOString(), "2026-01-16T08:00:00.000Z");
});

test("daily reminders preserve local time across daylight-saving changes", () => {
  const beforeNine = new Date("2026-03-29T00:30:00Z");
  const next = new Date(nextReminderTimestamp(beforeNine, "Europe/Paris", "09:00"));
  assert.equal(localClock(next, "Europe/Paris"), "09:00");
  assert.equal(next.toISOString(), "2026-03-29T07:00:00.000Z");
});

test("localized daily thoughts are stable by date and default to English", () => {
  const date = new Date("2026-11-30T00:00:00Z");
  const english = generateLocalizedQuote(date, "en-GB");
  assert.deepEqual(english, generateLocalizedQuote(date, "en"));
  assert.match(english.text, /[A-Za-z]/);
  assert.equal(DEFAULT_LANGUAGE, "en");
  assert.equal(resolveLanguage(undefined), "en");
  assert.equal(resolveLanguage("unsupported-language"), "en");
  assert.equal(resolveLanguage("ar-MA"), "ar");
  assert.equal(resolveLanguage("it_IT"), "it");
});

test("every supported language has a complete interface dictionary", () => {
  const expectedKeys = Object.keys(getTranslations("fr")).sort();
  for (const language of SUPPORTED_LANGUAGES) {
    const translations = getTranslations(language);
    assert.deepEqual(Object.keys(translations).sort(), expectedKeys, language);
    assert.ok(Object.values(translations).every((value) => typeof value === "string" && value.length > 0), language);
  }
});

test("daily reflections are thoughtful and do not repeat within fifteen days", () => {
  for (const language of SUPPORTED_LANGUAGES) {
    const reflections = Array.from({ length: 15 }, (_, offset) => {
      const date = new Date(Date.UTC(2026, 10, 1 + offset));
      return generateLocalizedQuote(date, language);
    });

    assert.equal(new Set(reflections.map(({ text }) => text)).size, reflections.length, language);
    assert.ok(reflections.every(({ text }) => text.includes("?") || text.includes("؟")), language);
    assert.ok(reflections.every(({ category }) => category.length > 0), language);
  }
});

test("each language has a full 64,000-day reflection cycle", () => {
  for (const language of SUPPORTED_LANGUAGES) {
    const reflections = Array.from({ length: 64001 }, (_, offset) => {
      const date = new Date(Date.UTC(2026, 0, 1 + offset));
      return generateLocalizedQuote(date, language).text;
    });

    assert.equal(new Set(reflections.slice(0, 64000)).size, 64000, language);
    assert.equal(reflections[0], reflections[64000], language);
  }
});

test("push reminders use the same localized thought as the page", () => {
  const date = new Date("2026-11-30T00:00:00Z");
  for (const language of SUPPORTED_LANGUAGES) {
    assert.equal(
      generateNotificationQuote(date, language).body,
      generateLocalizedQuote(date, language).text
    );
  }
});

test("subscription endpoints reject JSON that is not an object", async () => {
  const response = await notificationWorker.fetch(new Request(
    "https://notifications.example/api/v1/subscriptions",
    {
      method: "POST",
      headers: {
        Origin: "https://stephane2509.github.io",
        "Content-Type": "application/json"
      },
      body: "null"
    }
  ), { ALLOWED_ORIGIN: "https://stephane2509.github.io" });

  assert.equal(response.status, 400);
});
