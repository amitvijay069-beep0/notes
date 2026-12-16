const CACHE_NAME = "my-private-notes-v4";

const APP_FILES = [
    "./",
    "./index.html"
];

// INSTALL AND CACHE APP

self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(APP_FILES);
        })
    );

    self.skipWaiting();
});

// ACTIVATE SERVICE WORKER

self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {
            return Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );
        })
    );

    self.clients.claim();
});

// OPEN APP OFFLINE

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    if (event.request.mode === "navigate") {

        event.respondWith(

            fetch(event.request).catch(() => {

                return caches.match("./index.html");

            })

        );
    }
});
