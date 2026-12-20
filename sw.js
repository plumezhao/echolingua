const CACHE_VERSION = '4.5.3';
const CACHE_NAME = `echolingua-v${CACHE_VERSION}`;

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/app.css',
  './js/storage.js',
  './js/model.js',
  './js/migration.js',
  './js/fsrs.js',
  './js/audio.js',
  './js/ai.js',
  './js/listening-utils.js',
  './js/reading-writing-utils.js',
  './js/placement.js',
  './js/quiz-engine.js',
  './js/router.js',
  './js/ui/home.js',
  './js/ui/map.js',
  './js/ui/srs-view.js',
  './js/ui/quick-drill.js',
  './js/ui/content-factory.js',
  './js/ui/bilingual-bridge.js',
  './js/ui/stats.js',
  './js/ui/practice.js',
  './js/ui/reading-writing.js',
  './js/ui/settings.js',
  './data/curriculum-meta.js',
  './data/lexemes/seed-core.js',
  './data/lexemes/index.js',
  './data/levels/index.js',
  './data/audio/manifest.js'
];

// 全站按需词库（7）+ 全站关卡题库（24），供设置页一键离线预缓存
const OFFLINE_DATA_PACK = [
  './data/lexemes/en-a1.js',
  './data/lexemes/en-a2.js',
  './data/lexemes/en-b1.js',
  './data/lexemes/en-b2.js',
  './data/lexemes/bm-a1.js',
  './data/lexemes/bm-a2.js',
  './data/lexemes/bm-b1.js',
  './data/levels/en-ipa-u1.js',
  './data/levels/en-ipa-u2.js',
  './data/levels/en-ipa-u3.js',
  './data/levels/en-ipa-u4.js',
  './data/levels/en-ipa-u5.js',
  './data/levels/en-ipa-u6.js',
  './data/levels/en-phonics-u1.js',
  './data/levels/en-phonics-u2.js',
  './data/levels/en-phonics-u3.js',
  './data/levels/en-phonics-u4.js',
  './data/levels/en-phonics-u5.js',
  './data/levels/en-vocab-u1.js',
  './data/levels/en-vocab-u2.js',
  './data/levels/en-vocab-u3.js',
  './data/levels/en-vocab-u4.js',
  './data/levels/bm-pron-u1.js',
  './data/levels/bm-pron-u2.js',
  './data/levels/bm-affix-u1.js',
  './data/levels/bm-affix-u2.js',
  './data/levels/bm-affix-u3.js',
  './data/levels/bm-affix-u4.js',
  './data/levels/bm-vocab-u1.js',
  './data/levels/bm-vocab-u2.js',
  './data/levels/bm-vocab-u3.js'
];

const OPTIONAL_ASSETS = [
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      await Promise.allSettled(OPTIONAL_ASSETS.map((url) => cache.add(url)));
    })
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(async (keys) => {
      const oldKeys = keys.filter((k) => k !== CACHE_NAME);
      await Promise.all(oldKeys.map((k) => caches.delete(k)));
      await self.clients.claim();
      if (oldKeys.length > 0) {
        const clients = await self.clients.matchAll({ type: 'window' });
        clients.forEach((client) => {
          client.postMessage({ type: 'SW_UPDATED', version: CACHE_VERSION });
        });
      }
    })
  );
});

self.addEventListener('message', (e) => {
  if (e.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (e.data?.type === 'PRECACHE_OFFLINE_PACK') {
    const port = e.ports?.[0];
    e.waitUntil((async () => {
      try {
        const cache = await caches.open(CACHE_NAME);
        const results = await Promise.allSettled(
          OFFLINE_DATA_PACK.map(async (url) => {
            const res = await fetch(url);
            if (!res || !res.ok) throw new Error(url);
            await cache.put(url, res.clone());
          })
        );
        const cached = results.filter((r) => r.status === 'fulfilled').length;
        port?.postMessage({ ok: true, cached, total: OFFLINE_DATA_PACK.length });
      } catch (err) {
        port?.postMessage({ ok: false, message: err.message || '预缓存失败' });
      }
    })());
  }
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // 页面导航请求：网络优先，离线回退 ./index.html
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put('./index.html', clone));
        }
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }

  // 预生成本地音频：缓存优先，命中即播，未命中再拉取写入缓存
  if (url.pathname.includes('/data/audio/') && url.pathname.endsWith('.mp3')) {
    e.respondWith(
      caches.match(e.request).then((cached) => {
        if (cached) return cached;
        return fetch(e.request).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // data/ 下词库与关卡题库：网络优先，自动更新缓存，离线回退缓存
  if (url.pathname.includes('/data/')) {
    e.respondWith(
      fetch(e.request).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
          return res;
        }
        return caches.match(e.request).then((cached) => cached || res);
      }).catch(() => caches.match(e.request))
    );
    return;
  }

  // 应用壳核心代码与样式：Stale-While-Revalidate（缓存秒开 + 后台更新）
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const fetched = fetch(e.request).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});