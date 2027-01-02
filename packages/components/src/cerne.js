/*
 * Cerne — comportamento dos componentes (18/12/2026, expansão de cobertura para 39).
 * Camada de comportamento separada do visual: HTML nativo faz o máximo
 * (dialog, checkbox, radio, switch, details/summary); este arquivo só
 * adiciona o que o nativo não entrega. Sem dependências:
 *   [data-ds-tabs]            conjunto de abas (role=tablist/tab/tabpanel)
 *   [data-ds-dialog-open=id]  botão que abre o <dialog> de id
 *   [data-ds-dialog-close]    botão que fecha o dialog ancestral
 *   [data-ds-toast-dismiss]   botão que dispensa o toast ancestral
 *   [data-ds-counter-for=id]  contador de caracteres do textarea de id
 *   [data-ds-accordion=single] details: abrir um fecha os irmãos
 *   [data-ds-table]           tabela com cabeçalhos ordenáveis
 *   [data-ds-avatar-img]      imagem com fallback de iniciais ao lado
 *   [data-ds-avatar-name]     Avatar sem foto: iniciais + cor por hash do nome
 *   [data-ds-menu]            menu suspenso (botão + lista)
 *   [data-ds-command-open=id] abre a command palette de id (⌘K/Ctrl+K)
 *   [data-ds-copy]            botão que copia texto (valor ou alvo)
 *   [data-ds-toggle]          IconButton/Tag com aria-pressed alternável
 *   [data-ds-slider-readout-for=id] valor ao vivo do slider de id
 *   [data-ds-autocomplete]    combobox com filtro e aria-activedescendant
 *   select.ds-select          painel de opções próprio (combobox/listbox);
 *                             o nativo fica no formulário, fora da tela
 *   [data-ds-datagrid]        grade com seleção e paginação sobre a Table
 *   [data-ds-datepicker]      campo dd/mm/aaaa + calendário pt-BR
 *   [data-ds-rating]          avaliação por radios com valor em texto
 *   [data-ds-treeview]        árvore com setas, expandir e typeahead
 *   dialog.ds-drawer          painel lateral modal (backdrop fecha)
 *   [data-ds-format]          máscara progressiva: telefone|moeda|documento
 *   cantos da tela            resolve --ds-screen-radius-resolved (ver fundamentos)
 * Button com aria-busy="true" não ativa (loading sem perder o foco).
 */

function initTabs(root) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  if (tabs.length === 0) return;
  const list = root.querySelector('.ds-tabs__list') ?? tabs[0].parentElement;

  // Indicador deslizante (sublinhado ou pílula, conforme a apresentação):
  // mede a aba ativa e publica posição/largura para o CSS animar.
  // Sem medição válida (ex.: oculto), o indicador estático continua.
  function measure() {
    const active = tabs.find((t) => t.getAttribute('aria-selected') === 'true');
    if (!list || !active || active.offsetWidth === 0) return;
    list.style.setProperty('--ds-tabs-indicator-x', `${active.offsetLeft}px`);
    list.style.setProperty('--ds-tabs-indicator-top', `${active.offsetTop}px`);
    list.style.setProperty('--ds-tabs-indicator-height', `${active.offsetHeight}px`);
    list.style.setProperty('--ds-tabs-indicator-width', `${active.offsetWidth}px`);
    list.dataset.dsIndicator = 'slide';
  }

  function select(tab, focus = false) {
    for (const t of tabs) {
      const selected = t === tab;
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      t.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !selected;
    }
    measure();
    if (focus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
      else if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
      else if (event.key === 'Home') next = tabs[0];
      else if (event.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        event.preventDefault();
        select(next, true);
      }
    });
  });

  select(tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0]);
  if (list && typeof ResizeObserver === 'function') new ResizeObserver(measure).observe(list);
  if (document.fonts?.ready) document.fonts.ready.then(measure);
}

function initDialogs(scope) {
  scope.querySelectorAll('[data-ds-dialog-open]').forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = document.getElementById(button.getAttribute('data-ds-dialog-open') ?? '');
      // showModal entrega Esc, foco preso e retorno de foco nativamente.
      if (dialog && typeof dialog.showModal === 'function' && !dialog.open) dialog.showModal();
    });
  });
  scope.querySelectorAll('[data-ds-dialog-close]').forEach((button) => {
    button.addEventListener('click', () => {
      button.closest('dialog')?.close();
    });
  });
}

function initToasts(scope) {
  scope.querySelectorAll('[data-ds-toast-dismiss]').forEach((button) => {
    button.addEventListener('click', () => {
      button.closest('.ds-toast')?.remove();
    });
  });
}

function initLoading(scope) {
  // Loading não usa disabled: o foco permanece onde estava e o estado é
  // anunciado por aria-busy; a ativação duplicada é bloqueada aqui.
  scope.addEventListener?.('click', (event) => {
    const button = event.target.closest?.('.ds-button[aria-busy="true"]');
    if (button) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
}

function initCounters(scope) {
  scope.querySelectorAll('[data-ds-counter-for]').forEach((counter) => {
    const field = document.getElementById(counter.getAttribute('data-ds-counter-for') ?? '');
    if (!field) return;
    const max = Number(field.getAttribute('maxlength'));
    const update = () => {
      // Sem aria-live: o contador é lido via aria-describedby ao focar,
      // nunca anunciado a cada tecla.
      counter.textContent = Number.isFinite(max) && max > 0
        ? `${field.value.length} de ${max} caracteres`
        : `${field.value.length} caracteres`;
    };
    field.addEventListener('input', update);
    update();
  });
}

function initAccordions(scope) {
  scope.querySelectorAll('[data-ds-accordion="single"]').forEach((group) => {
    const items = [...group.querySelectorAll('details.ds-accordion__item')];
    items.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!item.open) return;
        items.forEach((other) => { if (other !== item) other.open = false; });
      });
    });
  });
}

function sortValue(cell) {
  const raw = (cell?.getAttribute('data-sort-value') ?? cell?.textContent ?? '').trim();
  const numeric = Number(raw.replace(/\./g, '').replace(',', '.').replace(/[^0-9.-]/g, ''));
  return raw !== '' && /[0-9]/.test(raw) && Number.isFinite(numeric) && /^[\d.,\sR$%-]+$/.test(raw)
    ? numeric
    : raw.toLocaleLowerCase('pt-BR');
}

