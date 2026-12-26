// Serves the site, and joins the app file back together: one static file may
// be at most 25 MiB, so build.sh cuts the APK into parts.
import apk from './apk.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (/^\/hadi\/?$/.test(url.pathname)) return Response.redirect(new URL('/', url), 302); // its first address
    if (url.pathname !== '/Aqim.apk') return env.ASSETS.fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const etag = `"${apk.sha256}"`;
    const headers = new Headers({
      'Content-Type': 'application/vnd.android.package-archive',
      'Content-Disposition': `attachment; filename="Aqim-${apk.version}.apk"`,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=300',
      ETag: etag,
    });

    // A download that was cut carries on from where it stopped.
    let from = 0, to = apk.size - 1, status = 200;
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('Range') ?? '');
    const condition = request.headers.get('If-Range');
    if (range && (!condition || condition === etag)) {
      from = Number(range[1]);
      if (range[2]) to = Math.min(to, Number(range[2]));
      if (from > to) {
        return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${apk.size}` } });
      }
      status = 206;
      headers.set('Content-Range', `bytes ${from}-${to}/${apk.size}`);
    }
    const length = to - from + 1;
    if (request.method === 'HEAD') {
      headers.set('Content-Length', String(length));
      return new Response(null, { status, headers });
    }

    const { readable, writable } = new FixedLengthStream(length);
    join(env, url.origin, from, to, writable).catch((error) => console.error('apk', error));
    return new Response(readable, { status, headers });
  },
};

async function join(env, origin, from, to, writable) {
  try {
    for (let i = Math.floor(from / apk.part); i * apk.part <= to; i++) {
      const start = i * apk.part;
      const part = await env.ASSETS.fetch(`${origin}/apk/${apk.version}/${i}.bin`);
      if (!part.ok) throw new Error(`part ${i}: ${part.status}`);
      const size = Math.min(apk.part, apk.size - start);
      const first = Math.max(0, from - start), last = Math.min(size, to - start + 1);
      const body = first || last < size ? part.body.pipeThrough(slice(first, last)) : part.body;
      await body.pipeTo(writable, { preventClose: true });
    }
    await writable.close();
  } catch (error) {
    await writable.abort(error).catch(() => {});
    throw error;
  }
}

function slice(first, last) {
  let at = 0;
  return new TransformStream({
    transform(chunk, out) {
      const a = Math.max(0, first - at), b = Math.min(chunk.byteLength, last - at);
      if (a < b) out.enqueue(chunk.subarray(a, b));
      at += chunk.byteLength;
    },
  });
}
