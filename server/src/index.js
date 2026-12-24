// The meeting place for «وردي»: one Durable Object holds one session.
// Only nicknames, daily page numbers and fixed phrases are stored; no accounts.
import { DurableObject } from 'cloudflare:workers';

const PAGES = 604;
const JUZ = 30;
const MAX_MEMBERS = 50;
const MAX_EVENTS = 60;
const KEEP_DAYS = 60;
const READING_NOW_MS = 4 * 60_000;
const CODE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 8;
const PHRASES = 5;
/** First page of each juz in the 604-page Madinah mushaf. */
const JUZ_START = [
  1, 22, 42, 62, 82, 102, 121, 142, 162, 182, 201, 222, 242, 262, 282,
  302, 322, 342, 362, 382, 402, 422, 442, 462, 482, 502, 522, 542, 562, 582,
];

class Refusal extends Error {
  constructor(status, code) {
    super(code);
    this.status = status;
  }
}

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const random = (length) => {
  const bytes = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(bytes, (b) => CODE_LETTERS[b % CODE_LETTERS.length]).join('');
};

const digest = async (text) => {
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('');
};

const sameText = (a, b) => {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
};

/** Drops control and direction-override characters, so a name cannot disturb the list. */
const cleanName = (value, limit) => {
  if (typeof value !== 'string') throw new Refusal(400, 'bad_name');
  const name = value.replace(/[\p{Cc}\p{Cf}\p{Co}\p{Cn}]/gu, '').replace(/\s+/g, ' ').trim();
  const letters = Array.from(name);
  if (letters.length === 0 || letters.length > limit) throw new Refusal(400, 'bad_name');
  return name;
};

const whole = (value, low, high, code) => {
  if (!Number.isInteger(value) || value < low || value > high) throw new Refusal(400, code);
  return value;
};

const dayNumber = (day) => {
  if (typeof day !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(day)) throw new Refusal(400, 'bad_day');
  const at = Date.parse(`${day}T00:00:00Z`);
  if (Number.isNaN(at)) throw new Refusal(400, 'bad_day');
  return Math.round(at / 86_400_000);
};

const juzOf = (page) => JUZ_START.findLastIndex((start) => start <= page) + 1;

export default {
  async fetch(request, env) {
    try {
      const path = new URL(request.url).pathname.split('/').filter(Boolean);
      if (path[0] !== 'v1' || path[1] !== 'sessions') throw new Refusal(404, 'not_found');
      const length = Number(request.headers.get('content-length') ?? 0);
      if (length > 8_192) throw new Refusal(413, 'too_large');
      const text = request.method === 'GET' ? '' : await request.text();
      if (text.length > 8_192) throw new Refusal(413, 'too_large');
      let body;
      try {
        body = text ? JSON.parse(text) : {};
      } catch {
        throw new Refusal(400, 'bad_json');
      }
      if (body === null || typeof body !== 'object' || Array.isArray(body)) throw new Refusal(400, 'bad_json');

      const creating = path.length === 2 && request.method === 'POST';
      const joining = path[3] === 'join';
      if (creating || joining) {
        const from = request.headers.get('cf-connecting-ip') ?? 'local';
        const { success } = await env.DOOR.limit({ key: from });
        if (!success) throw new Refusal(429, 'slow_down');
      }
      const code = creating ? random(CODE_LENGTH) : String(path[2] ?? '').toUpperCase();
      if (code.length !== CODE_LENGTH || [...code].some((c) => !CODE_LETTERS.includes(c))) {
        throw new Refusal(404, 'no_session');
      }
      const room = env.ROOMS.get(env.ROOMS.idFromName(code));
      const action = creating ? 'create' : `${request.method} ${path[3] ?? ''}`.trim();
      const answer = await room.handle(action, body, request.headers.get('authorization') ?? '', code);
      return json(answer.body, answer.status);
    } catch (error) {
      if (error instanceof Refusal) return json({ error: error.message }, error.status);
      console.error(error);
      return json({ error: 'server' }, 500);
    }
  },
};

export class Room extends DurableObject {
  /** Runs one request at a time; refusals travel as values because errors lose their class. */
  async handle(action, body, authorization, code) {
    return this.ctx.blockConcurrencyWhile(async () => {
      try {
        return { status: 200, body: await this.route(action, body, authorization, code) };
      } catch (error) {
        if (error instanceof Refusal) return { status: error.status, body: { error: error.message } };
        console.error(error);
        return { status: 500, body: { error: 'server' } };
      }
    });
  }

  async route(action, body, authorization, code) {
    this.room = await this.ctx.storage.get('room');
    if (action === 'create') return this.create(body, code);
    if (!this.room) throw new Refusal(404, 'no_session');
    this.members = await this.ctx.storage.list({ prefix: 'm:' });
    if (action === 'POST join') return this.join(body);
    const me = await this.identify(authorization);
    switch (action) {
      case 'GET':
        return this.view(me);
      case 'POST read':
        return this.read(me, body);
      case 'POST claim':
        return this.claim(me, body);
      case 'POST cheer':
        return this.cheer(me, body);
      case 'PATCH me':
        return this.edit(me, body);
      case 'DELETE me':
        return this.leave(me);
      case 'POST remove':
        return this.remove(me, body);
      default:
        throw new Refusal(404, 'not_found');
    }
  }

