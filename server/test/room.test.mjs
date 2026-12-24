// Run: NODE_PATH with miniflare 4 installed, then `node --test server/test`.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { after, before, test } from 'node:test';

const { Miniflare } = createRequire(process.env.MINIFLARE_FROM ?? import.meta.url)('miniflare');
let mf;
const options = (limit) => ({
  modules: true,
  scriptPath: new URL('../src/index.js', import.meta.url).pathname,
  compatibilityDate: '2026-06-01',
  durableObjects: { ROOMS: { className: 'Room', useSQLite: true } },
  ratelimits: { DOOR: { namespace_id: '1001', simple: { limit, period: 60 } } },
});
before(() => { mf = new Miniflare(options(1000)); });
after(() => mf.dispose());

const day = new Date().toISOString().slice(0, 10);
async function call(method, path, body, who) {
  const response = await mf.dispatchFetch(`http://x/v1/sessions${path}`, {
    method,
    headers: who ? { authorization: `Bearer ${who.id}.${who.token}` } : {},
    body: body === undefined ? undefined : typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { status: response.status, ...(await response.json()) };
}
const open = () => call('POST', '', { name: 'مجلس الفجر', nick: 'أحمد', target: 2 });
const join = (code, nick, more = {}) => call('POST', `/${code}/join`, { nick, target: 5, ...more });
const mine = (state, who) => state.members.find((m) => m.id === who.id);

test('reading shows for friends, once per page, and announces the goal', async () => {
  const a = await open();
  const b = await join(a.code, 'سارة');
  assert.equal(b.status, 200);
  await call('POST', `/${a.code}/read`, { day, pages: [2, 3], now: 3 }, a);
  await call('POST', `/${a.code}/read`, { day, pages: [2, 3, 4] }, a);
  const seen = await call('GET', `/${a.code}`, undefined, b);
  const ahmad = mine(seen, a);
  assert.equal(ahmad.total, 3);
  assert.deepEqual(Object.values(ahmad.days), [3]);
  assert.equal(ahmad.reading, 3);
  assert.equal(seen.events.filter((e) => e.kind === 'goal').length, 1);
  const reads = seen.events.filter((e) => e.kind === 'read');
  assert.equal(reads.length, 1);
  assert.deepEqual([reads[0].from, reads[0].upTo, reads[0].count], [2, 4, 3]);
  assert.equal(seen.covered.slice(0, 5), '01110');
  assert.ok(!JSON.stringify(seen).includes('"key"') && !JSON.stringify(seen).includes(a.token));
});

test('a page counted by mistake is taken back, unless a friend read it too', async () => {
  const a = await open();
  const b = await join(a.code, 'سارة');
  await call('POST', `/${a.code}/read`, { day, pages: [7, 8] }, a);
  await call('POST', `/${a.code}/read`, { day, pages: [8] }, b);
  const seen = await call('POST', `/${a.code}/read`, { day, pages: [], undo: [7, 8] }, a);
  assert.equal(seen.status, 200);
  assert.equal(mine(seen, a).total, 0);
  assert.equal(seen.covered.slice(6, 8), '01');
  assert.ok(!seen.events.some((e) => e.kind === 'read' && e.by === a.id));
});

test('hidden members reveal only their name, yet help the khatma', async () => {
  const a = await open();
  const b = await join(a.code, 'خفي', { hidden: true });
  await call('POST', `/${a.code}/read`, { day, pages: [10], now: 10 }, b);
  const seen = await call('GET', `/${a.code}`, undefined, a);
  assert.deepEqual(Object.keys(mine(seen, b)).sort(), ['hidden', 'id', 'joinedAt', 'name']);
  assert.equal(seen.covered[9], '1');
  assert.ok(!seen.events.some((e) => e.kind === 'read'));
  assert.equal(mine(await call('GET', `/${a.code}`, undefined, b), b).total, 1);
});

test('hiding later removes earlier reading lines', async () => {
  const a = await open();
  await call('POST', `/${a.code}/read`, { day, pages: [1, 2, 3] }, a);
  const after = await call('PATCH', `/${a.code}/me`, { hidden: true }, a);
  assert.ok(!after.events.some((e) => ['read', 'goal'].includes(e.kind)));
});

test('the last page closes the khatma and opens a new round', async () => {
  const a = await open();
  await call('POST', `/${a.code}/claim`, { juz: 1, on: true }, a);
  const all = Array.from({ length: 603 }, (_, i) => i + 1);
  let s = await call('POST', `/${a.code}/read`, { day, pages: all }, a);
  assert.equal(s.round, 1);
  assert.equal(s.events.filter((e) => e.kind === 'juz').length, 29);
  s = await call('POST', `/${a.code}/read`, { day, pages: [604] }, a);
  assert.equal(s.round, 2);
  assert.equal(s.events[0].kind, 'khatma');
  assert.ok(!s.covered.includes('1'));
  assert.deepEqual(s.claims, {});
});

test('a juz belongs to one member at a time', async () => {
  const a = await open();
  const b = await join(a.code, 'ب');
  assert.equal((await call('POST', `/${a.code}/claim`, { juz: 30, on: true }, a)).claims[30], a.id);
  assert.equal((await call('POST', `/${a.code}/claim`, { juz: 30, on: true }, b)).status, 409);
  assert.equal((await call('POST', `/${a.code}/claim`, { juz: 30, on: false }, b)).claims[30], a.id);
});

test('strangers and forged keys are refused', async () => {
  const a = await open();
  const b = await open();
  assert.equal((await call('GET', `/${a.code}`)).status, 401);
  assert.equal((await call('GET', `/${a.code}`, undefined, b)).status, 401);
  assert.equal((await call('GET', `/${a.code}`, undefined, { id: a.id, token: 'x' })).status, 401);
  assert.equal((await call('POST', `/${b.code}/remove`, { id: a.id }, b)).status, 404);
  assert.equal((await join('ZZZZZZZZ', 'x')).status, 404);
  assert.equal((await join('../..', 'x')).status, 404);
});

test('only the owner removes, and removal erases every trace', async () => {
  const a = await open();
  const b = await join(a.code, 'ضيف');
  assert.equal((await call('POST', `/${a.code}/remove`, { id: a.id }, b)).status, 403);
  await call('POST', `/${a.code}/read`, { day, pages: [7] }, b);
  const s = await call('POST', `/${a.code}/remove`, { id: b.id }, a);
  assert.ok(!JSON.stringify(s).includes('ضيف'));
  assert.equal((await call('GET', `/${a.code}`, undefined, b)).status, 401);
});

test('the owner leaving hands over; the last one out deletes the session', async () => {
  const a = await open();
  const b = await join(a.code, 'ب');
  await call('DELETE', `/${a.code}/me`, undefined, a);
  assert.equal((await call('GET', `/${a.code}`, undefined, b)).owner, b.id);
  await call('DELETE', `/${a.code}/me`, undefined, b);
  assert.equal((await join(a.code, 'ج')).status, 404);
});

test('bad input is refused, never stored', async () => {
  const a = await open();
  for (const body of [{ day, pages: [0] }, { day, pages: [605] }, { day, pages: [1.5] }, { day, pages: 'x' },
    { day: '2020-01-01', pages: [1] }, { day: 'x', pages: [1] }, '[]', '{']) {
    assert.equal((await call('POST', `/${a.code}/read`, body, a)).status, 400, JSON.stringify(body));
  }
  for (const nick of ['', '   ', 'x'.repeat(25), 7, '\u202e\u200b']) assert.equal((await join(a.code, nick)).status, 400);
  assert.equal((await call('POST', `/${a.code}/cheer`, { to: a.id, phrase: 0 }, a)).status, 404);
  assert.equal((await call('POST', `/${a.code}/read`, 'x'.repeat(9000), a)).status, 413);
});

test('a session holds fifty', async () => {
  const a = await open();
  const all = await Promise.all(Array.from({ length: 50 }, (_, i) => join(a.code, `ع${i}`)));
  assert.equal(all.filter((r) => r.status === 200).length, 49);
  assert.equal(all.filter((r) => r.status === 409).length, 1);
});

test('one cheer a minute to the same friend', async () => {
  const a = await open();
  const b = await join(a.code, 'ب');
  assert.equal((await call('POST', `/${a.code}/cheer`, { to: b.id, phrase: 1 }, a)).events[0].toName, 'ب');
  assert.equal((await call('POST', `/${a.code}/cheer`, { to: b.id, phrase: 1 }, a)).status, 429);
});

test('knocking too often is refused', async () => {
  await mf.setOptions(options(3));
  const codes = [];
  for (let i = 0; i < 5; i++) codes.push((await join('ZZZZZZZZ', 'x')).status);
  assert.deepEqual(codes, [404, 404, 404, 429, 429]);
});
