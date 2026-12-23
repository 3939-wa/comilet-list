const CACHE = 'comiket-v1';

  // 最初に開いたとき、ページを保存する
  self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE).then(c => c.add('./')));
  });

  // 保存したものがあればすぐ表示し、電波があれば裏で新しくする
  self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET') return;
    e.respondWith(caches.open(CACHE).then(async c => {
      const saved = await c.match(e.request);
      const latest = fetch(e.request).then(res => {
        if (res.ok) c.put(e.request, res.clone());
        return res;
      });
      if (saved) {
        e.waitUntil(latest.catch(() => {}));
        return saved;
      }
      return latest;
    }));
  });