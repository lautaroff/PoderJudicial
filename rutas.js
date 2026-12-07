/* Router liviano basado en hash-slugs (#vista/subvista?param=valor).
 * Funciona igual en Vercel (HTTPS) y en modo 100% offline (file://). */
(function () {
  'use strict';

  function safeDecode(s) {
    try { return decodeURIComponent(s); } catch { return s; }
  }

  function parse(hashStr) {
    const raw = String(hashStr == null ? (location.hash || '') : hashStr).replace(/^#/, '');
    if (!raw) {
      return { segments: [], params: new URLSearchParams(), raw: '' };
    }
    const qIdx = raw.indexOf('?');
    let pathPart = qIdx >= 0 ? raw.slice(0, qIdx) : raw;
    let queryPart = qIdx >= 0 ? raw.slice(qIdx + 1) : '';

    // Compatibilidad con hashes tipo #map=m2-familia (sin barras ni ?)
    if (!queryPart && pathPart.includes('=') && !pathPart.includes('/')) {
      queryPart = pathPart;
      pathPart = '';
    }

    const segments = pathPart
      .split('/')
      .filter(Boolean)
      .map(safeDecode);

    return {
      segments,
      params: new URLSearchParams(queryPart),
      raw
    };
  }

  function build(segments, paramsObj) {
    const cleanSegs = (Array.isArray(segments) ? segments : [segments])
      .filter(s => s !== null && s !== undefined && String(s) !== '')
      .map(s => encodeURIComponent(String(s)));

    const sp = new URLSearchParams();
    if (paramsObj instanceof URLSearchParams) {
      paramsObj.forEach((v, k) => {
        if (v !== null && v !== undefined && v !== '') sp.set(k, v);
      });
    } else if (paramsObj && typeof paramsObj === 'object') {
      Object.keys(paramsObj).forEach(k => {
        const v = paramsObj[k];
        if (v === null || v === undefined || v === '' || v === false) return;
        sp.set(k, v === true ? '1' : String(v));
      });
    }

    const path = cleanSegs.join('/');
    const query = sp.toString();
    if (!path && !query) return '';
    return '#' + path + (query ? '?' + query : '');
  }

  let lastHash = location.hash || '';
  const listeners = [];

  function write(segments, paramsObj, opts) {
    const nextHash = build(segments, paramsObj);
    const curHash = location.hash || '';
    if (nextHash === curHash) {
      lastHash = curHash;
      return;
    }
    lastHash = nextHash;
    const push = Boolean(opts && opts.push);
    const targetUrl = nextHash || (location.pathname + location.search);
    try {
      if (push && history.pushState) {
        history.pushState(null, '', targetUrl);
      } else if (history.replaceState) {
        history.replaceState(null, '', targetUrl);
      } else {
        location.hash = nextHash;
      }
    } catch {
      try { location.hash = nextHash; } catch {}
    }
  }

  function handleNav() {
    const curHash = location.hash || '';
    if (curHash === lastHash) return;
    lastHash = curHash;
    const parsed = parse(curHash);
    listeners.forEach(fn => {
      try { fn(parsed); } catch {}
    });
  }

  window.addEventListener('popstate', handleNav);
  window.addEventListener('hashchange', handleNav);

  window.PJMRoute = {
    parse,
    build,
    write,
    current() {
      return parse(location.hash || '');
    },
    onChange(fn) {
      if (typeof fn === 'function') listeners.push(fn);
    }
  };
})();
