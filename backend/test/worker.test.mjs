// Tests the worker's guard rails without ever reaching Anthropic:
// every request here stops before the API call (no ANTHROPIC_API_KEY in env).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../.test-build/index.mjs';

const ORIGIN = 'https://micromegass.github.io';

function kv({ fail = false } = {}) {
  const store = new Map();
  return {
    store,
    async get(k) { if (fail) throw new Error('kv down'); return store.get(k) ?? null; },
    async put(k, v) { if (fail) throw new Error('kv down'); store.set(k, v); },
  };
}

function req({ origin = ORIGIN, ip = '1.1.1.1', body, length } = {}) {
  const payload = body ?? JSON.stringify({ locale: 'en', messages: [{ role: 'user', content: 'Hi' }] });
  const headers = { Origin: origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': ip };
  if (length !== undefined) headers['Content-Length'] = String(length);
  return new Request('https://w.example/', { method: 'POST', headers, body: payload });
}

const call = async (r, env) => {
  const res = await worker.fetch(r, env);
  return { status: res.status, body: await res.json() };
};

test('rejects a foreign origin', async () => {
  const r = await call(req({ origin: 'https://evil.example' }), { RATE: kv() });
  assert.equal(r.status, 403);
});

test('rejects an oversized body before parsing it', async () => {
  const r = await call(req({ length: 200_000 }), { RATE: kv() });
  assert.equal(r.status, 413);
  assert.equal(r.body.error, 'too_large');
});

test('rejects an oversized body that lies about its length', async () => {
  const big = JSON.stringify({ locale: 'en', messages: [{ role: 'user', content: 'x'.repeat(100_000) }] });
  const r = await call(req({ body: big, length: 10 }), { RATE: kv(), ANTHROPIC_API_KEY: 'placeholder' });
  assert.equal(r.status, 413);
});

test('fails closed when no rate-limit store is bound', async () => {
  const r = await call(req(), {});
  assert.equal(r.status, 503);
  assert.equal(r.body.error, 'not_configured');
});

test('limits requests per IP per hour', async () => {
  const env = { RATE: kv(), RATE_PER_HOUR: '2' };
  assert.equal((await call(req(), env)).status, 503); // passes the limiter, stops at missing key
  assert.equal((await call(req(), env)).status, 503);
  const third = await call(req(), env);
  assert.equal(third.status, 429);
  assert.equal(third.body.error, 'rate_limited');
});

test('limits requests per day across all IPs', async () => {
  const env = { RATE: kv(), DAILY_LIMIT: '3' };
  for (const ip of ['1.0.0.1', '1.0.0.2', '1.0.0.3']) {
    assert.equal((await call(req({ ip }), env)).status, 503);
  }
  const fourth = await call(req({ ip: '1.0.0.4' }), env);
  assert.equal(fourth.status, 429);
  assert.equal(fourth.body.error, 'busy');
});

test('a broken rate-limit store fails closed instead of crashing', async () => {
  const r = await call(req(), { RATE: kv({ fail: true }) });
  assert.equal(r.status, 503);
  assert.equal(r.body.error, 'busy');
});
