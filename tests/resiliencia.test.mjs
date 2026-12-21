// Resiliência a limites: retry só onde repetir ajuda; 403 falha rápido.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { comRetry, fetchResiliente, esperaBackoff } from '../tools/lib/resiliencia.mjs';

const semDormir = { dormir: async () => {}, aleatorio: () => 0 };

test('backoff cresce e respeita o teto', () => {
  assert.ok(esperaBackoff(2, { aleatorio: () => 0 }) > esperaBackoff(0, { aleatorio: () => 0 }));
  assert.ok(esperaBackoff(30, { aleatorio: () => 1 }) <= 30_000);
});

test('429/5xx: repete com backoff e depois sucede', async () => {
  let n = 0;
  const r = await comRetry(async () => {
    n += 1;
    if (n < 3) { const e = new Error('limite'); e.status = 429; throw e; }
    return 'ok';
  }, semDormir);
  assert.equal(r, 'ok');
  assert.equal(n, 3);
});

test('403 (ex.: Penpot sem sessão/UA errado): NÃO repete, falha rápido', async () => {
  let n = 0;
  await assert.rejects(
    comRetry(async () => { n += 1; const e = new Error('proibido'); e.status = 403; throw e; }, semDormir),
    /proibido/,
  );
  assert.equal(n, 1);
});

test('fetchResiliente respeita Retry-After e classifica 403 como configuração', async () => {
  let n = 0;
  const fetchImpl = async () => {
    n += 1;
    if (n === 1) return { ok: false, status: 429, headers: { get: () => '2' } };
    return { ok: true, status: 200, headers: { get: () => null } };
  };
  const esperas = [];
  const r = await fetchResiliente('https://exemplo.invalid/x', {}, {
    fetchImpl, dormir: async (ms) => esperas.push(ms), aleatorio: () => 0,
  });
  assert.equal(r.status, 200);
  assert.deepEqual(esperas, [2000]);

  await assert.rejects(
    fetchResiliente('https://exemplo.invalid/x', {}, {
      fetchImpl: async () => ({ ok: false, status: 403, headers: { get: () => null } }),
      dormir: async () => {},
    }),
    /não é limite de taxa/,
  );
});
