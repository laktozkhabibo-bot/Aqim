// The meeting place for «وردي»: one Durable Object holds one session.
// It stores nicknames, daily page numbers and the members' messages; no accounts.
import { DurableObject } from 'cloudflare:workers';

const PAGES = 604;
const MAX_MEMBERS = 50;
const MAX_EVENTS = 60;
const KEEP_DAYS = 60;
const READING_NOW_MS = 4 * 60_000;
const CODE_LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 8;
const PHRASES = 9;
const MAX_MESSAGES = 150;
const MESSAGE_LETTERS = 400;
const MESSAGE_DAYS = 30;
/** Messages one member may send in a minute. */
const MESSAGE_PACE = 12;
const MAX_BARRED = 200;
/** Why a message or a member is reported, in the order the app lists them. */
const REASONS = 5;
/** Reports one member may send in an hour. */
const REPORT_PACE = 6;
const REPORT_DAYS = 90;
const SURAHS = 114;
/** Phones older than 1.3 expect these fields; there is no shared khatma. */
const LEGACY = { round: 1, covered: '0'.repeat(PAGES), claims: {} };
/** Kinds of news that no longer exist. */
const RETIRED = ['juz', 'khatma', 'claimed'];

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

/** Keeps line breaks and the joiners that Persian and emoji need. */
const cleanMessage = (value) => {
  if (typeof value !== 'string') throw new Refusal(400, 'bad_text');
  const text = value
    .replace(/\r\n?/g, '\n')
    .replace(/[^\P{C}\n\u200c\u200d]/gu, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  if (text.length === 0 || Array.from(text).length > MESSAGE_LETTERS) throw new Refusal(400, 'bad_text');
  return text;
};

/** A random number the app made for itself; only its digest is kept. */
const phoneOf = async (body) =>
  typeof body.phone === 'string' && /^[0-9a-f]{32}$/.test(body.phone) ? digest(body.phone) : null;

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

/** A wird is so many pages of the reader's own choosing, or one surah every day. */
const wirdOf = (body) => {
  const wird = { target: whole(body.target, 1, PAGES, 'bad_target'), surah: null };
  if (body.surah == null) return wird;
  const from = whole(body.surah.from, 1, PAGES, 'bad_target');
  return {
    target: wird.target,
    surah: { number: whole(body.surah.number, 1, SURAHS, 'bad_target'), from, upTo: whole(body.surah.upTo, from, PAGES, 'bad_target') },
  };
};

/** How many of [pages] count towards the member's wird. */
const counted = (member, pages) =>
  member.surah ? pages.filter((p) => p >= member.surah.from && p <= member.surah.upTo).length : pages.length;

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

  /** Carries out what was decided on each report (see README), and forgets old ones. */
  async scheduled(_, env) {
    const decided = await env.REPORTS.prepare(
      'SELECT id, code, member, message, action FROM reports WHERE action IS NOT NULL AND done_at IS NULL LIMIT 50',
    ).all();
    for (const report of decided.results) {
      await env.ROOMS.get(env.ROOMS.idFromName(report.code)).judge(report);
      await env.REPORTS.prepare('UPDATE reports SET done_at = ? WHERE id = ?').bind(new Date().toISOString(), report.id).run();
    }
    const oldest = new Date(Date.now() - REPORT_DAYS * 86_400_000).toISOString();
    await env.REPORTS.prepare('DELETE FROM reports WHERE at < ?').bind(oldest).run();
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

  /** «delete» takes the message away, «remove» its writer as well, «close» the whole session. */
  async judge({ action, member, message }) {
    return this.ctx.blockConcurrencyWhile(async () => {
      this.room = await this.ctx.storage.get('room');
      if (!this.room) return;
      if (action === 'close') return this.ctx.storage.deleteAll();
      this.members = await this.ctx.storage.list({ prefix: 'm:' });
      if (message !== null) this.room.chat = this.chat().filter((m) => m.n !== message);
      const other = this.members.get(`m:${member}`);
      if (action === 'remove' && other) {
        this.bar(other);
        await this.erase(other);
      } else {
        await this.ctx.storage.put('room', this.room);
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
    me.phone ??= await phoneOf(body);
    switch (action) {
      case 'GET':
        return this.view(me);
      case 'POST read':
        return this.read(me, body);
      case 'POST cheer':
        return this.cheer(me, body);
      case 'POST say':
        return this.say(me, body);
      case 'POST unsay':
        return this.unsay(me, body);
      case 'POST block':
        return this.block(me, body);
      case 'POST report':
        return this.report(me, body);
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
    const phone = await phoneOf(body);
    if (phone && this.room.barred?.includes(phone)) throw new Refusal(403, 'barred');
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
      ...wirdOf(body),
      hidden: body.hidden === true,
      days: {},
      total: 0,
      now: null,
      seenAt: Date.now(),
      phone: await phoneOf(body),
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
      if (counted(me, before) < me.target && counted(me, me.days[day]) >= me.target) this.note(me, 'goal');
      for (const old of Object.keys(me.days)) if (Number(old) < today - KEEP_DAYS) delete me.days[old];
    }
    me.seenAt = Date.now();
    await this.save(me);
    return this.view(me);
  }

  /** Removes pages counted by mistake, and the news they made. */
  takeBack(me, day, undo) {
    if (!Array.isArray(undo) || undo.length > PAGES) throw new Refusal(400, 'bad_pages');
    const pages = undo.map((page) => whole(page, 1, PAGES, 'bad_pages'));
    const read = me.days[day] ?? [];
    const removed = read.filter((page) => pages.includes(page));
    if (removed.length === 0) return;
    me.days[day] = read.filter((page) => !removed.includes(page));
    if (me.days[day].length === 0) delete me.days[day];
    me.total -= removed.length;
    if (counted(me, me.days[day] ?? []) < me.target) {
      const last = this.room.events.findLast((e) => e.kind === 'goal' && e.by === me.id);
      if (last && Date.now() - last.at < 86_400_000) this.room.events = this.room.events.filter((e) => e !== last);
    }
    this.room.events = this.room.events.filter(
      (e) => e.by !== me.id || !(e.kind === 'read' && removed.includes(e.from) && e.count <= removed.length),
    );
  }

  /** A ready phrase, sent with one tap from the member's row. */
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

  /** A message to all; [to] holds the ids called with "@", or "all". */
  async say(me, body) {
    const text = cleanMessage(body.text);
    const called = body.to ?? [];
    if (!Array.isArray(called) || called.length > MAX_MEMBERS) throw new Refusal(400, 'bad_text');
    const to = [...new Set(called)].filter((id) => id === 'all' || (id !== me.id && this.members.has(`m:${id}`)));
    const chat = this.chat();
    if (chat.filter((m) => m.by === me.id && Date.now() - m.at < 60_000).length >= MESSAGE_PACE) {
      throw new Refusal(429, 'slow_down');
    }
    const message = { n: this.room.nextEvent++, at: Date.now(), by: me.id, text, to };
    this.room.chat = [...chat, message].slice(-MAX_MESSAGES);
    me.seenAt = Date.now();
    await this.save(me);
    return this.view(me);
  }

  /** Takes a message back; the owner may take back anyone's. */
  async unsay(me, body) {
    const message = this.chat().find((m) => m.n === body.n);
    if (!message) return this.view(me);
    if (message.by !== me.id && this.room.owner !== me.id) throw new Refusal(403, 'not_owner');
    this.room.chat = this.chat().filter((m) => m !== message);
    await this.save(me);
    return this.view(me);
  }

  /** Messages young enough to keep, oldest first. */
  chat() {
    return (this.room.chat ?? []).filter((m) => Date.now() - m.at < MESSAGE_DAYS * 86_400_000);
  }

  async edit(me, body) {
    if (body.nick !== undefined) me.name = cleanName(body.nick, 24);
    if (body.target !== undefined) Object.assign(me, wirdOf(body));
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
    if (body.bar === true) this.bar(other);
    await this.erase(other);
    return this.view(me);
  }

  /** The same phone cannot come back with the code. Saved by the caller. */
  bar(member) {
    if (member.phone) this.room.barred = [...(this.room.barred ?? []), member.phone].slice(-MAX_BARRED);
  }

  /** What a blocked member writes is no longer sent to [me], even if they leave and return. */
  async block(me, body) {
    const other = this.members.get(`m:${body.id}`);
    if (!other || other.id === me.id) throw new Refusal(404, 'no_member');
    const rest = (me.blocked ?? []).filter((b) => b !== other.id && b !== other.phone);
    me.blocked = body.on === false ? rest : [...rest, other.id, ...(other.phone ? [other.phone] : [])].slice(-2 * MAX_BARRED);
    await this.save(me);
    return this.view(me);
  }

  hasBlocked(me, member) {
    return member.id !== me.id && (me.blocked ?? []).some((b) => b === member.id || b === member.phone);
  }

  /** Copies a member's name, or one message, to the list the developer reviews. */
  async report(me, body) {
    const reason = whole(body.reason, 0, REASONS - 1, 'bad_reason');
    const message = body.n == null ? null : this.chat().find((m) => m.n === body.n);
    const other = this.members.get(`m:${message ? message.by : body.id}`);
    if (message === undefined || !other || other.id === me.id) throw new Refusal(404, 'no_member');
    const recent = (me.reports ?? []).filter((at) => Date.now() - at < 3_600_000);
    if (recent.length >= REPORT_PACE) throw new Refusal(429, 'slow_down');
    await this.env.REPORTS.prepare(
      'INSERT INTO reports (at, code, session, reporter, member, name, message, text, reason) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    )
      .bind(
        new Date().toISOString(), this.room.code, this.room.name, me.id,
        other.id, other.name, message?.n ?? null, message?.text ?? null, reason,
      )
      .run();
    me.reports = [...recent, Date.now()];
    await this.save(me);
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
    this.room.chat = this.chat().filter((m) => m.by !== member.id);
    if (this.room.owner === member.id) {
      const oldest = [...this.members.values()].sort((a, b) => a.joinedAt - b.joinedAt)[0];
      this.room.owner = oldest.id;
    }
    await this.ctx.storage.delete(`m:${member.id}`);
    await this.ctx.storage.put('room', this.room);
  }

  forgetReading(id) {
    this.room.events = this.room.events.filter((e) => e.by !== id || !['read', 'goal'].includes(e.kind));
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
    const blocked = new Set(members.filter((m) => this.hasBlocked(me, m)).map((m) => m.id));
    return {
      code: room.code,
      name: room.name,
      owner: room.owner,
      ...LEGACY,
      events: room.events.filter((e) => !RETIRED.includes(e.kind) && !blocked.has(e.by)).toReversed(),
      chat: this.chat().filter((m) => !blocked.has(m.by)),
      serverTime: Date.now(),
      members: members.map((m) => {
        const shown = { id: m.id, name: m.name, hidden: m.hidden, joinedAt: m.joinedAt, ...(blocked.has(m.id) && { blocked: true }) };
        if (m.hidden && m.id !== me.id) return shown;
        const reading = m.now && Date.now() - m.now.at < READING_NOW_MS ? m.now.page : null;
        const days = Object.fromEntries(
          Object.entries(m.days).map(([day, pages]) => [day, counted(m, pages)]),
        );
        return { ...shown, target: m.target, surah: m.surah?.number ?? null, total: m.total, days, reading, seenAt: m.seenAt };
      }),
    };
  }
}
