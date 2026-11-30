'use strict';
const crypto = require('node:crypto');

const SECRET = (() => {
  const e = process.env.SESSION_SECRET;
  if (e && e !== 'change-me-in-production') return e;
  // No real secret configured: generate one and persist it beside the DB so tokens survive restarts.
  const fs = require('fs'), path = require('path');
  const f = path.join(process.env.DATA_DIR || '/data', '.session_secret');
  try { return fs.readFileSync(f, 'utf8').trim(); } catch (_) {}
  const k = crypto.randomBytes(32).toString('hex');
  try { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, k, { mode: 0o600 }); } catch (_) {}
  return k;
})();
const TOKEN_TTL_MS = 30 * 24 * 60 * 60 * 1000;

function hashPin(pin, salt) {
  return crypto.scryptSync(String(pin), salt, 32).toString('hex');
}

function newSalt() {
  return crypto.randomBytes(16).toString('hex');
}

function verifyPin(pin, salt, expectedHex) {
  const a = Buffer.from(hashPin(pin, salt), 'hex');
  const b = Buffer.from(expectedHex, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function b64(buf) {
  return Buffer.from(buf).toString('base64url');
}

function signToken(userId) {
  const payload = b64(JSON.stringify({ uid: userId, exp: Date.now() + TOKEN_TTL_MS }));
  const sig = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function readToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', SECRET).update(payload).digest('base64url');
  const a = Buffer.from(sig || '');
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    if (!data.exp || data.exp < Date.now()) return null;
    return data.uid;
  } catch {
    return null;
  }
}

// Simple in-memory limiter: 5 failed logins per phone per 15 minutes.
const fails = new Map();
const WINDOW_MS = 15 * 60 * 1000;
function tooManyFails(key) {
  const rec = fails.get(key);
  if (!rec) return false;
  if (Date.now() - rec.first > WINDOW_MS) { fails.delete(key); return false; }
  return rec.count >= 5;
}
function recordFail(key) {
  const rec = fails.get(key);
  if (!rec || Date.now() - rec.first > WINDOW_MS) fails.set(key, { first: Date.now(), count: 1 });
  else rec.count += 1;
}
function clearFails(key) { fails.delete(key); }

module.exports = { hashPin, newSalt, verifyPin, signToken, readToken, tooManyFails, recordFail, clearFails };