function initTables(scope) {
  // Tabela mobile first: no compacto a linha empilha como bloco rótulo/valor;
  // o rótulo de cada célula vem do cabeçalho da coluna (data-label).
  scope.querySelectorAll('table.ds-table:not(.ds-data-grid__table)').forEach((table) => {
    const headers = [...(table.tHead?.rows[0]?.cells ?? [])].map((th) => th.textContent.trim());
    if (!headers.length) return;
    [...(table.tBodies[0]?.rows ?? [])].forEach((row) => {
      [...row.cells].forEach((cell, i) => {
        if (i > 0 && headers[i] && !cell.hasAttribute('data-label') && !cell.classList.contains('ds-table__empty')) {
          cell.setAttribute('data-label', headers[i]);
        }
      });
    });
  });
  scope.querySelectorAll('table[data-ds-table]').forEach((table) => {
    const body = table.tBodies[0];
    if (!body) return;
    table.querySelectorAll('th .ds-table__sort').forEach((button) => {
      button.addEventListener('click', () => {
        const th = button.closest('th');
        const index = [...th.parentElement.children].indexOf(th);
        const ascending = th.getAttribute('aria-sort') !== 'ascending';
        table.querySelectorAll('th[aria-sort]').forEach((other) => other.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', ascending ? 'ascending' : 'descending');
        const rows = [...body.rows].filter((row) => !row.querySelector('.ds-table__empty'));
        rows.sort((a, b) => {
          const va = sortValue(a.cells[index]);
          const vb = sortValue(b.cells[index]);
          const cmp = typeof va === 'number' && typeof vb === 'number'
            ? va - vb
            : String(va).localeCompare(String(vb), 'pt-BR');
          return ascending ? cmp : -cmp;
        });
        rows.forEach((row) => body.appendChild(row));
      });
    });
  });
}

/**
 * Identidade do Avatar sem foto: hash FNV-1a do nome normalizado
 * (minúsculas, sem acentos, espaços colapsados) módulo 8, +1.
 * Mesmo nome = mesma cor em qualquer plataforma; o React usa o
 * algoritmo idêntico (avatarIdentityIndex). Contrato do Avatar.
 */
function avatarIdentityIndex(name) {
  const normalized = String(name ?? '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .trim().toLowerCase().replace(/\s+/g, ' ');
  let hash = 0x811c9dc5;
  for (const ch of normalized) {
    hash ^= ch.codePointAt(0);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return (hash % 8) + 1;
}

function avatarInitials(name) {
  return String(name ?? '').trim().split(/\s+/).slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '').join('');
}

function initAvatars(scope) {
  scope.querySelectorAll('[data-ds-avatar-name]').forEach((el) => {
    const name = el.getAttribute('data-ds-avatar-name') ?? '';
    el.classList.add(`ds-avatar--identity-${avatarIdentityIndex(name)}`);
    if (!el.textContent.trim()) el.textContent = avatarInitials(name);
  });
  scope.querySelectorAll('img[data-ds-avatar-img]').forEach((img) => {
    const showFallback = () => {
      img.hidden = true;
      const fallback = img.parentElement?.querySelector('[data-ds-avatar-fallback]');
      if (fallback) fallback.hidden = false;
    };
    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0 && img.src) showFallback();
  });
}

function initToggles(scope) {
  scope.querySelectorAll('[data-ds-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const pressed = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', pressed ? 'false' : 'true');
    });
  });
}

function initMenus(scope) {
  scope.querySelectorAll('[data-ds-menu]').forEach((menu) => {
    const button = menu.querySelector('[aria-haspopup]');
    const list = menu.querySelector('.ds-menu__list');
    if (!button || !list) return;
    const items = [...list.querySelectorAll('.ds-menu__item')];
    // Item desabilitado (disabled nativo ou aria-disabled) fica fora das
    // setas e do clique — antes prendia a navegação no núcleo.
    const isDisabled = (item) => item.disabled || item.getAttribute('aria-disabled') === 'true';
    const enabledItems = () => items.filter((item) => !isDisabled(item));
    const close = (focus = false) => {
      list.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      if (focus) button.focus();
    };
    const open = () => {
      list.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      (enabledItems().find((i) => i.getAttribute('aria-checked') === 'true') ?? enabledItems()[0])?.focus();
    };
    button.addEventListener('click', () => (list.hidden ? open() : close(true)));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
    items.forEach((item) => {
      item.addEventListener('click', () => {
        if (isDisabled(item)) return;
        items.forEach((other) => other.setAttribute('aria-checked', other === item ? 'true' : 'false'));
        menu.dispatchEvent(new CustomEvent('ds-menu-select', { bubbles: true, detail: { value: item.dataset.value ?? item.textContent.trim() } }));
        close(true);
      });
      item.addEventListener('keydown', (event) => {
        const enabled = enabledItems();
        const at = enabled.indexOf(item);
        let next = null;
        if (event.key === 'ArrowDown') next = enabled[(at + 1) % enabled.length];
        else if (event.key === 'ArrowUp') next = enabled[(at - 1 + enabled.length) % enabled.length];
        else if (event.key === 'Home') next = enabled[0];
        else if (event.key === 'End') next = enabled[enabled.length - 1];
        else if (event.key === 'Escape') { event.preventDefault(); close(true); return; }
        if (next) { event.preventDefault(); next.focus(); }
      });
    });
    document.addEventListener('click', (event) => {
      if (!list.hidden && !menu.contains(event.target)) close();
    });
  });
}

