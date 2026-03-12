/* ============================================================
   小书屋 Service Worker  —  v1.0
   策略：
     · 核心文件  → Cache First（预缓存，离线可用）
     · Google Fonts → Stale-While-Revalidate（缓存后台刷新）
     · 其他跨域  → Network Only（不拦截）
   ============================================================ */

const VERSION   = 'xsw-v2';
const CORE_URLS = [
  '/reader/',
  '/reader/index.html',
  '/reader/manifest.json',
  '/reader/icons/icon-192.png',
  '/reader/icons/icon-512.png',
  '/reader/icons/icon-maskable.png',
];

/* ── Install：预缓存核心资源 ── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(CORE_URLS))
      .then(() => self.skipWaiting())          // 立即激活，不等旧 SW 退出
  );
});

/* ── Activate：删除旧版本缓存 ── */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== VERSION).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())        // 立即控制所有页面
  );
});

/* ── Fetch：拦截请求 ── */
self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);

  // 只处理 GET
  if (req.method !== 'GET') return;

  // Google Fonts：Stale-While-Revalidate
  if (url.hostname === 'fonts.googleapis.com' ||
      url.hostname === 'fonts.gstatic.com') {
    event.respondWith(swrStrategy(req));
    return;
  }

  // 同源请求：Cache First
  if (url.hostname === self.location.hostname) {
    event.respondWith(cacheFirstStrategy(req));
    return;
  }

  // 其他跨域（CDN 等）：直接走网络
});

/* ── Cache First ── */
async function cacheFirstStrategy(req) {
  const cached = await caches.match(req);
  if (cached) return cached;

  try {
    const res = await fetch(req);
    if (res.ok) {
      const cache = await caches.open(VERSION);
      cache.put(req, res.clone());
    }
    return res;
  } catch {
    // 导航请求离线时回退到主页
    if (req.mode === 'navigate') {
      const fallback = await caches.match('/reader/index.html');
      if (fallback) return fallback;
    }
    return new Response('离线中，请检查网络连接', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

/* ── Stale-While-Revalidate ── */
async function swrStrategy(req) {
  const cache  = await caches.open(VERSION);
  const cached = await cache.match(req);

  // 后台刷新
  const fetchAndCache = fetch(req).then(res => {
    if (res.ok) cache.put(req, res.clone());
    return res;
  }).catch(() => null);

  return cached ?? await fetchAndCache;
}
