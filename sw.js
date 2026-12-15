const APP_CACHE = 'math2320-guide-v3';
const AUDIO_CACHE = 'math2320-audio-v2';

const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './gestures.js',
  './prompt-generator.js',
  './app.js',
  './manifest.webmanifest',
  './icons/icon.svg',
  './Math_2320_45min_App_Ready/app_data.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) => cache.addAll(APP_SHELL)).catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== APP_CACHE && k !== AUDIO_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

/**
 * Build a spec-compliant 206 Partial Content response from a cached full MP3.
 * Required for reliable offline <audio> playback and scrubbing in iOS Safari & Chrome.
 */
async function buildRangeResponse(cachedResponse, rangeHeader) {
  const buf = await cachedResponse.arrayBuffer();
  const total = buf.byteLength;
  const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());

  if (!match) {
    return new Response(buf, {
      status: 200,
      headers: {
        'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
        'Accept-Ranges': 'bytes',
        'Content-Length': String(total),
      },
    });
  }

  let start;
  let end;
  if (match[1] === '' && match[2] !== '') {
    const suffix = parseInt(match[2], 10);
    start = Math.max(0, total - suffix);
    end = total - 1;
  } else {
    start = match[1] ? parseInt(match[1], 10) : 0;
    end = match[2] ? Math.min(total - 1, parseInt(match[2], 10)) : total - 1;
  }

  if (Number.isNaN(start) || Number.isNaN(end) || start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` },
    });
  }

  const chunk = buf.slice(start, end + 1);
  return new Response(chunk, {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Content-Type': cachedResponse.headers.get('Content-Type') || 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Content-Range': `bytes ${start}-${end}/${total}`,
      'Content-Length': String(chunk.byteLength),
    },
  });
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // 1. Offline-cached MP3s (including Range requests for seeking & iOS Safari)
  if (url.pathname.endsWith('.mp3')) {
    event.respondWith(
      (async () => {
        const audioCache = await caches.open(AUDIO_CACHE);
        const cached = await audioCache.match(url.href, { ignoreSearch: true });
        if (cached) {
          const rangeHeader = request.headers.get('range');
          if (rangeHeader) {
            return buildRangeResponse(cached, rangeHeader);
          }
          return cached;
        }
        return fetch(request);
      })()
    );
    return;
  }

  // 2. Navigation requests (opening PWA Home Screen icon while offline)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res.ok) {
            const clone = res.clone();
            caches.open(APP_CACHE).then((c) => c.put('./index.html', clone)).catch(() => undefined);
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 3. App shell, transcripts, and audio_segments.json
  event.respondWith(
    (async () => {
      const audioCache = await caches.open(AUDIO_CACHE);
      const cachedAsset = await audioCache.match(url.href, { ignoreSearch: true });
      if (cachedAsset && !navigator.onLine) return cachedAsset;

      try {
        const res = await fetch(request);
        if (res.ok && res.type === 'basic') {
          const clone = res.clone();
          caches.open(APP_CACHE).then((c) => c.put(request, clone)).catch(() => undefined);
        }
        return res;
      } catch (_) {
        return cachedAsset || (await caches.match(request)) || Response.error();
      }
    })()
  );
});