function initCommandPalettes(scope) {
  const palettes = [...scope.querySelectorAll('dialog[data-ds-command-palette]')];
  const openPalette = (dialog) => {
    if (dialog && typeof dialog.showModal === 'function' && !dialog.open) {
      dialog.showModal();
      dialog.querySelector('input[type="search"]')?.focus();
    }
  };
  scope.querySelectorAll('[data-ds-command-open]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openPalette(document.getElementById(trigger.getAttribute('data-ds-command-open') ?? ''));
    });
  });
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openPalette(palettes[0]);
    }
  });
  palettes.forEach((dialog) => {
    const input = dialog.querySelector('input[type="search"]');
    const results = [...dialog.querySelectorAll('.ds-command-palette__result')];
    const empty = dialog.querySelector('[data-ds-command-empty]');
    const filters = [...dialog.querySelectorAll('[data-ds-command-filter]')];
    let activeFilter = '';
    const visible = () => results.filter((r) => !r.hidden);
    const select = (result) => {
      results.forEach((r) => r.setAttribute('aria-selected', r === result ? 'true' : 'false'));
      result?.scrollIntoView({ block: 'nearest' });
    };
    const apply = () => {
      const term = (input?.value ?? '').trim().toLocaleLowerCase('pt-BR');
      results.forEach((result) => {
        const text = result.textContent.toLocaleLowerCase('pt-BR');
        const category = result.dataset.category ?? '';
        result.hidden = (term && !text.includes(term)) || (activeFilter && category !== activeFilter);
      });
      const shown = visible();
      if (empty) empty.hidden = shown.length > 0;
      select(shown[0] ?? null);
    };
    input?.addEventListener('input', apply);
    input?.addEventListener('keydown', (event) => {
      const shown = visible();
      const current = shown.findIndex((r) => r.getAttribute('aria-selected') === 'true');
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        select(shown[(current + delta + shown.length) % shown.length]);
      } else if (event.key === 'Enter') {
        const target = shown[current] ?? shown[0];
        if (target) { event.preventDefault(); target.click(); }
      }
    });
    filters.forEach((filter) => {
      filter.addEventListener('click', () => {
        const value = filter.getAttribute('data-ds-command-filter') ?? '';
        activeFilter = activeFilter === value ? '' : value;
        filters.forEach((f) => f.setAttribute('aria-pressed', f.getAttribute('data-ds-command-filter') === activeFilter && activeFilter !== '' ? 'true' : 'false'));
        apply();
      });
    });
    results.forEach((result) => {
      result.addEventListener('mouseenter', () => select(result));
      result.addEventListener('click', () => dialog.close());
    });
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    apply();
  });
}

function initCopy(scope) {
  scope.querySelectorAll('[data-ds-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const targetId = button.getAttribute('data-ds-copy-target');
      const text = targetId
        ? document.getElementById(targetId)?.textContent?.trim() ?? ''
        : button.getAttribute('data-ds-copy') ?? '';
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
      }
      const live = button.parentElement?.querySelector('[data-ds-copy-feedback]');
      if (live) live.textContent = 'Copiado.';
      button.dispatchEvent(new CustomEvent('ds-copy', { bubbles: true, detail: { text } }));
    });
  });
}

function initSliders(scope) {
  // Preenchimento do trilho (WebKit não tem ::-moz-range-progress):
  // --ds-slider-percent acompanha o valor em todo slider do núcleo.
  scope.querySelectorAll('.ds-slider__input').forEach((slider) => {
    const paint = () => {
      const min = Number(slider.min || 0);
      const max = Number(slider.max || 100);
      const percent = max > min ? ((Number(slider.value) - min) / (max - min)) * 100 : 0;
      slider.style.setProperty('--ds-slider-percent', `${percent}%`);
    };
    slider.addEventListener('input', paint);
    paint();
  });
  scope.querySelectorAll('[data-ds-slider-readout-for]').forEach((readout) => {
    const slider = document.getElementById(readout.getAttribute('data-ds-slider-readout-for') ?? '');
    if (!slider) return;
    const suffix = readout.getAttribute('data-suffix') ?? '';
    const update = () => { readout.textContent = `${slider.value}${suffix}`; };
    slider.addEventListener('input', update);
    update();
  });
}

function initSearchClear(scope) {
  scope.querySelectorAll('[data-ds-search-clear]').forEach((button) => {
    const input = document.getElementById(button.getAttribute('data-ds-search-clear') ?? '');
    if (!input) return;
    // Limpar só com termo: campo vazio não mostra X (24/12/2026).
    const sync = () => { button.hidden = input.value === ''; };
    input.addEventListener('input', sync);
    sync();
    button.addEventListener('click', () => {
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      sync();
      input.focus();
    });
  });
}

function normalizeText(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
}


const DS_CHEVRON_DOWN = '<svg class="ds-icon ds-icon--sm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const DS_CHECK = '<svg class="ds-icon ds-icon--sm" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
let dsSelectSeq = 0;

/* Select próprio (01/01/2027): o painel é do Cerne, não o menu do sistema.
   Enhancement progressivo sobre o <select> nativo — ele continua no DOM
   (valor, name, required e fallback sem JS), fora da tela e fora da ordem
   de foco; quem a pessoa vê e opera é botão combobox + listbox, no mesmo
   padrão do Autocomplete (foco no gatilho, aria-activedescendant).
   Espécime decorativo (tabindex="-1") e data-ds-select-native não viram
   painel: não há escolha real ali. */
