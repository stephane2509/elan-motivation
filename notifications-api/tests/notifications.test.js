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
import { quoteThemes, REFLECTION_CYCLE_DAYS } from "../../src/js/reflection-corpus.js";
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

test("the translated corpus has four themes and forty unique fragments per group", () => {
  assert.equal(REFLECTION_CYCLE_DAYS, 256000);
  for (const language of SUPPORTED_LANGUAGES) {
    assert.equal(quoteThemes[language].length, 4, language);
    for (const theme of quoteThemes[language]) {
      assert.equal(theme.fragments.length, 3, `${language}: ${theme.category}`);
      for (const group of theme.fragments) {
        assert.equal(group.length, 40, `${language}: ${theme.category}`);
        assert.equal(new Set(group.map((phrase) => phrase.trim().toLocaleLowerCase(language))).size, 40,
          `${language}: ${theme.category}`);
      }
    }
  }
});

test("daily reflections stay within one theme and repeat after 256,000 days", () => {
  const keyThemes = {
    fr: ["Sagesse et temps", "Argent et abondance", "Nature humaine", "Maîtrise de soi"],
    en: ["Wisdom and time", "Money and abundance", "Human nature", "Self-mastery"],
    es: ["Sabiduría y tiempo", "Dinero y abundancia", "Naturaleza humana", "Autodominio"],
    it: ["Saggezza e tempo", "Denaro e abbondanza", "Natura umana", "Autodominio"],
    de: ["Weisheit und Zeit", "Geld und Fülle", "Menschliche Natur", "Selbstbeherrschung"],
    ar: ["الحكمة والزمن", "المال والوفرة", "الطبيعة البشرية", "ضبط النفس"],
    pt: ["Sabedoria e tempo", "Dinheiro e abundância", "Natureza humana", "Autodomínio"]
  };

  for (const language of SUPPORTED_LANGUAGES) {
    const seen = new Set();
    let firstReflection;
    for (let offset = 0; offset <= REFLECTION_CYCLE_DAYS; offset += 1) {
      const date = new Date(Date.UTC(2026, 0, 1 + offset));
      const quote = generateLocalizedQuote(date, language);
      if (offset === 0) firstReflection = quote.text;
      if (offset === REFLECTION_CYCLE_DAYS) {
        assert.equal(quote.text, firstReflection, language);
        continue;
      }
      assert.ok(keyThemes[language].includes(quote.category), `${language}: ${quote.category}`);
      assert.equal(seen.has(quote.text), false, `${language}: duplicate on day ${offset}`);
      seen.add(quote.text);
    }
    assert.equal(seen.size, REFLECTION_CYCLE_DAYS, language);
  }
});

test("push reminders use the same localized thought as the page", () => {
  const date = new Date("2026-11-30T00:00:00Z");
  for (const language of SUPPORTED_LANGUAGES) {
    const notification = generateNotificationQuote(date, language);
    assert.equal(
      notification.body,
      generateLocalizedQuote(date, language).text
    );
    assert.equal(notification.title, generateLocalizedQuote(date, language).category);
    assert.ok(notification.actionTitle.length > 0, language);
    assert.equal(notification.language, language);
  }
});

test("service worker presents a branded, localized notification with a read action", async () => {
  const listeners = new Map();
  const scope = "https://stephane2509.github.io/elan-motivation/";
  let shownNotification;
  let pushPromise;
  const previousSelf = Object.getOwnPropertyDescriptor(globalThis, "self");
  Object.defineProperty(globalThis, "self", {
    configurable: true,
    value: {
      addEventListener: (name, listener) => listeners.set(name, listener),
      registration: {
        scope,
        showNotification: async (...arguments_) => {
          shownNotification = arguments_;
        }
      }
    }
  });

  try {
    await import(`../../service-worker.js?test=${Date.now()}`);
    const payload = generateNotificationQuote(new Date("2026-11-30T00:00:00Z"), "ar");
    listeners.get("push")({
      data: { json: () => payload },
      waitUntil: (promise) => { pushPromise = promise; }
    });
    await pushPromise;

    const [title, options] = shownNotification;
    assert.equal(title, payload.title);
    assert.equal(options.body, payload.body);
    assert.equal(options.lang, "ar");
    assert.equal(options.dir, "rtl");
    assert.equal(options.image, `${scope}assets/icons/elan-512.png`);
    assert.equal(options.actions[0].action, "read-thought");
    assert.equal(options.actions[0].title, payload.actionTitle);
    assert.equal(options.tag, "elan-daily-thought");
    assert.equal(options.renotify, false);
  } finally {
    if (previousSelf) Object.defineProperty(globalThis, "self", previousSelf);
    else delete globalThis.self;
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
