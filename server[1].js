'use strict';
// Servidor del Kahoot Navideño Ren: sirve el juego y guarda el ranking en memoria.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const RESET_KEY = process.env.RESET_KEY || '';
const MAX_PLAYERS = 5000;
const players = new Map();

const num = (v, min, max) => Math.max(min, Math.min(max, Math.floor(Number(v)) || 0));

function clean(b) {
  if (!b || typeof b.id !== 'string' || !/^[a-z0-9]{6,40}$/i.test(b.id)) return null;
  const o = b.o || {};
  return {
    id: b.id,
    n: String(b.n || 'Jugador').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 14) || 'Jugador',
    o: { c: num(o.c, 0, 17), h: num(o.h, 0, 9), g: num(o.g, 0, 4), x: num(o.x, 0, 5), f: num(o.f, 0, 5), hi: num(o.hi, 0, 5), au: num(o.au, 0, 4) },
    s: num(b.s, 0, 60000), st: num(b.st, 0, 20), ok: num(b.ok, 0, 20)
  };
}

function ranked() {
  return [...players.values()].sort((a, b) => b.s - a.s || b.ok - a.ok || a.t - b.t);
}

function board(id) {
  const L = ranked();
  const top = L.slice(0, 10).map((p, i) => ({ n: p.n, o: p.o, s: p.s, st: p.st, ok: p.ok, r: i + 1, me: p.id === id }));
  let me = null;
  const i = L.findIndex(p => p.id === id);
  if (i >= 0) me = { r: i + 1, s: L[i].s, st: L[i].st, ok: L[i].ok };
  return { top, me, total: L.length };
}

function sendFile(res, name) {
  fs.readFile(path.join(__dirname, name), (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('No encontrado'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  const json = (code, obj) => {
    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify(obj));
  };

  if (u.pathname === '/api/score' && req.method === 'POST') {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 4096) req.destroy(); });
    req.on('end', () => {
      let b;
      try { b = JSON.parse(data); } catch (e) { return json(400, { error: 'json' }); }
      const p = clean(b);
      if (!p) return json(400, { error: 'datos' });
      const now = Date.now(), prev = players.get(p.id);
      if (!prev) {
        if (players.size >= MAX_PLAYERS) return json(503, { error: 'lleno' });
        players.set(p.id, Object.assign({}, p, { t: now, u: now }));
      } else if (now - prev.u >= 250) {
        Object.assign(prev, p, { u: now });
      }
      json(200, board(p.id));
    });
    return;
  }
  if (u.pathname === '/api/board' && req.method === 'GET') return json(200, board(u.searchParams.get('id') || ''));
  if (u.pathname === '/api/reset' && req.method === 'POST') {
    if (RESET_KEY && req.headers['x-key'] === RESET_KEY) { players.clear(); return json(200, { ok: true }); }
    return json(403, { error: 'no autorizado' });
  }
  if (u.pathname === '/api/health') return json(200, { ok: true, players: players.size });
  if (req.method === 'GET' && (u.pathname === '/' || u.pathname === '/index.html')) return sendFile(res, 'index.html');
  if (req.method === 'GET' && u.pathname === '/pantalla') return sendFile(res, 'pantalla.html');
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('No encontrado');
});

setInterval(() => {
  const limite = Date.now() - 24 * 3600 * 1000;
  for (const [id, p] of players) if (p.u < limite) players.delete(id);
}, 10 * 60 * 1000).unref();

server.listen(PORT, '0.0.0.0', () => console.log('Kahoot Navideño Ren escuchando en el puerto ' + PORT));
