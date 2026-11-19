// The office floor: a pixel-art view of the event log. Nothing here is decoration only:
// where an agent stands, what its monitor shows and every flying envelope comes from
// a real event (task started, handed to QA, reworked, mailed, filed).

import { ROOMS, CORE, SEATS, STATIONS, BOSS_ID, MANAGER_ID, KAIZEN_ID, QA_ID, LIBRARIAN_ID, activeAgents, findAgent } from './engine/roster.mjs';
import { drawBot, drawPerson, BASE } from './sprites.mjs';

const T = 16;            // art pixels per tile
const S = 3;             // device pixels per art pixel
const W = 36 * T, H = 24 * T;
const AISLE = 12;        // the corridor row everyone walks along
const DOORS = { boss: [6, 8], meet: [13, 8], front: [22, 8], studio: [6, 18], qa: [16, 18], library: [28, 18] };
const FLOORS = {
  wood: ['#B9875A', '#A9774C'], carpet: ['#3E4A6B', '#36415F'], tile: ['#D9DCE3', '#C9CDD6'],
  carpet2: ['#6C7A8F', '#64728A'],
};
const LABEL_FONT = '"Silkscreen", "Courier New", monospace';

const roomAt = (x, y) => ROOMS.find((r) => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) || ROOMS[3];

function route(from, to) {
  const fr = roomAt(from[0], from[1]); const tr = roomAt(to[0], to[1]);
  if (fr.id === tr.id) return [[to[0], from[1]], to];
  const pts = [];
  const fd = DOORS[fr.id];
  if (fd) pts.push([fd[0], from[1]], [fd[0], fd[1]], [fd[0], AISLE]); else pts.push([from[0], AISLE]);
  const td = DOORS[tr.id];
  if (td) pts.push([td[0], AISLE], [td[0], td[1]], [td[0], to[1]], to); else pts.push([to[0], AISLE], to);
  return pts;
}

const BUBBLE = {
  working: 'drafting', reworking: 'fixing', checking: 'checking', 'handing-in': 'for QA',
  reporting: 'done!', blocked: 'blocked', planning: 'planning', meeting: 'meeting', compiling: 'packing', filing: 'filing',
  arriving: 'first day', leaving: 'bye',
};

export class Floor {
  constructor(canvas, { onSelect } = {}) {
    this.cv = canvas;
    this.cv.width = W * S; this.cv.height = H * S;
    this.ctx = canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.onSelect = onSelect;
    this.skin = 'bots';
    this.selected = null;
    this.reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.actors = new Map();
    CORE.forEach((a, i) => this.actors.set(a.id, { agent: a, i, x: a.desk[0], y: a.desk[1], path: [], dest: a.desk.join(','), status: 'idle', phase: i * 0.7, step: 0 }));
    this.mails = [];
    this.statics = this.buildStatic();
    canvas.addEventListener('click', (e) => this.click(e));
    canvas.addEventListener('mousemove', (e) => { canvas.style.cursor = this.hit(e) ? 'pointer' : 'default'; });
    this.last = 0;
    const loop = (t) => { this.frame(t); this.raf = requestAnimationFrame(loop); };
    this.raf = requestAnimationFrame(loop);
  }

  // ---------- state in ----------
  update(state, skin) {
    this.skin = skin || 'bots';
    // The payroll decides who is on the floor: hires walk in, leavers walk out.
    for (const a of activeAgents(state)) {
      if (this.actors.has(a.id)) { this.actors.get(a.id).agent = a; continue; }
      const arriving = state.agents[a.id]?.status === 'arriving';
      const start = arriving && !this.reduced ? STATIONS.entrance : a.desk;
      this.actors.set(a.id, { agent: a, i: this.actors.size, x: start[0], y: start[1], path: [], dest: start.join(','), status: 'idle', phase: this.actors.size * 0.7, step: 0 });
    }
    for (const [id, actor] of this.actors) {
      const current = findAgent(state, id);
      if (!current || current.status === 'retired') {
        actor.leaving = true;
        if (this.reduced) { this.actors.delete(id); continue; }
      } else actor.agent = current;
      const st = state.agents[id] || { status: 'idle' };
      actor.status = actor.leaving ? 'leaving' : (st.status || 'idle');
      actor.note = st.note || '';
      const d = this.destination(actor);
      const key = d.join(',');
      if (key !== actor.dest) {
        actor.dest = key;
        const here = [Math.round(actor.x), Math.round(actor.y)];
        actor.path = this.reduced ? [d] : route(here, d);
        if (this.reduced) { actor.x = d[0]; actor.y = d[1]; actor.path = []; }
      }
    }
  }

