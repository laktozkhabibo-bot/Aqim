// Serves the site, and joins the app's files back together: one static file may
// be at most 25 MiB, so build.sh cuts them into parts.
import downloads from './downloads.js';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (/^\/hadi\/?$/.test(url.pathname)) return Response.redirect(new URL('/', url), 302); // its first address
    const file = Object.hasOwn(downloads, url.pathname) && downloads[url.pathname];
    if (!file) return env.ASSETS.fetch(request);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }

    const etag = `"${file.sha256}"`;
    const headers = new Headers({
      'Content-Type': file.type,
      'Content-Disposition': `attachment; filename="${file.name}"`,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=300',
      ETag: etag,
    });

    // A download that was cut carries on from where it stopped.
    let from = 0, to = file.size - 1, status = 200;
    const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('Range') ?? '');
    const condition = request.headers.get('If-Range');
    if (range && (!condition || condition === etag)) {
      from = Number(range[1]);
      if (range[2]) to = Math.min(to, Number(range[2]));
      if (from > to) {
        return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${file.size}` } });
      }
      status = 206;
      headers.set('Content-Range', `bytes ${from}-${to}/${file.size}`);
    }
    const length = to - from + 1;
    if (request.method === 'HEAD') {
      headers.set('Content-Length', String(length));
      return new Response(null, { status, headers });
    }

    const { readable, writable } = new FixedLengthStream(length);
    join(env, url.origin, file, from, to, writable).catch((error) => console.error(file.name, error));
    return new Response(readable, { status, headers });
  },
};

async function join(env, origin, file, from, to, writable) {
  try {
    for (let i = Math.floor(from / file.part); i * file.part <= to; i++) {
      const start = i * file.part;
      const part = await env.ASSETS.fetch(`${origin}/parts/${file.name}/${String(i).padStart(2, '0')}.bin`);
      if (!part.ok) throw new Error(`part ${i}: ${part.status}`);
      const size = Math.min(file.part, file.size - start);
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