function initSelects(scope) {
  scope.querySelectorAll('select.ds-select').forEach((select) => {
    if (select.dataset.dsSelectInit || select.hasAttribute('data-ds-select-native')) return;
    if (select.getAttribute('tabindex') === '-1' || select.multiple) return;
    select.dataset.dsSelectInit = 'true';
    dsSelectSeq += 1;
    const uid = select.id || `ds-select-${dsSelectSeq}`;
    const listId = `${uid}-listbox`;
    const label = select.id ? scope.querySelector(`label[for="${select.id}"]`) : null;
    if (label && !label.id) label.id = `${uid}-label`;

    const wrap = document.createElement('div');
    wrap.className = 'ds-select-wrap';
    select.before(wrap);
    wrap.append(select);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ds-select ds-select__button';
    button.setAttribute('role', 'combobox');
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', listId);
    if (label) button.setAttribute('aria-labelledby', label.id);
    else if (select.getAttribute('aria-label')) button.setAttribute('aria-label', select.getAttribute('aria-label'));
    const valueSpan = document.createElement('span');
    valueSpan.className = 'ds-select__value';
    const chevron = document.createElement('span');
    chevron.className = 'ds-select__chevron';
    chevron.innerHTML = DS_CHEVRON_DOWN;
    button.append(valueSpan, chevron);

    const list = document.createElement('ul');
    list.className = 'ds-select__listbox';
    list.id = listId;
    list.setAttribute('role', 'listbox');
    if (label) list.setAttribute('aria-labelledby', label.id);
    list.hidden = true;
    if (label) {
      const title = document.createElement('li');
      title.className = 'ds-select__title';
      title.setAttribute('aria-hidden', 'true');
      title.textContent = label.textContent.trim();
      list.append(title);
    }
    const items = [...select.options].map((option, index) => {
      const item = document.createElement('li');
      item.className = 'ds-select__option';
      item.id = `${uid}-option-${index}`;
      item.setAttribute('role', 'option');
      item.dataset.value = option.value;
      if (option.disabled) item.setAttribute('aria-disabled', 'true');
      const check = document.createElement('span');
      check.className = 'ds-select__check';
      check.innerHTML = DS_CHECK;
      const text = document.createElement('span');
      text.textContent = option.textContent.trim();
      item.append(check, text);
      list.append(item);
      return item;
    });
    wrap.append(button, list);
    select.setAttribute('aria-hidden', 'true');
    select.tabIndex = -1;

    const enabled = () => items.filter((i) => i.getAttribute('aria-disabled') !== 'true');
    let active = null;
    const syncFromNative = () => {
      const current = select.options[select.selectedIndex];
      valueSpan.textContent = current ? current.textContent.trim() : '';
      valueSpan.classList.toggle('ds-select__value--placeholder', Boolean(current) && current.value === '');
      items.forEach((item) => item.setAttribute('aria-selected', item.dataset.value === select.value ? 'true' : 'false'));
      button.disabled = select.disabled;
      for (const attr of ['aria-invalid', 'aria-describedby', 'aria-required']) {
        const v = select.getAttribute(attr);
        if (v) button.setAttribute(attr, v); else button.removeAttribute(attr);
      }
      if (select.required) button.setAttribute('aria-required', 'true');
    };
    const setActive = (item) => {
      active = item ?? null;
      items.forEach((i) => i.classList.toggle('ds-select__option--active', i === active));
      if (active) {
        button.setAttribute('aria-activedescendant', active.id);
        active.scrollIntoView({ block: 'nearest' });
      } else button.removeAttribute('aria-activedescendant');
    };
    const close = () => {
      list.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      setActive(null);
    };
    const open = (preferLast = false) => {
      if (select.disabled) return;
      list.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      const pool = enabled();
      const selected = pool.find((i) => i.getAttribute('aria-selected') === 'true');
      setActive(selected ?? (preferLast ? pool[pool.length - 1] : pool[0]) ?? null);
    };
    const choose = (item) => {
      if (!item || item.getAttribute('aria-disabled') === 'true') return;
      if (select.value !== item.dataset.value) {
        select.value = item.dataset.value;
        select.dispatchEvent(new Event('input', { bubbles: true }));
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
      syncFromNative();
      close();
      button.focus();
    };
    const move = (delta) => {
      const pool = enabled();
      if (!pool.length) return;
      const index = pool.indexOf(active);
      setActive(pool[(index + delta + pool.length) % pool.length]);
    };
    /* Busca por letra (typeahead): buffer curto, ignora acento/caixa;
       fechado, troca o valor como o nativo; aberto, move o ativo. */
    let buffer = '';
    let bufferTimer = null;
    const typeahead = (char) => {
      buffer += char;
      clearTimeout(bufferTimer);
      bufferTimer = setTimeout(() => { buffer = ''; }, 600);
      const term = normalizeText(buffer);
      const pool = enabled();
      const start = pool.indexOf(active);
      const ordered = [...pool.slice(start + 1), ...pool.slice(0, start + 1)];
      const match = ordered.find((i) => normalizeText(i.textContent).startsWith(term))
        ?? pool.find((i) => normalizeText(i.textContent).startsWith(normalizeText(char)));
      if (!match) return;
      if (list.hidden) choose(match); else setActive(match);
    };

    button.addEventListener('click', () => (list.hidden ? open() : close()));
    button.addEventListener('keydown', (event) => {
      const isOpen = !list.hidden;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (!isOpen) open(event.key === 'ArrowUp'); else move(event.key === 'ArrowDown' ? 1 : -1);
      } else if (event.key === 'Home' && isOpen) { event.preventDefault(); setActive(enabled()[0] ?? null); }
      else if (event.key === 'End' && isOpen) { event.preventDefault(); const pool = enabled(); setActive(pool[pool.length - 1] ?? null); }
      else if (event.key === 'PageDown' && isOpen) { event.preventDefault(); move(10); }
      else if (event.key === 'PageUp' && isOpen) { event.preventDefault(); move(-10); }
      else if ((event.key === 'Enter' || event.key === ' ') && isOpen) { event.preventDefault(); choose(active); }
      else if ((event.key === 'Enter' || event.key === ' ') && !isOpen) { event.preventDefault(); open(); }
      else if (event.key === 'Escape' && isOpen) { event.preventDefault(); close(); }
      else if (event.key === 'Tab' && isOpen) close();
      else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) typeahead(event.key);
    });
    items.forEach((item) => {
      item.addEventListener('mousedown', (event) => { event.preventDefault(); choose(item); });
      item.addEventListener('mouseenter', () => { if (item.getAttribute('aria-disabled') !== 'true') setActive(item); });
    });
    document.addEventListener('click', (event) => {
      if (!list.hidden && !wrap.contains(event.target)) close();
    });
    /* Rótulo aponta para o nativo escondido: o clique foca o gatilho. */
    label?.addEventListener('click', (event) => { event.preventDefault(); button.focus(); });
    /* Valor/erro/disabled mudados por fora refletem no gatilho. */
    select.addEventListener('change', syncFromNative);
    new MutationObserver(syncFromNative).observe(select, { attributes: true, attributeFilter: ['disabled', 'aria-invalid', 'aria-describedby', 'required'] });
    /* required vazio: a bolha nativa apontaria para o campo invisível;
       em vez disso abre o painel e foca o gatilho. */
    select.addEventListener('invalid', (event) => { event.preventDefault(); open(); button.focus(); });
    syncFromNative();
  });
}

