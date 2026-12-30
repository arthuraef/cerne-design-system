#!/usr/bin/env node
// Validador do arquivo da marca (brands/<id>.brand.json).
//   npm run validate:brand                  # valida brands/*.brand.json
//   node tools/validate-brand.mjs <arquivo> # valida um arquivo (ex.: import do definidor)
//
// O contrato é schemas/brand.schema.json (enums fechados, chaves fora do
// espaço validado proibidas) + docs/arquivo-da-marca.md. Este validador não
// usa dependência de JSON Schema: espelha as regras do schema e acrescenta
// o que schema não alcança — nome do arquivo × id, existência e identidade
// dos tokens DTCG referenciados e contraste das cores-base.
//
// Pares de contraste documentados (WCAG 2.2 AA, texto normal, mínimo 4.5:1):
//   1. coresBase.texto sobre coresBase.superficie;
//   2. coresBase.textoSobrePrimaria sobre coresBase.primaria — o par é
//      branco (#FFFFFF) ou a tinta (coresBase.texto), declarado no arquivo;
//      um terceiro valor é recusado.
// Recusa é total: arquivo inválido não é aplicado parcialmente.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CONTRASTE_MINIMO = 4.5;
const BRANCO = '#FFFFFF';

const ENUMS = {
  kind: ['marca-mae', 'marca', 'demo'],
  campo: ['outline', 'filled', 'underlined'],
  raio: ['pequeno', 'medio', 'amplo', 'pilula'],
  densidade: ['confortavel', 'compacta'],
  motion: ['discreto', 'expressivo'],
  decisaoModal: ['dialog', 'bottom-sheet'],
  navegacaoSecundaria: ['abas', 'segmentado', 'chips'],
  cantosDaTela: ['adaptativo', 'fixo'],
};
const GRUPOS = {
  estilo: ['campo', 'raio', 'densidade'],
  interacao: ['motion'],
  realizacoes: ['decisaoModal', 'navegacaoSecundaria', 'cantosDaTela'],
};
const HEX = /^#[0-9A-Fa-f]{6}$/;
const ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const CAMINHO_TOKENS = /^packages\/tokens\/src\/brands\/[a-z0-9]+(-[a-z0-9]+)*(\.dark)?\.tokens\.json$/;

const ehObjeto = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