  destination(actor) {
    const { agent, status, i } = actor;
    const spread = (p, n) => [p[0] + ((n % 4) - 1.5), p[1] + (n % 2)];
    if (status === 'leaving') return STATIONS.entrance;
    if (status === 'handing-in') return spread(STATIONS.qaDrop, i);
    if (status === 'reporting') return spread(STATIONS.bossDoor, i);
    if (agent.id === BOSS_ID && (status === 'meeting' || status === 'planning')) return STATIONS.meeting;
    if (agent.id === MANAGER_ID && status === 'meeting') return [STATIONS.meeting[0] + 2, STATIONS.meeting[1]];
    if (agent.id === KAIZEN_ID && status === 'meeting') return [STATIONS.meeting[0] - 2, STATIONS.meeting[1] + 1];
    if (agent.id === LIBRARIAN_ID && status === 'filing') return [32, 20];
    return agent.desk;
  }

  mail(from, to) {
    const a = this.actors.get(from); const b = this.actors.get(to);
    if (!a || !b || this.reduced) return;
    this.mails.push({ from: [a.x, a.y], to: [b.x, b.y], t: 0 });
    if (this.mails.length > 12) this.mails.shift();
  }

  select(id) { this.selected = id; }

  // ---------- input ----------
  toArt(e) {
    const r = this.cv.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  }
  hit(e) {
    const [x, y] = this.toArt(e);
    let best = null;
    for (const a of this.actors.values()) {
      const cx = a.x * T + T / 2; const by = a.y * T + T - 2;
      if (Math.abs(x - cx) < 10 && y < by + 4 && y > by - 24) best = a.agent.id;
    }
    return best;
  }
  click(e) { const id = this.hit(e); if (id && this.onSelect) this.onSelect(id); }

  // ---------- animation ----------
  frame(t) {
    const dt = Math.min(0.05, (t - (this.last || t)) / 1000);
    this.last = t;
    for (const [id, a] of this.actors) {
      a.phase += dt;
      if (a.leaving && !a.path.length) { this.actors.delete(id); continue; }  // out of the door
      if (!a.path.length) continue;
      const [tx, ty] = a.path[0];
      const dx = tx - a.x; const dy = ty - a.y;
      const dist = Math.hypot(dx, dy);
      const sp = 4.5 * dt;
      a.step += dt;
      if (dist <= sp) { a.x = tx; a.y = ty; a.path.shift(); } else { a.x += (dx / dist) * sp; a.y += (dy / dist) * sp; }
    }
    for (const m of this.mails) m.t += dt / 0.9;
    this.mails = this.mails.filter((m) => m.t < 1);
    this.draw(t);
  }