function initAutocompletes(scope) {
  scope.querySelectorAll('[data-ds-autocomplete]').forEach((root) => {
    const input = root.querySelector('.ds-autocomplete__input');
    const list = root.querySelector('.ds-autocomplete__listbox');
    if (!input || !list) return;
    const options = [...list.querySelectorAll('.ds-autocomplete__option')];
    const empty = list.querySelector('.ds-autocomplete__empty');
    const status = root.querySelector('[data-ds-autocomplete-status]');
    let active = null;
    const visible = () => options.filter((o) => !o.hidden);
    const setActive = (option) => {
      active = option ?? null;
      options.forEach((o) => o.classList.toggle('ds-autocomplete__option--active', o === active));
      if (active) {
        input.setAttribute('aria-activedescendant', active.id);
        active.scrollIntoView({ block: 'nearest' });
      } else {
        input.removeAttribute('aria-activedescendant');
      }
    };
    const close = () => {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      setActive(null);
    };
    const apply = () => {
      const term = normalizeText(input.value);
      options.forEach((o) => { o.hidden = term !== '' && !normalizeText(o.dataset.value ?? o.textContent).includes(term); });
      const shown = visible();
      if (empty) empty.hidden = shown.length > 0;
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
      if (status) status.textContent = shown.length === 0
        ? 'Nenhuma sugestão encontrada.'
        : `${shown.length} ${shown.length === 1 ? 'sugestão disponível' : 'sugestões disponíveis'}.`;
      setActive(shown.find((o) => o.getAttribute('aria-selected') === 'true') ?? shown[0] ?? null);
    };
    const choose = (option) => {
      if (!option) return;
      const value = option.dataset.value ?? option.textContent.trim();
      input.value = value;
      options.forEach((o) => o.setAttribute('aria-selected', o === option ? 'true' : 'false'));
      root.dispatchEvent(new CustomEvent('ds-autocomplete-select', { bubbles: true, detail: { value } }));
      close();
      input.focus();
    };
    input.addEventListener('input', apply);
    input.addEventListener('focus', () => { if (input.value) apply(); });
    input.addEventListener('keydown', (event) => {
      const shown = visible();
      const index = shown.indexOf(active);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (list.hidden) { apply(); return; }
        const delta = event.key === 'ArrowDown' ? 1 : -1;
        setActive(shown[(index + delta + shown.length) % shown.length] ?? null);
      } else if (event.key === 'Home' && !list.hidden) {
        event.preventDefault(); setActive(shown[0] ?? null);
      } else if (event.key === 'End' && !list.hidden) {
        event.preventDefault(); setActive(shown[shown.length - 1] ?? null);
      } else if (event.key === 'Enter' && !list.hidden && active) {
        event.preventDefault(); choose(active);
      } else if (event.key === 'Escape' && !list.hidden) {
        event.preventDefault(); close();
      } else if (event.key === 'Tab') {
        close();
      }
    });
    options.forEach((option) => {
      option.addEventListener('mousedown', (event) => { event.preventDefault(); choose(option); });
      option.addEventListener('mouseenter', () => setActive(option));
    });
    document.addEventListener('click', (event) => {
      if (!list.hidden && !root.contains(event.target)) close();
    });
  });
}

function initDataGrids(scope) {
  scope.querySelectorAll('[data-ds-datagrid]').forEach((root) => {
    const table = root.querySelector('table');
    const body = table?.tBodies[0];
    if (!body) return;
    const pageSize = Math.max(1, Number(root.dataset.pageSize) || 10);
    const status = root.querySelector('[data-ds-datagrid-status]');
    const pageInfo = root.querySelector('[data-ds-datagrid-page-info]');
    const prev = root.querySelector('[data-ds-datagrid-prev]');
    const next = root.querySelector('[data-ds-datagrid-next]');
    const selectAll = root.querySelector('[data-ds-datagrid-select-all]');
    let page = 1;
    const rows = () => [...body.rows].filter((r) => !r.querySelector('.ds-table__empty'));
    const selected = () => rows().filter((r) => r.querySelector('[data-ds-datagrid-select]')?.checked);
    const apply = () => {
      const all = rows();
      const pages = Math.max(1, Math.ceil(all.length / pageSize));
      page = Math.min(Math.max(1, page), pages);
      all.forEach((row, i) => { row.hidden = i < (page - 1) * pageSize || i >= page * pageSize; });
      if (pageInfo) pageInfo.textContent = `Página ${page} de ${pages} · ${all.length} ${all.length === 1 ? 'item' : 'itens'}`;
      if (prev) prev.disabled = page <= 1;
      if (next) next.disabled = page >= pages;
      const chosen = selected();
      if (status) status.textContent = chosen.length === 0
        ? 'Nenhum item selecionado.'
        : `${chosen.length} ${chosen.length === 1 ? 'item selecionado' : 'itens selecionados'}.`;
      if (selectAll) {
        const visibleRows = all.filter((r) => !r.hidden);
        const checkedVisible = visibleRows.filter((r) => r.querySelector('[data-ds-datagrid-select]')?.checked);
        selectAll.checked = visibleRows.length > 0 && checkedVisible.length === visibleRows.length;
        selectAll.indeterminate = checkedVisible.length > 0 && checkedVisible.length < visibleRows.length;
      }
    };
    body.addEventListener('change', (event) => {
      const box = event.target.closest?.('[data-ds-datagrid-select]');
      if (!box) return;
      box.closest('tr')?.classList.toggle('ds-data-grid__row--selected', box.checked);
      apply();
    });
    selectAll?.addEventListener('change', () => {
      rows().filter((r) => !r.hidden).forEach((row) => {
        const box = row.querySelector('[data-ds-datagrid-select]');
        if (box) { box.checked = selectAll.checked; row.classList.toggle('ds-data-grid__row--selected', box.checked); }
      });
      apply();
    });
    prev?.addEventListener('click', () => { page -= 1; apply(); });
    next?.addEventListener('click', () => { page += 1; apply(); });
    // Ordenação da Table reordena as linhas; a paginação reaplica depois.
    table.querySelectorAll('.ds-table__sort').forEach((button) => {
      button.addEventListener('click', () => setTimeout(apply, 0));
    });
    apply();
  });
}

const MONTHS_PT = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const WEEKDAYS_PT = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

