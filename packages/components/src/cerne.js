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
 *   [data-ds-menu]            menu suspenso (botão + lista)
 *   [data-ds-command-open=id] abre a command palette de id (⌘K/Ctrl+K)
 *   [data-ds-copy]            botão que copia texto (valor ou alvo)
 *   [data-ds-toggle]          IconButton/Tag com aria-pressed alternável
 *   [data-ds-slider-readout-for=id] valor ao vivo do slider de id
 * Button com aria-busy="true" não ativa (loading sem perder o foco).
 */

function initTabs(root) {
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  if (tabs.length === 0) return;

  function select(tab, focus = false) {
    for (const t of tabs) {
      const selected = t === tab;
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      t.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !selected;
    }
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

function initAvatars(scope) {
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
    const close = (focus = false) => {
      list.hidden = true;
      button.setAttribute('aria-expanded', 'false');
      if (focus) button.focus();
    };
    const open = () => {
      list.hidden = false;
      button.setAttribute('aria-expanded', 'true');
      (items.find((i) => i.getAttribute('aria-checked') === 'true') ?? items[0])?.focus();
    };
    button.addEventListener('click', () => (list.hidden ? open() : close(true)));
    button.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        open();
      }
    });
    items.forEach((item, index) => {
      item.addEventListener('click', () => {
        items.forEach((other) => other.setAttribute('aria-checked', other === item ? 'true' : 'false'));
        menu.dispatchEvent(new CustomEvent('ds-menu-select', { bubbles: true, detail: { value: item.dataset.value ?? item.textContent.trim() } }));
        close(true);
      });
      item.addEventListener('keydown', (event) => {
        let next = null;
        if (event.key === 'ArrowDown') next = items[(index + 1) % items.length];
        else if (event.key === 'ArrowUp') next = items[(index - 1 + items.length) % items.length];
        else if (event.key === 'Home') next = items[0];
        else if (event.key === 'End') next = items[items.length - 1];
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
    button.addEventListener('click', () => {
      const input = document.getElementById(button.getAttribute('data-ds-search-clear') ?? '');
      if (!input) return;
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.focus();
    });
  });
}

export function initCerne(scope = document) {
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
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initCerne());
  } else {
    initCerne();
  }
}
