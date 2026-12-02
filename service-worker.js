"use strict";

const CACHE_NAME = "elan-pwa-v12";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/css/style.css",
  "./src/js/app.js?v=12",
  "./src/js/i18n.js?v=10",
  "./src/js/reflection-corpus.js?v=1",
  "./src/js/reflection-corpus-fr.js?v=1",
  "./src/js/reflection-corpus-en.js?v=1",
  "./src/js/reflection-corpus-es.js?v=1",
  "./src/js/reflection-corpus-it.js?v=1",
  "./src/js/reflection-corpus-de.js?v=1",
  "./src/js/reflection-corpus-ar.js?v=1",
  "./src/js/reflection-corpus-pt.js?v=1",
  "./assets/icons/elan.svg",
  "./assets/icons/elan-192.png",
  "./assets/icons/elan-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("push", (event) => {
  let message = {};
  try {
    message = event.data ? event.data.json() : {};
  } catch (error) {
    console.error("Le contenu de la notification n'est pas valide :", error);
  }

  const title = typeof message.title === "string" ? message.title : "Élan";
  const body = typeof message.body === "string" ? message.body : "Un nouveau jour, une nouvelle possibilité.";
  const url = typeof message.url === "string" ? message.url : "./#citation";
  const language = typeof message.language === "string" && /^[a-z]{2}(?:-[a-z]{2})?$/i.test(message.language)
    ? message.language
    : "en";
  const actionTitle = typeof message.actionTitle === "string" ? message.actionTitle : "Read today's thought";
  const icon = new URL("./assets/icons/elan-192.png", self.registration.scope).href;

  event.waitUntil(self.registration.showNotification(title, {
    body,
    icon,
    badge: icon,
    image: new URL("./assets/icons/elan-512.png", self.registration.scope).href,
    lang: language,
    dir: language === "ar" ? "rtl" : "ltr",
    timestamp: Date.now(),
    actions: [{
      action: "read-thought",
      title: actionTitle,
      icon
    }],
    tag: "elan-daily-thought",
    renotify: false,
    data: {
      url,
      dateKey: typeof message.dateKey === "string" ? message.dateKey : ""
    }
  }));
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const fallback = new URL("./#citation", self.registration.scope).href;
  let targetUrl = fallback;
  try {
    const candidate = new URL(event.notification.data && event.notification.data.url, self.registration.scope);
    if (candidate.origin === self.location.origin) targetUrl = candidate.href;
  } catch (error) {
    console.error("Le lien de la notification n'est pas valide :", error);
  }

  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
    const existing = clients.find((client) => client.url.startsWith(self.registration.scope));
    if (existing) {
      existing.navigate(targetUrl);
      return existing.focus();
    }
    return self.clients.openWindow(targetUrl);
  }));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith("elan-pwa-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cachedResponse = await caches.match(request);
      if (cachedResponse) return cachedResponse;

      if (request.mode === "navigate") {
        const offlinePage = new URL("./index.html", self.registration.scope).href;
        const fallback = await caches.match(offlinePage);
        if (fallback) return fallback;
      }

      return Response.error();
    }
  })());
});