function parseDatePtBr(value) {
  const m = String(value ?? '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const date = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return date.getDate() === Number(m[1]) && date.getMonth() === Number(m[2]) - 1 ? date : null;
}
function formatDatePtBr(date) {
  return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
}
function sameDay(a, b) {
  return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function initDatePickers(scope) {
  scope.querySelectorAll('[data-ds-datepicker]').forEach((root) => {
    const input = root.querySelector('.ds-date-picker__input');
    const toggle = root.querySelector('[data-ds-datepicker-toggle]');
    const calendar = root.querySelector('.ds-date-picker__calendar');
    if (!input || !toggle || !calendar) return;
    const min = parseDatePtBr(root.dataset.min);
    const max = parseDatePtBr(root.dataset.max);
    let view = parseDatePtBr(input.value) ?? new Date();
    view = new Date(view.getFullYear(), view.getMonth(), 1);
    let focusDate = parseDatePtBr(input.value) ?? new Date();
    const inRange = (date) => (!min || date >= new Date(min.getFullYear(), min.getMonth(), min.getDate()))
      && (!max || date <= new Date(max.getFullYear(), max.getMonth(), max.getDate(), 23, 59, 59));
    const close = (focus = false) => {
      calendar.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      if (focus) input.focus();
    };
    const render = () => {
      const selected = parseDatePtBr(input.value);
      const today = new Date();
      const first = new Date(view.getFullYear(), view.getMonth(), 1);
      const start = new Date(view.getFullYear(), view.getMonth(), 1 - first.getDay());
      let rowsHtml = '';
      for (let week = 0; week < 6; week += 1) {
        let cells = '';
        for (let dow = 0; dow < 7; dow += 1) {
          const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + week * 7 + dow);
          const outside = date.getMonth() !== view.getMonth();
          const disabled = outside || !inRange(date);
          const label = `${date.getDate()} de ${MONTHS_PT[date.getMonth()]} de ${date.getFullYear()}`;
          cells += `<td role="gridcell" aria-selected="${sameDay(date, selected) ? 'true' : 'false'}">`
            + `<button type="button" class="ds-date-picker__day${outside ? ' ds-date-picker__day--outside' : ''}"`
            + ` data-date="${formatDatePtBr(date)}" aria-label="${label}"`
            + `${sameDay(date, today) ? ' aria-current="date"' : ''}`
            + ` tabindex="${sameDay(date, focusDate) ? '0' : '-1'}"${disabled ? ' disabled' : ''}>${date.getDate()}</button></td>`;
        }
        rowsHtml += `<tr>${cells}</tr>`;
      }
      calendar.innerHTML = `<div class="ds-date-picker__head">`
        + `<button type="button" class="ds-icon-button ds-icon-button--sm" data-ds-datepicker-prev aria-label="Mês anterior">‹</button>`
        + `<span class="ds-date-picker__month" aria-live="polite">${MONTHS_PT[view.getMonth()]} de ${view.getFullYear()}</span>`
        + `<button type="button" class="ds-icon-button ds-icon-button--sm" data-ds-datepicker-next aria-label="Próximo mês">›</button></div>`
        + `<table class="ds-date-picker__grid" role="grid" aria-label="Calendário de ${MONTHS_PT[view.getMonth()]} de ${view.getFullYear()}">`
        + `<thead><tr>${WEEKDAYS_PT.map((d) => `<th class="ds-date-picker__weekday" scope="col" abbr="${d}">${d}</th>`).join('')}</tr></thead>`
        + `<tbody>${rowsHtml}</tbody></table>`;
      calendar.querySelector('[data-ds-datepicker-prev]').addEventListener('click', () => {
        view = new Date(view.getFullYear(), view.getMonth() - 1, 1);
        focusDate = new Date(view.getFullYear(), view.getMonth(), Math.min(focusDate.getDate(), 28));
        render(); focusDay();
      });
      calendar.querySelector('[data-ds-datepicker-next]').addEventListener('click', () => {
        view = new Date(view.getFullYear(), view.getMonth() + 1, 1);
        focusDate = new Date(view.getFullYear(), view.getMonth(), Math.min(focusDate.getDate(), 28));
        render(); focusDay();
      });
      calendar.querySelectorAll('.ds-date-picker__day').forEach((day) => {
        day.addEventListener('click', () => choose(parseDatePtBr(day.dataset.date)));
        day.addEventListener('keydown', onDayKeydown);
      });
    };
    const focusDay = () => {
      calendar.querySelector(`.ds-date-picker__day[data-date="${formatDatePtBr(focusDate)}"]`)?.focus();
    };
    const moveFocus = (date) => {
      focusDate = date;
      if (date.getMonth() !== view.getMonth() || date.getFullYear() !== view.getFullYear()) {
        view = new Date(date.getFullYear(), date.getMonth(), 1);
      }
      render();
      focusDay();
    };
    const onDayKeydown = (event) => {
      const current = parseDatePtBr(event.currentTarget.dataset.date) ?? focusDate;
      const delta = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 7, ArrowUp: -7 }[event.key];
      if (delta) {
        event.preventDefault();
        moveFocus(new Date(current.getFullYear(), current.getMonth(), current.getDate() + delta));
      } else if (event.key === 'Home') {
        event.preventDefault();
        moveFocus(new Date(current.getFullYear(), current.getMonth(), current.getDate() - current.getDay()));
      } else if (event.key === 'End') {
        event.preventDefault();
        moveFocus(new Date(current.getFullYear(), current.getMonth(), current.getDate() + (6 - current.getDay())));
      } else if (event.key === 'PageUp' || event.key === 'PageDown') {
        event.preventDefault();
        const months = (event.key === 'PageDown' ? 1 : -1) * (event.shiftKey ? 12 : 1);
        moveFocus(new Date(current.getFullYear(), current.getMonth() + months, Math.min(current.getDate(), 28)));
      } else if (event.key === 'Escape') {
        event.preventDefault(); close(true);
      }
    };
    const choose = (date) => {
      if (!date || !inRange(date)) return;
      input.value = formatDatePtBr(date);
      input.removeAttribute('aria-invalid');
      root.dispatchEvent(new CustomEvent('ds-datepicker-select', { bubbles: true, detail: { value: input.value, date } }));
      close(true);
    };
    const open = () => {
      const selected = parseDatePtBr(input.value);
      focusDate = selected ?? new Date();
      view = new Date(focusDate.getFullYear(), focusDate.getMonth(), 1);
      render();
      calendar.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      focusDay();
    };
    toggle.addEventListener('click', () => (calendar.hidden ? open() : close(true)));
    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' && calendar.hidden) { event.preventDefault(); open(); }
      if (event.key === 'Escape' && !calendar.hidden) { event.preventDefault(); close(); }
    });
    input.addEventListener('change', () => {
      if (input.value.trim() === '') { input.removeAttribute('aria-invalid'); return; }
      const parsed = parseDatePtBr(input.value);
      if (!parsed || !inRange(parsed)) input.setAttribute('aria-invalid', 'true');
      else { input.value = formatDatePtBr(parsed); input.removeAttribute('aria-invalid'); }
    });
    document.addEventListener('click', (event) => {
      if (!calendar.hidden && !root.contains(event.target)) close();
    });
  });
}

function initRatings(scope) {
  scope.querySelectorAll('[data-ds-rating]').forEach((root) => {
    const inputs = [...root.querySelectorAll('.ds-rating__input')];
    const value = root.querySelector('[data-ds-rating-value]');
    const update = () => {
      const checked = inputs.find((i) => i.checked);
      if (value) value.textContent = checked ? `${checked.value} de ${inputs.length}` : 'Sem avaliação';
    };
    inputs.forEach((input) => input.addEventListener('change', () => {
      update();
      root.dispatchEvent(new CustomEvent('ds-rating-change', { bubbles: true, detail: { value: Number(input.value) } }));
    }));
    update();
  });
}