  async identify(authorization) {
    const [id, token] = authorization.replace(/^Bearer /, '').split('.');
    const member = this.members.get(`m:${id}`);
    if (!member || !token || !sameText(member.key, await digest(token))) throw new Refusal(401, 'not_member');
    return member;
  }

  async create(body, code) {
    if (this.room) throw new Refusal(409, 'try_again');
    this.room = {
      code,
      name: cleanName(body.name, 40),
      createdAt: Date.now(),
      round: 1,
      covered: '0'.repeat(PAGES),
      claims: {},
      events: [],
      nextEvent: 1,
    };
    this.members = new Map();
    const joined = await this.admit(body);
    this.room.owner = joined.member.id;
    await this.save(joined.member);
    return { ...this.view(joined.member), id: joined.member.id, token: joined.token };
  }

  async join(body) {
    if (this.members.size >= MAX_MEMBERS) throw new Refusal(409, 'full');
    const joined = await this.admit(body);
    this.note(joined.member, 'joined');
    await this.save(joined.member);
    return { ...this.view(joined.member), id: joined.member.id, token: joined.token };
  }

  async admit(body) {
    const token = random(32);
    const member = {
      id: random(10),
      key: await digest(token),
      joinedAt: Date.now(),
      name: cleanName(body.nick, 24),
      target: whole(body.target, 1, PAGES, 'bad_target'),
      hidden: body.hidden === true,
      days: {},
      total: 0,
      now: null,
      seenAt: Date.now(),
    };
    this.members.set(`m:${member.id}`, member);
    return { member, token };
  }

  /** Records pages for a day. Sending the same page twice changes nothing. */
  async read(me, body) {
    const day = dayNumber(body.day);
    const today = Date.now() / 86_400_000;
    if (day > today + 1 || day < today - 8) throw new Refusal(400, 'bad_day');
    if (!Array.isArray(body.pages) || body.pages.length > PAGES) throw new Refusal(400, 'bad_pages');
    const pages = body.pages.map((page) => whole(page, 1, PAGES, 'bad_pages'));
    if (body.now != null) me.now = { page: whole(body.now, 1, PAGES, 'bad_pages'), at: Date.now() };
    if (body.undo !== undefined) this.takeBack(me, day, body.undo);
    const before = me.days[day] ?? [];
    const fresh = [...new Set(pages)].filter((page) => !before.includes(page));
    if (fresh.length > 0) {
      me.days[day] = [...before, ...fresh].sort((a, b) => a - b);
      me.total += fresh.length;
      this.noteReading(me, fresh);
      if (before.length < me.target && me.days[day].length >= me.target) this.note(me, 'goal');
      this.cover(me, fresh);
      for (const old of Object.keys(me.days)) if (Number(old) < today - KEEP_DAYS) delete me.days[old];
    }
    me.seenAt = Date.now();
    await this.save(me);
    return this.view(me);
  }

  /** Removes pages counted by mistake; a page someone else also read stays lit. */
  takeBack(me, day, undo) {
    if (!Array.isArray(undo) || undo.length > PAGES) throw new Refusal(400, 'bad_pages');
    const pages = undo.map((page) => whole(page, 1, PAGES, 'bad_pages'));
    const counted = me.days[day] ?? [];
    const removed = counted.filter((page) => pages.includes(page));
    if (removed.length === 0) return;
    me.days[day] = counted.filter((page) => !removed.includes(page));
    if (me.days[day].length === 0) delete me.days[day];
    me.total -= removed.length;
    this.members.set(`m:${me.id}`, me);
    const kept = new Set([...this.members.values()].flatMap((m) => Object.values(m.days).flat()));
    const cells = [...this.room.covered];
    for (const page of removed) if (!kept.has(page)) cells[page - 1] = '0';
    this.room.covered = cells.join('');
    this.room.events = this.room.events.filter(
      (e) => e.by !== me.id || !(e.kind === 'read' && removed.includes(e.from) && e.count <= removed.length),
    );
  }

  /** Lights pages in the shared khatma, and starts a new round when all are lit. */
  cover(me, pages) {
    const cells = [...this.room.covered];
    const touched = new Set();
    for (const page of pages) {
      if (cells[page - 1] === '0') touched.add(juzOf(page));
      cells[page - 1] = '1';
    }
    this.room.covered = cells.join('');
    for (const juz of touched) {
      const end = JUZ_START[juz] ?? PAGES + 1;
      if (!cells.slice(JUZ_START[juz - 1] - 1, end - 1).includes('0')) this.note(me, 'juz', { juz });
    }
    if (!cells.includes('0')) {
      this.push({ kind: 'khatma', round: this.room.round });
      this.room.round += 1;
      this.room.covered = '0'.repeat(PAGES);
      this.room.claims = {};
    }
  }

