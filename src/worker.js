export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // 友好路径重写：/mobile -> /mobile.html
    if (pathname === '/mobile' || pathname === '/mobile/') {
      const target = new URL('/mobile.html', url.origin);
      return env.ASSETS.fetch(new Request(target, request));
    }

    // 可选：代理 Yahoo Finance 延迟行情接口（纯静态部署到 Pages/Vercel 时前端会自动回退到本地快照）
    if (pathname === '/api/yahoo/chart') {
      const ticker = (url.searchParams.get('ticker') || '').trim();
      const range = (url.searchParams.get('range') || '3mo').trim();
      const interval = (url.searchParams.get('interval') || '1d').trim();

      if (!/^[A-Za-z0-9.^=-]{1,20}$/.test(ticker)) {
        return Response.json({ ok: false, error: 'invalid_ticker' }, { status: 400 });
      }

      const upstream = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(
        ticker
      )}?range=${encodeURIComponent(range)}&interval=${encodeURIComponent(interval)}`;

      try {
        const resp = await fetch(upstream, {
          headers: { 'User-Agent': 'Mozilla/5.0' },
          cf: { cacheTtl: 120, cacheEverything: true },
        });
        if (!resp.ok) {
          return Response.json({ ok: false, status: resp.status }, { status: 502 });
        }
        const data = await resp.json();
        return Response.json(
          { ok: true, data },
          { headers: { 'Cache-Control': 'public, max-age=120' } }
        );
      } catch {
        return Response.json({ ok: false, error: 'upstream_failed' }, { status: 502 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