function initTreeViews(scope) {
  scope.querySelectorAll('[data-ds-treeview]').forEach((tree) => {
    const items = [...tree.querySelectorAll('.ds-tree-view__item')];
    const rowOf = (item) => item.querySelector(':scope > .ds-tree-view__row');
    const groupOf = (item) => item.querySelector(':scope > .ds-tree-view__group');
    const visibleItems = () => items.filter((item) => {
      let parent = item.parentElement?.closest('.ds-tree-view__item');
      while (parent) {
        if (parent.getAttribute('aria-expanded') !== 'true') return false;
        parent = parent.parentElement?.closest('.ds-tree-view__item');
      }
      return true;
    });
    const setExpanded = (item, expanded) => {
      if (!groupOf(item)) return;
      item.setAttribute('aria-expanded', expanded ? 'true' : 'false');
      groupOf(item).hidden = !expanded;
    };
    const select = (item) => {
      items.forEach((other) => other.setAttribute('aria-selected', other === item ? 'true' : 'false'));
      tree.dispatchEvent(new CustomEvent('ds-tree-select', {
        bubbles: true,
        detail: { value: item.dataset.value ?? rowOf(item)?.textContent.trim() },
      }));
    };
    const focusItem = (item) => {
      items.forEach((other) => { const row = rowOf(other); if (row) row.tabIndex = other === item ? 0 : -1; });
      rowOf(item)?.focus();
    };
    items.forEach((item) => {
      const row = rowOf(item);
      if (!row) return;
      row.addEventListener('click', (event) => {
        if (event.target.closest('[data-ds-tree-toggle]') && groupOf(item)) {
          setExpanded(item, item.getAttribute('aria-expanded') !== 'true');
        }
        select(item);
        focusItem(item);
      });
      row.addEventListener('keydown', (event) => {
        const shown = visibleItems();
        const index = shown.indexOf(item);
        if (event.key === 'ArrowDown') { event.preventDefault(); focusItem(shown[Math.min(index + 1, shown.length - 1)]); }
        else if (event.key === 'ArrowUp') { event.preventDefault(); focusItem(shown[Math.max(index - 1, 0)]); }
        else if (event.key === 'Home') { event.preventDefault(); focusItem(shown[0]); }
        else if (event.key === 'End') { event.preventDefault(); focusItem(shown[shown.length - 1]); }
        else if (event.key === 'ArrowRight') {
          event.preventDefault();
          if (groupOf(item) && item.getAttribute('aria-expanded') !== 'true') setExpanded(item, true);
          else if (groupOf(item)) focusItem(shown[index + 1] ?? item);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          if (groupOf(item) && item.getAttribute('aria-expanded') === 'true') setExpanded(item, false);
          else {
            const parent = item.parentElement?.closest('.ds-tree-view__item');
            if (parent) focusItem(parent);
          }
        } else if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          if (groupOf(item)) setExpanded(item, item.getAttribute('aria-expanded') !== 'true');
          select(item);
        } else if (/^[a-z0-9]$/i.test(event.key)) {
          const term = normalizeText(event.key);
          const next = [...shown.slice(index + 1), ...shown.slice(0, index + 1)]
            .find((candidate) => normalizeText(rowOf(candidate)?.textContent).startsWith(term));
          if (next) focusItem(next);
        }
      });
    });
    const first = visibleItems()[0];
    if (first) items.forEach((item) => { const row = rowOf(item); if (row) row.tabIndex = item === first ? 0 : -1; });
  });
}

/* Máscaras progressivas do Input (26/12/2026, fila diária): telefone,
   moeda e documento (CPF/CNPJ). Máscara é apresentação, não validação:
   dígito verificador e existência do número são de quem consome, que
   sinaliza erro em texto + aria-invalid. O valor cru fica em
   data-ds-raw-value (telefone/documento: só dígitos; moeda: decimal com
   ponto, ex. "1234.56") e o evento ds-format-change carrega os dois. */
const onlyDigits = (value) => String(value ?? '').replace(/\D/g, '');

function formatTelefone(value) {
  let d = onlyDigits(value);
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2); // DDI colado junto
  d = d.slice(0, 11);
  if (d.length === 0) return '';
  if (d.length <= 2) return `(${d}`;
  const ddd = d.slice(0, 2);
  const rest = d.slice(2);
  // 9 dígitos = celular (5+4); até 8 = fixo em formação (4+4)
  const cut = rest.length > 8 ? 5 : 4;
  return rest.length > cut
    ? `(${ddd}) ${rest.slice(0, cut)}-${rest.slice(cut)}`
    : `(${ddd}) ${rest}`;
}