  async claim(me, body) {
    const juz = whole(body.juz, 1, JUZ, 'bad_juz');
    const holder = this.room.claims[juz];
    if (body.on === true) {
      if (holder && holder !== me.id) throw new Refusal(409, 'taken');
      if (!holder) {
        this.room.claims[juz] = me.id;
        this.push({ kind: 'claimed', by: me.id, name: me.name, juz });
      }
    } else if (holder === me.id) {
      delete this.room.claims[juz];
    }
    await this.save(me);
    return this.view(me);
  }

  /** Fixed phrases only: no free text means nothing to moderate. */
  async cheer(me, body) {
    const phrase = whole(body.phrase, 0, PHRASES - 1, 'bad_phrase');
    const to = this.members.get(`m:${body.to}`);
    if (!to || to.id === me.id) throw new Refusal(404, 'no_member');
    const recent = this.room.events.some(
      (e) => e.kind === 'cheer' && e.by === me.id && e.to === to.id && Date.now() - e.at < 60_000,
    );
    if (recent) throw new Refusal(429, 'slow_down');
    this.push({ kind: 'cheer', by: me.id, name: me.name, to: to.id, toName: to.name, phrase });
    await this.save(me);
    return this.view(me);
  }

  async edit(me, body) {
    if (body.nick !== undefined) me.name = cleanName(body.nick, 24);
    if (body.target !== undefined) me.target = whole(body.target, 1, PAGES, 'bad_target');
    if (body.hidden !== undefined) {
      me.hidden = body.hidden === true;
      if (me.hidden) this.forgetReading(me.id);
    }
    await this.save(me);
    return this.view(me);
  }

  async leave(me) {
    await this.erase(me);
    return { left: true };
  }

  async remove(me, body) {
    if (this.room.owner !== me.id) throw new Refusal(403, 'not_owner');
    const other = this.members.get(`m:${body.id}`);
    if (!other || other.id === me.id) throw new Refusal(404, 'no_member');
    await this.erase(other);
    return this.view(me);
  }

  /** Deletes everything about a member; the last one out deletes the session. */
  async erase(member) {
    this.members.delete(`m:${member.id}`);
    if (this.members.size === 0) {
      await this.ctx.storage.deleteAll();
      return;
    }
    this.room.events = this.room.events.filter((e) => e.by !== member.id && e.to !== member.id);
    for (const [juz, holder] of Object.entries(this.room.claims)) {
      if (holder === member.id) delete this.room.claims[juz];
    }
    if (this.room.owner === member.id) {
      const oldest = [...this.members.values()].sort((a, b) => a.joinedAt - b.joinedAt)[0];
      this.room.owner = oldest.id;
    }
    await this.ctx.storage.delete(`m:${member.id}`);
    await this.ctx.storage.put('room', this.room);
  }

  forgetReading(id) {
    this.room.events = this.room.events.filter((e) => e.by !== id || !['read', 'goal', 'juz'].includes(e.kind));
  }

  note(member, kind, extra = {}) {
    if (member.hidden && kind !== 'joined') return;
    this.push({ kind, by: member.id, name: member.name, ...extra });
  }

  /** Pages read in one sitting grow a single line instead of flooding the feed. */
  noteReading(me, pages) {
    if (me.hidden) return;
    const last = this.room.events.findLast((e) => e.kind === 'read' && e.by === me.id);
    const low = Math.min(...pages);
    const high = Math.max(...pages);
    if (last && Date.now() - last.at < 45 * 60_000 && low >= last.from && low <= last.upTo + 1) {
      last.upTo = Math.max(last.upTo, high);
      last.count += pages.length;
      last.at = Date.now();
      this.room.events = [...this.room.events.filter((e) => e !== last), last];
      return;
    }
    this.push({ kind: 'read', by: me.id, name: me.name, from: low, upTo: high, count: pages.length });
  }

  push(event) {
    const full = { n: this.room.nextEvent++, at: Date.now(), ...event };
    this.room.events = [...this.room.events, full].slice(-MAX_EVENTS);
  }

  async save(member) {
    await this.ctx.storage.put({ room: this.room, [`m:${member.id}`]: member });
  }

  /** What [me] may see. Hidden members show their name only. */
  view(me) {
    const room = this.room;
    const members = [...this.members.values()].sort((a, b) => a.joinedAt - b.joinedAt);
    return {
      code: room.code,
      name: room.name,
      owner: room.owner,
      round: room.round,
      covered: room.covered,
      claims: room.claims,
      events: room.events.toReversed(),
      serverTime: Date.now(),
      members: members.map((m) => {
        const shown = { id: m.id, name: m.name, hidden: m.hidden, joinedAt: m.joinedAt };
        if (m.hidden && m.id !== me.id) return shown;
        const reading = m.now && Date.now() - m.now.at < READING_NOW_MS ? m.now.page : null;
        const days = Object.fromEntries(
          Object.entries(m.days).map(([day, pages]) => [day, pages.length]),
        );
        return { ...shown, target: m.target, total: m.total, days, reading, seenAt: m.seenAt };
      }),
    };
  }
}