  // ---------- drawing ----------
  buildStatic() {
    const cv = document.createElement('canvas');
    cv.width = W * S; cv.height = H * S;
    const c = cv.getContext('2d');
    c.imageSmoothingEnabled = false;
    const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x * S), Math.round(y * S), Math.round(w * S), Math.round(h * S)); };

    // Floors
    for (const room of ROOMS) {
      const [a, b] = FLOORS[room.floor];
      for (let ty = room.y; ty < room.y + room.h; ty++) {
        for (let tx = room.x; tx < room.x + room.w; tx++) {
          if (room.floor === 'wood') { R(tx * T, ty * T, T, T, (ty % 2) ? a : b); R(tx * T + ((ty * 7) % T), ty * T, 1, T, b); }
          else if (room.floor === 'tile') R(tx * T, ty * T, T, T, (tx + ty) % 2 ? a : b);
          else { R(tx * T, ty * T, T, T, a); if ((tx * 3 + ty * 5) % 7 === 0) R(tx * T + 5, ty * T + 9, 2, 2, b); }
        }
      }
    }
    // Aisle runner
    R(0, AISLE * T + 2, W, T - 4, '#7E8CA2');
    for (let x = 0; x < W; x += 12) R(x, AISLE * T + T / 2 - 1, 6, 2, '#94A1B6');

    // Walls (with door gaps)
    const wall = '#1B2236'; const wallTop = '#2B3552';
    const hwall = (y, x0, x1, gaps) => {
      for (let x = x0; x < x1; x++) {
        if (gaps.some((g) => x >= g - 1 && x <= g)) continue;
        R(x * T, y * T - 3, T, 6, wall); R(x * T, y * T - 3, T, 2, wallTop);
      }
    };
    const vwall = (x, y0, y1) => { R(x * T - 3, y0 * T, 6, (y1 - y0) * T, wall); R(x * T - 3, y0 * T, 2, (y1 - y0) * T, wallTop); };
    hwall(8, 0, 36, [6, 13, 22]);
    hwall(18, 0, 36, [6, 16, 28]);
    vwall(9, 0, 8); vwall(19, 0, 8); vwall(12, 18, 24); vwall(22, 18, 24);
    R(0, 0, W, 6, wall); R(0, H - 6, W, 6, wall); R(0, 0, 6, H, wall); R(W - 6, 0, 6, H, wall);
    // Windows along the top wall
    for (let x = 1; x < 36; x += 3) { if (x === 9 || x === 19) continue; R(x * T + 2, 1, T * 2 - 4, 4, '#9FD3FF'); }

    const desk = (tx, ty, w = 22) => {
      const x = tx * T + T / 2 - w / 2; const y = (ty - 1) * T + 4;
      R(x, y + 8, w, 3, '#5B3B24');           // front edge
      R(x, y, w, 9, '#8B5E3C');               // top
      R(x + 1, y + 1, w - 2, 1, '#A87449');
      R(x + w / 2 - 5, y - 6, 10, 7, '#20263A'); // monitor
      R(x + w / 2 - 1, y + 1, 2, 2, '#20263A');
      R(x + 3, y + 3, 5, 3, '#E8E1D0');        // papers
    };
    // Every seat on the plan has a desk; a vacant desk is a seat the company can still fill.
    for (const s of SEATS) desk(s.at[0], s.at[1]);
    for (const c of CORE) if (c.id !== BOSS_ID) desk(c.desk[0], c.desk[1], c.id === QA_ID ? 30 : 22);
    // Boss's cabin: big desk, rug, frame with the IV-AI satellite, plant
    R(1 * T, 4 * T, 7 * T, 3 * T, '#7A2E3A'); R(1 * T + 3, 4 * T + 3, 7 * T - 6, 3 * T - 6, '#94404D');
    R(2 * T, 1.6 * T, 5 * T, 12, '#5B3B24'); R(2 * T, 1.6 * T - 2, 5 * T, 10, '#8B5E3C');
    R(4 * T - 2, 1.6 * T - 10, 14, 9, '#20263A');
    R(1 * T, 0.5 * T, 18, 16, '#F5B335'); R(1 * T + 2, 0.5 * T + 2, 14, 12, '#13203A');
    drawBot(c, (1 * T + 9) * S, (0.5 * T + 14) * S, S * 0.75 > 1 ? 2 : 1, '#F5B335');
    plant(c, R, 8 * T - 4, 1 * T);
    // War room: table, chairs, whiteboard
    R(10.5 * T, 3 * T, 6 * T, 2.4 * T, '#5B3B24'); R(10.5 * T, 3 * T - 2, 6 * T, 2.4 * T - 2, '#8B5E3C');
    for (let i = 0; i < 5; i++) { R(11 * T + i * 18, 2.3 * T, 8, 6, '#2B3552'); R(11 * T + i * 18, 5.6 * T, 8, 6, '#2B3552'); }
    R(11 * T, 0.6 * T, 6 * T, 18, '#F4F6FA'); R(11 * T, 0.6 * T + 16, 6 * T, 2, '#9AA3B5');
    for (let i = 0; i < 5; i++) R(11.5 * T + i * 16, 0.6 * T + 4 + (i % 2) * 5, 10, 2, i % 2 ? '#F7768E' : '#7AA2F7');
    // Front desk: counter, bell, sofa, sign, mail pigeonholes
    R(21 * T, 4.4 * T, 8 * T, 10, '#5B3B24'); R(21 * T, 4.4 * T - 4, 8 * T, 8, '#C9A27A');
    R(25 * T, 4.4 * T - 8, 5, 4, '#F5B335');
    R(31 * T, 5 * T, 4 * T, 12, '#3E6E8E'); R(31 * T, 5 * T - 6, 4 * T, 8, '#4F86AA');
    R(26 * T, 0.6 * T, 3 * T, 22, '#5B3B24');
    for (let i = 0; i < 6; i++) R(26 * T + 3 + (i % 3) * 15, 0.6 * T + 3 + Math.floor(i / 3) * 10, 12, 7, '#E8E1D0');
    plant(c, R, 34 * T, 1 * T);
    // Studio: tripod, softbox, easel
    R(10 * T, 19 * T, 2, 30, '#20263A'); R(10 * T - 6, 19 * T - 6, 14, 9, '#20263A'); R(10 * T - 3, 19 * T - 4, 6, 5, '#7DCFFF');
    R(1 * T, 19 * T, 14, 16, '#F4F6FA'); R(1 * T + 6, 19 * T + 16, 2, 14, '#20263A');
    // QA lab: sign and a stamp
    R(13 * T, 18.5 * T, 22, 12, '#FF5F5F');
    // Library: shelves with spines, reading table
    const spines = ['#F7768E', '#7AA2F7', '#9ECE6A', '#E0AF68', '#BB9AF7', '#2AC3DE', '#F5B335'];
    for (let s = 0; s < 3; s++) {
      const sx = (23 + s * 4.3) * T; R(sx, 18.5 * T, 4 * T - 6, 22, '#5B3B24');
      for (let b = 0; b < 12; b++) R(sx + 2 + b * 5, 18.5 * T + 2 + (b % 3), 4, 17 - (b % 3), spines[(b + s) % spines.length]);
    }
    R(31 * T, 21.5 * T, 3 * T, 14, '#8B5E3C');
    // Open floor: water cooler, printer, plants
    R(34.3 * T, 9 * T, 10, 18, '#E8EEF6'); R(34.3 * T + 1, 9 * T - 8, 8, 9, '#7DCFFF');
    R(34.4 * T, 16.4 * T, 14, 10, "#C9CED6"); R(34.4 * T + 2, 16.4 * T - 3, 10, 4, "#F4F6FA");
    plant(c, R, 0.4 * T, 16.4 * T); plant(c, R, 18.5 * T, 15.6 * T); plant(c, R, 24.5 * T, 15.6 * T);

    // Room labels
    c.font = `${7 * S}px ${LABEL_FONT}`;
    c.textBaseline = 'top';
    for (const room of ROOMS) {
      if (room.id === 'open') continue;
      c.fillStyle = 'rgba(15,20,34,0.55)';
      const label = room.name.toUpperCase();
      const wd = c.measureText(label).width + 8 * S;
      c.fillRect((room.x * T + 8) * S, (room.y * T + room.h * T - 13) * S, wd, 10 * S);
      c.fillStyle = '#F5F1E6';
      c.fillText(label, (room.x * T + 12) * S, (room.y * T + room.h * T - 11) * S);
    }
    c.fillStyle = '#F5B335';
    c.font = `${9 * S}px ${LABEL_FONT}`;
    c.fillText('IV-AI OFFICE', 29.4 * T * S, 2.6 * T * S);
    return cv;
  }

  draw(t) {
    const c = this.ctx;
    c.drawImage(this.statics, 0, 0);
    const R = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(Math.round(x * S), Math.round(y * S), Math.round(w * S), Math.round(h * S)); };
    // Monitors glow while their agent works
    for (const a of this.actors.values()) {
      if (a.agent.id === BOSS_ID) continue;
      const on = ['working', 'reworking', 'checking', 'filing'].includes(a.status);
      const x = a.agent.desk[0] * T + T / 2 - 4; const y = (a.agent.desk[1] - 1) * T - 1;
      R(x, y, 8, 5, on ? a.agent.accent : '#2E3550');
      if (on && Math.floor(t / 300) % 2) R(x + 1, y + 1 + (Math.floor(t / 150) % 3), 5, 1, '#FFFFFF');
    }
    const actors = [...this.actors.values()].sort((a, b) => a.y - b.y);
    const showTags = this.cv.getBoundingClientRect().width >= 640;
    for (const a of actors) {
      const cx = a.x * T + T / 2; const bottom = a.y * T + T - 1;
      const moving = a.path.length > 0;
      const bob = a.agent.kind === 'bot' && !this.reduced ? Math.round(Math.sin(a.phase * 3) * 1) : 0;
      // shadow
      c.fillStyle = 'rgba(10,14,25,0.28)';
      c.beginPath(); c.ellipse(cx * S, bottom * S, 6 * S, 2 * S, 0, 0, Math.PI * 2); c.fill();
      if (this.selected === a.agent.id) {
        c.strokeStyle = '#F5B335'; c.lineWidth = S; c.setLineDash([2 * S, 2 * S]);
        c.beginPath(); c.ellipse(cx * S, bottom * S, 9 * S, 3.5 * S, 0, 0, Math.PI * 2); c.stroke(); c.setLineDash([]);
      }
      const blink = Math.floor(a.phase * 10) % 37 === 0;
      const asPerson = a.agent.kind === 'clone' || this.skin === 'clones';
      if (asPerson) {
        const frame = moving ? 1 + (Math.floor(a.step * 8) % 2) : 0;
        drawPerson(c, cx * S, (bottom + 1) * S, S, { shirt: a.agent.kind === 'clone' ? null : a.agent.accent, frame, blink });
      } else {
        drawBot(c, cx * S, (bottom - 2 + bob) * S, S, a.agent.accent, { blink });
      }
      const top = bottom - (asPerson ? 21 : 18) + bob;
      if (showTags || this.selected === a.agent.id) this.tag(c, a.agent.lead ? `* ${a.agent.name}` : a.agent.name, cx, bottom + 2, a.agent.id === BOSS_ID, a.agent.status === 'contractor');
      const word = BUBBLE[a.status];
      if (word) this.bubble(c, word, cx, top, a.status === 'blocked', t);
    }
    for (const m of this.mails) {
      const k = m.t; const ease = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      const x = (m.from[0] + (m.to[0] - m.from[0]) * ease) * T + T / 2;
      const y = (m.from[1] + (m.to[1] - m.from[1]) * ease) * T - Math.sin(k * Math.PI) * 24;
      R(x - 5, y - 3, 10, 7, '#FFFFFF'); R(x - 5, y - 3, 10, 1, '#C9CED6');
      R(x - 4, y - 2, 2, 1, '#C9CED6'); R(x + 2, y - 2, 2, 1, '#C9CED6'); R(x - 2, y - 1, 4, 1, '#C9CED6');
      R(x - 1, y, 2, 2, '#F7768E');
    }
  }

  // Gold tag: the boss. Dashed outline: a contractor. A star before the name: a lead.
  tag(c, text, cx, y, boss, contractor) {
    c.font = `${6 * S}px ${LABEL_FONT}`;
    const w = c.measureText(text).width / S + 6;
    c.fillStyle = boss ? '#F5B335' : 'rgba(15,20,34,0.82)';
    c.fillRect(Math.round((cx - w / 2) * S), Math.round(y * S), Math.round(w * S), 8 * S);
    if (contractor) {
      c.strokeStyle = '#F5B335'; c.lineWidth = S * 0.7; c.setLineDash([2 * S, 1.5 * S]);
      c.strokeRect(Math.round((cx - w / 2) * S), Math.round(y * S), Math.round(w * S), 8 * S); c.setLineDash([]);
    }
    c.fillStyle = boss ? '#1A1F2B' : '#F5F1E6';
    c.textBaseline = 'top';
    c.fillText(text, Math.round((cx - w / 2 + 3) * S), Math.round((y + 1) * S));
  }

  bubble(c, text, cx, top, alarm, t) {
    c.font = `${6 * S}px ${LABEL_FONT}`;
    const dots = alarm ? '' : '.'.repeat(1 + (Math.floor(t / 400) % 3));
    const label = text + dots;
    const w = c.measureText(`${text}...`).width / S + 6;
    const x = cx - w / 2; const y = top - 11;
    c.fillStyle = alarm ? '#FF5F5F' : '#FFFFFF';
    c.fillRect(Math.round(x * S), Math.round(y * S), Math.round(w * S), 9 * S);
    c.fillRect(Math.round((cx - 1) * S), Math.round((y + 9) * S), 2 * S, 2 * S);
    c.fillStyle = alarm ? '#FFFFFF' : '#1A1F2B';
    c.textBaseline = 'top';
    c.fillText(label, Math.round((x + 3) * S), Math.round((y + 1.5) * S));
  }

  destroy() { cancelAnimationFrame(this.raf); }
}

function plant(c, R, x, y) {
  R(x + 3, y + 10, 8, 6, '#8B5E3C');
  R(x + 1, y + 2, 12, 9, '#3F8F5A'); R(x + 4, y - 1, 6, 5, '#55A86E'); R(x + 2, y + 4, 3, 3, '#55A86E');
}

export { BASE };