function formatDocumento(value) {
  const d = onlyDigits(value).slice(0, 14);
  if (d.length <= 11) { // CPF 000.000.000-00 (progressivo)
    return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 9)].filter(Boolean).join('.')
      + (d.length > 9 ? `-${d.slice(9)}` : '');
  }
  // 12+ dígitos vira CNPJ 00.000.000/0000-00
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}`
    + (d.length > 12 ? `-${d.slice(12)}` : '');
}

function formatMoeda(value) {
  const d = onlyDigits(value).replace(/^0+(?=\d)/, '').slice(0, 15);
  if (d === '') return '';
  const cents = d.padStart(3, '0');
  const reais = cents.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `R$ ${reais},${cents.slice(-2)}`;
}

const DS_FORMATTERS = { telefone: formatTelefone, moeda: formatMoeda, documento: formatDocumento };

function rawValue(kind, formatted) {
  const d = onlyDigits(formatted);
  if (kind !== 'moeda') return d;
  if (d === '') return '';
  const cents = d.replace(/^0+(?=\d)/, '').padStart(3, '0');
  return `${cents.slice(0, -2)}.${cents.slice(-2)}`;
}

function initFormats(scope) {
  scope.querySelectorAll('input[data-ds-format]').forEach((input) => {
    const kind = input.getAttribute('data-ds-format');
    const format = DS_FORMATTERS[kind];
    if (!format) return;
    if (!input.hasAttribute('inputmode')) {
      input.setAttribute('inputmode', kind === 'moeda' ? 'decimal' : 'numeric');
    }
    const apply = (keepCaret = true) => {
      const caret = input.selectionStart ?? input.value.length;
      const digitsBefore = onlyDigits(input.value.slice(0, caret)).length;
      const formatted = format(input.value);
      if (formatted !== input.value) input.value = formatted;
      input.dataset.dsRawValue = rawValue(kind, formatted);
      if (keepCaret && document.activeElement === input) {
        // moeda entra pela direita (centavos): cursor sempre no fim,
        // senão o zero de preenchimento rouba a posição do próximo dígito
        let pos = formatted.length;
        if (kind === 'moeda') {
          try { input.setSelectionRange(pos, pos); } catch { /* type sem seleção */ }
        } else {
        let seen = 0;
        for (let i = 0; i < formatted.length; i += 1) {
          if (/\d/.test(formatted[i])) seen += 1;
          if (seen === digitsBefore) { pos = i + 1; break; }
        }
        if (digitsBefore === 0) pos = formatted.search(/\d/);
        try { input.setSelectionRange(Math.max(pos, 0), Math.max(pos, 0)); } catch { /* type sem seleção */ }
        }
      }
      input.dispatchEvent(new CustomEvent('ds-format-change', {
        bubbles: true, detail: { format: kind, value: formatted, rawValue: input.dataset.dsRawValue },
      }));
    };
    // Backspace/Delete sobre separador apaga o dígito vizinho, senão a
    // reformatação prende o cursor no mesmo lugar.
    input.addEventListener('keydown', (event) => {
      if (event.key !== 'Backspace' && event.key !== 'Delete') return;
      const start = input.selectionStart; const end = input.selectionEnd;
      if (start === null || start !== end) return;
      const idx = event.key === 'Backspace' ? start - 1 : start;
      if (idx < 0 || idx >= input.value.length || /\d/.test(input.value[idx])) return;
      const digitIdx = event.key === 'Backspace'
        ? input.value.slice(0, idx).search(/\d(?=[^\d]*$)/)
        : idx + 1 + input.value.slice(idx + 1).search(/\d/);
      if (digitIdx < 0 || digitIdx >= input.value.length) return;
      event.preventDefault();
      input.value = input.value.slice(0, digitIdx) + input.value.slice(digitIdx + 1);
      const caret = event.key === 'Backspace' ? digitIdx : start;
      try { input.setSelectionRange(caret, caret); } catch { /* idem */ }
      apply();
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    input.addEventListener('input', () => apply());
    if (input.value) apply(false);
    else input.dataset.dsRawValue = '';
  });
}

function initDrawers(scope) {
  scope.querySelectorAll('dialog.ds-drawer').forEach((drawer) => {
    drawer.addEventListener('click', (event) => {
      if (event.target === drawer) drawer.close();
    });
  });
}

/**
 * Cantos da tela: a web não expõe o raio exato do canto do aparelho
 * (só env(safe-area-inset-*)). Contrato: valor declarado pelo
 * hospedeiro/marca vence; sem declaração, insets que indicam tela
 * arredondada (notch/ilha/home indicator) ligam a aproximação do
 * núcleo; sem sinal, zero — desconhecido não inventa curva.
 * App nativo/webview que lê o raio real (Android API 31+
 * WindowInsets.getRoundedCorner) injeta --ds-screen-radius ou
 * data-ds-screen-radius no <html> antes do init.
 */
function estimateScreenCornerRadius(insets, approximation = 40) {
  const { top = 0, right = 0, bottom = 0, left = 0 } = insets ?? {};
  const rounded = top >= 40 || bottom >= 20 || left >= 40 || right >= 40;
  return rounded && approximation > 0 ? approximation : 0;
}

function readSafeAreaInsets() {
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;' +
    'padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
  document.body?.append(probe);
  const cs = getComputedStyle(probe);
  const insets = {
    top: parseFloat(cs.paddingTop) || 0,
    right: parseFloat(cs.paddingRight) || 0,
    bottom: parseFloat(cs.paddingBottom) || 0,
    left: parseFloat(cs.paddingLeft) || 0,
  };
  probe.remove();
  return insets;
}

function initScreenCorners() {
  const root = document.documentElement;
  const resolve = () => {
    if (root.dataset.dsScreenCorners === 'off') {
      root.dataset.dsScreenCornersSource = 'desligado';
      return;
    }
    const declaredAttr = parseFloat(root.dataset.dsScreenRadius ?? '');
    if (Number.isFinite(declaredAttr) && declaredAttr > 0) {
      root.style.setProperty('--ds-screen-radius-resolved', `${declaredAttr}px`);
      root.dataset.dsScreenCornersSource = 'declarado';
      return;
    }
    const declaredCss = parseFloat(getComputedStyle(root).getPropertyValue('--ds-screen-radius')) || 0;
    if (declaredCss > 0) {
      root.dataset.dsScreenCornersSource = 'declarado';
      return;
    }
    const styles = getComputedStyle(root);
    const approximation = parseFloat(styles.getPropertyValue('--ds-radius-screen-fallback')) ||
      parseFloat(styles.getPropertyValue('--ds-screen-corner-radius-approximation')) || 40;
    const estimated = estimateScreenCornerRadius(readSafeAreaInsets(), approximation);
    root.style.setProperty('--ds-screen-radius-resolved', `${estimated}px`);
    root.dataset.dsScreenCornersSource = estimated > 0 ? 'aproximado' : 'desconhecido';
  };
  resolve();
  // Girar o aparelho muda os insets: re-resolve sem religar handlers.
  if (!root.dataset.dsScreenCornersListening) {
    root.dataset.dsScreenCornersListening = 'true';
    addEventListener('resize', resolve, { passive: true });
    addEventListener('orientationchange', resolve, { passive: true });
  }
}


function initCerne(scope = document) {
  // Idempotente: auto-init + chamada do consumidor (ou duas cópias do
  // script na página) não podem ligar os handlers duas vezes — menu e
  // calendário abririam e fechariam no mesmo clique. A marca vive no DOM.
  const root = scope === document ? document.documentElement : scope;
  if (root.dataset?.dsInit) return;
  if (root.dataset) root.dataset.dsInit = 'true';
  if (scope === document) initScreenCorners();
  scope.querySelectorAll('[data-ds-tabs]').forEach(initTabs);
  initDialogs(scope);
  initToasts(scope);
  initLoading(scope);
  initCounters(scope);
  initAccordions(scope);
  initTables(scope);
  initAvatars(scope);
  initToggles(scope);
  initMenus(scope);
  initCommandPalettes(scope);
  initCopy(scope);
  initSliders(scope);
  initSearchClear(scope);
  initSelects(scope);
  initAutocompletes(scope);
  initDataGrids(scope);
  initDatePickers(scope);
  initRatings(scope);
  initTreeViews(scope);
  initDrawers(scope);
  initFormats(scope);
}

export { initCerne, formatTelefone, formatMoeda, formatDocumento, estimateScreenCornerRadius };

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initCerne());
  } else {
    initCerne();
  }
}
