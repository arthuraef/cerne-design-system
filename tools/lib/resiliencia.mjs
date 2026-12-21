// Resiliência a limites de ferramentas externas (docs/resiliencia.md).
// Regra do sistema: se uma ferramenta tem limite, o Cerne se adapta para
// nunca bater nele — usa menos, espera com backoff ou degrada com graça.
// - 429/5xx/rede/timeout: retry com backoff exponencial + jitter,
//   respeitando Retry-After quando o servidor o envia.
// - 401/403/404/422: NÃO repetir. É configuração/permissão/ausência;
//   repetir só consome cota e mascara a causa. Falha rápido e acionável.
// Sem dependências; relógio e fetch são injetáveis para teste determinístico.

export const STATUS_SEM_RETRY = new Set([400, 401, 403, 404, 409, 422]);

export function esperaBackoff(tentativa, { baseMs = 500, tetoMs = 30_000, aleatorio = Math.random } = {}) {
  const exponencial = Math.min(tetoMs, baseMs * 2 ** tentativa);
  return Math.round(exponencial / 2 + aleatorio() * (exponencial / 2));
}

export async function comRetry(fn, {
  tentativas = 4, baseMs = 500, tetoMs = 30_000,
  dormir = (ms) => new Promise((r) => setTimeout(r, ms)),
  aleatorio = Math.random, aoTentar = null,
} = {}) {
  let ultimoErro;
  for (let i = 0; i < tentativas; i += 1) {
    try {
      return await fn(i);
    } catch (erro) {
      ultimoErro = erro;
      const status = erro?.status ?? erro?.response?.status;
      if (STATUS_SEM_RETRY.has(status) || i === tentativas - 1) throw erro;
      const retryAfter = Number(erro?.retryAfterMs);
      const espera = Number.isFinite(retryAfter) && retryAfter > 0
        ? Math.min(retryAfter, tetoMs)
        : esperaBackoff(i, { baseMs, tetoMs, aleatorio });
      aoTentar?.({ tentativa: i + 1, esperaMs: espera, status: status ?? null, erro });
      await dormir(espera);
    }
  }
  throw ultimoErro;
}

export async function fetchResiliente(url, opcoes = {}, {
  timeoutMs = 15_000, tentativas = 4, fetchImpl = globalThis.fetch, ...retry
} = {}) {
  return comRetry(async () => {
    const controle = new AbortController();
    const relogio = setTimeout(() => controle.abort(), timeoutMs);
    let resposta;
    try {
      resposta = await fetchImpl(url, { ...opcoes, signal: controle.signal });
    } catch (erro) {
      const e = new Error(`rede/timeout ao acessar ${url}: ${erro.message}. Verifique a conexão; se persistir, a ferramenta pode estar fora — use o caminho offline (docs/resiliencia.md).`);
      e.cause = erro;
      throw e;
    } finally {
      clearTimeout(relogio);
    }
    if (resposta.ok) return resposta;
    const retryAfter = resposta.headers?.get?.('retry-after');
    const erro = new Error(
      STATUS_SEM_RETRY.has(resposta.status)
        ? `HTTP ${resposta.status} em ${url} — não é limite de taxa, é configuração/permissão/ausência. Não repetir: confira credencial, sessão e caminho (docs/resiliencia.md).`
        : `HTTP ${resposta.status} em ${url} após retries com backoff.`,
    );
    erro.status = resposta.status;
    if (retryAfter) {
      const segundos = Number(retryAfter);
      erro.retryAfterMs = Number.isFinite(segundos) ? segundos * 1000 : Date.parse(retryAfter) - Date.now();
    }
    throw erro;
  }, { tentativas, ...retry });
}