function luminancia(hex) {
  const canal = (c) => {
    const s = parseInt(c, 16) / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = [hex.slice(1, 3), hex.slice(3, 5), hex.slice(5, 7)].map(canal);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contraste(a, b) {
  const [maior, menor] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (maior + 0.05) / (menor + 0.05);
}
const fmt = (n) => n.toFixed(2).replace('.', ',');

function validarArquivo(caminhoAbsoluto) {
  const erros = [];
  const rotulo = path.relative(root, caminhoAbsoluto) || caminhoAbsoluto;
  const erro = (msg) => erros.push(msg);

  let marca;
  try {
    marca = JSON.parse(readFileSync(caminhoAbsoluto, 'utf8'));
  } catch (e) {
    return { rotulo, erros: [`JSON inválido ou arquivo ilegível: ${e.message}`] };
  }
  if (!ehObjeto(marca)) return { rotulo, erros: ['a raiz do arquivo da marca deve ser um objeto JSON.'] };

  const chavesPermitidas = ['$schema', 'schemaVersion', 'identidade', 'estilo', 'interacao', 'realizacoes', 'plataformas', 'coresBase', 'tokens'];
  for (const chave of Object.keys(marca)) {
    if (!chavesPermitidas.includes(chave)) {
      erro(`chave "${chave}" fora do espaço validado — a marca só define ${chavesPermitidas.filter((c) => c !== '$schema').join(', ')} (schemas/brand.schema.json).`);
    }
  }
  for (const chave of chavesPermitidas.filter((c) => !['$schema', 'plataformas'].includes(c))) {
    if (!(chave in marca)) erro(`chave obrigatória ausente: "${chave}".`);
  }
  if ('$schema' in marca && typeof marca.$schema !== 'string') erro('"$schema" deve ser texto (referência ao schema).');
  if (marca.schemaVersion !== 1) {
    erro(`"schemaVersion" deve ser 1 (recebido: ${JSON.stringify(marca.schemaVersion)}); versão desconhecida é recusada, não adivinhada.`);
  }

  // Identidade
  const id = marca.identidade?.id;
  if (!ehObjeto(marca.identidade)) {
    if ('identidade' in marca) erro('"identidade" deve ser um objeto.');
  } else {
    for (const chave of Object.keys(marca.identidade)) {
      if (!['id', 'nome', 'kind', 'descricao'].includes(chave)) erro(`identidade."${chave}" fora do espaço validado.`);
    }
    if (typeof id !== 'string' || !ID.test(id)) erro(`identidade.id deve ser kebab-case (a-z, 0-9, hífen); recebido: ${JSON.stringify(id)}.`);
    if (typeof marca.identidade.nome !== 'string' || marca.identidade.nome.trim() === '' || marca.identidade.nome.length > 80) {
      erro('identidade.nome deve ser texto de 1 a 80 caracteres.');
    }
    if (!ENUMS.kind.includes(marca.identidade.kind)) {
      erro(`identidade.kind deve ser um de: ${ENUMS.kind.join(', ')}; recebido: ${JSON.stringify(marca.identidade.kind)}.`);
    }
    if ('descricao' in marca.identidade && (typeof marca.identidade.descricao !== 'string' || marca.identidade.descricao.length > 280)) {
      erro('identidade.descricao deve ser texto de até 280 caracteres.');
    }
    const esperado = `${id}.brand.json`;
    if (typeof id === 'string' && path.basename(caminhoAbsoluto) !== esperado) {
      erro(`nome do arquivo deve ser "${esperado}" (brands/<id>.brand.json); encontrado: "${path.basename(caminhoAbsoluto)}".`);
    }
  }

  // Grupos de escolha (raiz: completos; plataforma: parciais)
  const validarGrupo = (grupo, valor, caminho, parcial) => {
    if (!ehObjeto(valor)) { erro(`"${caminho}" deve ser um objeto.`); return; }
    const chaves = GRUPOS[grupo];
    for (const chave of Object.keys(valor)) {
      if (!chaves.includes(chave)) erro(`${caminho}."${chave}" fora do espaço validado — ${grupo} só define: ${chaves.join(', ')}.`);
    }
    if (parcial && Object.keys(valor).length === 0) erro(`"${caminho}" está vazio: declare a divergência ou remova o grupo.`);
    for (const chave of chaves) {
      if (!(chave in valor)) {
        // cantosDaTela é opcional: ausente = adaptativo (padrão do núcleo)
        if (!parcial && chave !== 'cantosDaTela') erro(`"${caminho}.${chave}" é obrigatório (um de: ${ENUMS[chave].join(', ')}).`);
      } else if (!ENUMS[chave].includes(valor[chave])) {
        erro(`"${caminho}.${chave}" deve ser um de: ${ENUMS[chave].join(', ')}; recebido: ${JSON.stringify(valor[chave])}.`);
      }
    }
  };
  for (const grupo of Object.keys(GRUPOS)) {
    if (grupo in marca) validarGrupo(grupo, marca[grupo], grupo, false);
  }
  if ('plataformas' in marca) {
    if (!ehObjeto(marca.plataformas) || Object.keys(marca.plataformas).length === 0) {
      erro('"plataformas" deve ser um objeto com "web" e/ou "mobile"; sem divergência, remova a chave.');
    } else {
      for (const [plataforma, valor] of Object.entries(marca.plataformas)) {
        if (!['web', 'mobile'].includes(plataforma)) {
          erro(`plataformas."${plataforma}" fora do espaço validado — plataformas são: web, mobile.`);
          continue;
        }
        if (!ehObjeto(valor) || Object.keys(valor).length === 0) {
          erro(`"plataformas.${plataforma}" deve declarar ao menos uma divergência ou ser removido.`);
          continue;
        }
        for (const [grupo, grupoValor] of Object.entries(valor)) {
          if (!(grupo in GRUPOS)) {
            erro(`plataformas.${plataforma}."${grupo}" fora do espaço validado — plataforma só sobrescreve: ${Object.keys(GRUPOS).join(', ')} (identidade, cores-base e tokens não divergem).`);
          } else {
            validarGrupo(grupo, grupoValor, `plataformas.${plataforma}.${grupo}`, true);
          }
        }
      }
    }
  }

  // Cores-base e contraste
  const cores = marca.coresBase;
  const razoes = {};
  if ('coresBase' in marca) {
    if (!ehObjeto(cores)) {
      erro('"coresBase" deve ser um objeto.');
    } else {
      const chavesCor = ['primaria', 'superficie', 'texto', 'textoSobrePrimaria'];
      for (const chave of Object.keys(cores)) {
        if (!chavesCor.includes(chave)) erro(`coresBase."${chave}" fora do espaço validado — cores-base são: ${chavesCor.join(', ')}.`);
      }
      for (const chave of chavesCor) {
        if (!(chave in cores)) erro(`"coresBase.${chave}" é obrigatório (hex #RRGGBB).`);
        else if (typeof cores[chave] !== 'string' || !HEX.test(cores[chave])) {
          erro(`"coresBase.${chave}" deve ser hex sRGB de 6 dígitos (#RRGGBB); recebido: ${JSON.stringify(cores[chave])}.`);
        }
      }
      const valida = (chave) => typeof cores[chave] === 'string' && HEX.test(cores[chave]);
      if (valida('textoSobrePrimaria') && valida('texto')) {
        const par = cores.textoSobrePrimaria.toUpperCase();
        if (par !== BRANCO && par !== cores.texto.toUpperCase()) {
          erro(`coresBase.textoSobrePrimaria deve ser o branco (${BRANCO}) ou a tinta (coresBase.texto = ${cores.texto.toUpperCase()}); recebido: ${par}. O par sobre a primária é documentado, não livre.`);
        }
      }
      const checarPar = (nome, frente, fundo) => {
        if (!valida(frente) || !valida(fundo)) return;
        const razao = contraste(cores[frente], cores[fundo]);
        razoes[nome] = razao;
        if (razao < CONTRASTE_MINIMO) {
          erro(`contraste insuficiente: coresBase.${frente} (${cores[frente].toUpperCase()}) sobre coresBase.${fundo} (${cores[fundo].toUpperCase()}) = ${fmt(razao)}:1, abaixo do mínimo ${fmt(CONTRASTE_MINIMO)}:1 (WCAG 2.2 AA). Escureça/clareie um dos lados — contraste é limite do núcleo, a marca não o negocia.`);
        }
      };
      checarPar('texto/superficie', 'texto', 'superficie');
      checarPar('textoSobrePrimaria/primaria', 'textoSobrePrimaria', 'primaria');
    }
  }

  // Tokens referenciados
  if ('tokens' in marca) {
    if (!ehObjeto(marca.tokens)) {
      erro('"tokens" deve ser um objeto com "claro" e "escuro".');
    } else {
      for (const chave of Object.keys(marca.tokens)) {
        if (!['claro', 'escuro'].includes(chave)) erro(`tokens."${chave}" fora do espaço validado — modos são: claro, escuro.`);
      }
      if (marca.tokens.claro && marca.tokens.claro === marca.tokens.escuro) {
        erro('tokens.claro e tokens.escuro apontam para o mesmo arquivo; o modo escuro oficial é um arquivo próprio.');
      }
      for (const modo of ['claro', 'escuro']) {
        const caminho = marca.tokens[modo];
        if (!(modo in marca.tokens)) { erro(`"tokens.${modo}" é obrigatório.`); continue; }
        if (caminho === null) continue; // semente do definidor: tokens ainda não gerados
        if (typeof caminho !== 'string' || !CAMINHO_TOKENS.test(caminho)) {
          erro(`"tokens.${modo}" deve ser caminho em packages/tokens/src/brands/<id>${modo === 'escuro' ? '.dark' : ''}.tokens.json; recebido: ${JSON.stringify(caminho)}.`);
          continue;
        }
        const absoluto = path.join(root, caminho);
        if (!existsSync(absoluto)) {
          erro(`arquivo de tokens referenciado não existe: ${caminho} (tokens.${modo}).`);
          continue;
        }
        let tokensJson;
        try {
          tokensJson = JSON.parse(readFileSync(absoluto, 'utf8'));
        } catch (e) {
          erro(`arquivo de tokens ilegível: ${caminho} (${e.message}).`);
          continue;
        }
        const meta = tokensJson.$extensions?.['com.cerne'];
        if (!ehObjeto(meta)) {
          erro(`${caminho} não declara $extensions["com.cerne"]; sem identidade declarada, o arquivo da marca não o referencia.`);
          continue;
        }
        if (typeof id === 'string' && meta.id !== id) {
          erro(`${caminho} declara id "${meta.id}", mas o arquivo da marca é "${id}": referência cruzada recusada.`);
        }
        if (modo === 'escuro' && meta.mode !== 'dark') {
          erro(`${caminho} é referenciado como tokens.escuro, mas não declara mode "dark" em $extensions["com.cerne"].`);
        }
        if (modo === 'claro' && meta.mode === 'dark') {
          erro(`${caminho} declara mode "dark", mas é referenciado como tokens.claro.`);
        }
      }
    }
  }

  return { rotulo, marca, erros, razoes };
}

const args = process.argv.slice(2);
let arquivos;
if (args.length > 0) {
  arquivos = args.map((a) => path.resolve(process.cwd(), a));
} else {
  const dir = path.join(root, 'brands');
  arquivos = existsSync(dir)
    ? readdirSync(dir).filter((f) => f.endsWith('.brand.json')).sort().map((f) => path.join(dir, f))
    : [];
  if (arquivos.length === 0) {
    console.error('Nenhum arquivo da marca encontrado em brands/*.brand.json.');
    process.exit(1);
  }
}

let falhou = false;
for (const arquivo of arquivos) {
  const { rotulo, marca, erros, razoes } = validarArquivo(arquivo);
  if (erros.length > 0) {
    falhou = true;
    console.error(`\n✗ ${rotulo} — arquivo da marca recusado (${erros.length} problema${erros.length > 1 ? 's' : ''}):`);
    for (const e of erros) console.error(`  - ${e}`);
  } else {
    const pares = Object.entries(razoes).map(([nome, r]) => `${nome} ${fmt(r)}:1`).join(' · ');
    console.log(`✓ ${rotulo} — ${marca.identidade.nome} (${marca.identidade.kind}); contraste ${pares} (mínimo ${fmt(CONTRASTE_MINIMO)}:1).`);
  }
}
if (falhou) {
  console.error('\nValidação do arquivo da marca falhou. Corrija e rode de novo: npm run validate:brand');
  process.exit(1);
}
console.log(`\nArquivo(s) da marca válido(s): ${arquivos.length}.`);
