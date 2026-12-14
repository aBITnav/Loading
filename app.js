/* ==========================================================================
   Loading Studio — Interactive Gallery Controller (ES6, Zero Dependencies)
   ========================================================================== */

(function () {
  'use strict';

  const ACCENTS = {
    indigo:  { primary: '#6366f1', secondary: '#a855f7', soft: 'rgba(99, 102, 241, 0.22)' },
    cyan:    { primary: '#06b6d4', secondary: '#3b82f6', soft: 'rgba(6, 182, 212, 0.22)' },
    emerald: { primary: '#10b981', secondary: '#14b8a6', soft: 'rgba(16, 185, 129, 0.22)' },
    rose:    { primary: '#f43f5e', secondary: '#ec4899', soft: 'rgba(244, 63, 94, 0.22)' },
    amber:   { primary: '#f59e0b', secondary: '#f97316', soft: 'rgba(245, 158, 11, 0.22)' },
    violet:  { primary: '#8b5cf6', secondary: '#d946ef', soft: 'rgba(139, 92, 246, 0.22)' }
  };

  const STORAGE_KEYS = {
    theme: 'loading-studio-theme',
    accent: 'loading-studio-accent',
    speed: 'loading-studio-speed'
  };

  const state = {
    category: 'all',
    query: '',
    theme: 'dark',
    accent: 'indigo',
    speed: 1.0,
    paused: false,
    filtered: LOADERS.slice(),
    activeFullscreenId: null,
    activeModalId: null,
    activeTab: 'html'
  };

  const dom = {
    root: document.documentElement,
    body: document.body,
    totalBadge: document.getElementById('totalBadge'),
    searchInput: document.getElementById('searchInput'),
    searchClear: document.getElementById('searchClear'),
    swatchBar: document.getElementById('swatchBar'),
    speedSlider: document.getElementById('speedSlider'),
    speedValue: document.getElementById('speedValue'),
    motionToggle: document.getElementById('motionToggle'),
    motionIcon: document.getElementById('motionIcon'),
    motionLabel: document.getElementById('motionLabel'),
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.getElementById('themeIcon'),
    themeLabel: document.getElementById('themeLabel'),
    randomFullscreenBtn: document.getElementById('randomFullscreenBtn'),
    categoriesBar: document.getElementById('categoriesBar'),
    resultsText: document.getElementById('resultsText'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    galleryGrid: document.getElementById('galleryGrid'),
    fsOverlay: document.getElementById('fullscreenOverlay'),
    fsId: document.getElementById('fsId'),
    fsName: document.getElementById('fsName'),
    fsCategory: document.getElementById('fsCategory'),
    fsStage: document.getElementById('fsStage'),
    fsDesc: document.getElementById('fsDesc'),
    fsCopyBtn: document.getElementById('fsCopyBtn'),
    fsCloseBtn: document.getElementById('fsCloseBtn'),
    fsPrevBtn: document.getElementById('fsPrevBtn'),
    fsNextBtn: document.getElementById('fsNextBtn'),
    modalBackdrop: document.getElementById('codeModalBackdrop'),
    modalId: document.getElementById('modalId'),
    modalTitle: document.getElementById('modalTitle'),
    modalMiniStage: document.getElementById('modalMiniStage'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    codeLabel: document.getElementById('codeLabel'),
    codeOutput: document.getElementById('codeOutput'),
    copyActiveCodeBtn: document.getElementById('copyActiveCodeBtn'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  function safeStorageGet(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value !== null ? value : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage quota / privacy errors
    }
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove('show');
    }, 2200);
  }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    dom.root.setAttribute('data-theme', state.theme);
    safeStorageSet(STORAGE_KEYS.theme, state.theme);
    if (state.theme === 'dark') {
      dom.themeIcon.textContent = '☀';
      dom.themeLabel.textContent = 'Light';
    } else {
      dom.themeIcon.textContent = '☾';
      dom.themeLabel.textContent = 'Dark';
    }
  }

  function applyAccent(accentKey) {
    const key = ACCENTS[accentKey] ? accentKey : 'indigo';
    const palette = ACCENTS[key];
    state.accent = key;
    dom.root.style.setProperty('--accent', palette.primary);
    dom.root.style.setProperty('--accent-2', palette.secondary);
    dom.root.style.setProperty('--accent-soft', palette.soft);
    safeStorageSet(STORAGE_KEYS.accent, key);

    dom.swatchBar.querySelectorAll('.swatch').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.accent === key);
    });

    if (state.activeModalId) {
      updateCodeModalContent();
    }
  }

  function applySpeed(speedVal) {
    const num = Math.min(2, Math.max(0.5, parseFloat(speedVal) || 1));
    state.speed = num;
    dom.root.style.setProperty('--speed', String(num));
    dom.speedSlider.value = String(num);
    dom.speedValue.textContent = num.toFixed(1) + 'x';
    safeStorageSet(STORAGE_KEYS.speed, String(num));

    if (state.activeModalId) {
      updateCodeModalContent();
    }
  }

  function applyMotionPaused(paused, isUserAction) {
    state.paused = Boolean(paused);
    if (isUserAction) {
      dom.root.classList.add('motion-override');
    }
    dom.body.classList.toggle('animations-paused', state.paused);
    dom.motionToggle.classList.toggle('active', state.paused);
    dom.motionToggle.setAttribute('aria-pressed', String(state.paused));
    dom.motionIcon.textContent = state.paused ? '▶' : '⏸';
    dom.motionLabel.textContent = state.paused ? 'Resume' : 'Pause';
  }

  function getCategoryCount(categoryId) {
    if (categoryId === 'all') return LOADERS.length;
    return LOADERS.filter((item) => item.category === categoryId).length;
  }

  function renderCategories() {
    const frag = document.createDocumentFragment();
    LOADER_CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill' + (state.category === cat.id ? ' active' : '');
      btn.dataset.category = cat.id;

      const count = getCategoryCount(cat.id);
      btn.innerHTML =
        '<span aria-hidden="true">' + cat.icon + '</span>' +
        '<span>' + escapeHtml(cat.label) + '</span>' +
        '<span class="cat-count">' + count + '</span>';

      btn.addEventListener('click', () => {
        state.category = cat.id;
        renderCategories();
        filterAndRender();
      });
      frag.appendChild(btn);
    });
    dom.categoriesBar.innerHTML = '';
    dom.categoriesBar.appendChild(frag);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function matchesQuery(loader, rawQuery) {
    if (!rawQuery) return true;
    const q = rawQuery.trim().toLowerCase();
    const cleanedId = q.replace(/^#/, '');
    if (loader.num.includes(cleanedId)) return true;
    if (loader.id.toLowerCase().includes(cleanedId)) return true;
    if (loader.name.toLowerCase().includes(q)) return true;
    if (loader.category.toLowerCase().includes(q)) return true;
    if (loader.description.toLowerCase().includes(q)) return true;
    return loader.tags.some((t) => t.toLowerCase().includes(q));
  }

  function filterAndRender() {
    state.filtered = LOADERS.filter((loader) => {
      const catMatch = state.category === 'all' || loader.category === state.category;
      return catMatch && matchesQuery(loader, state.query);
    });

    const isFiltered = state.category !== 'all' || state.query.trim().length > 0;
    dom.resetFiltersBtn.hidden = !isFiltered;
    dom.searchClear.classList.toggle('visible', state.query.length > 0);
    dom.resultsText.innerHTML =
      'Showing <strong>' + state.filtered.length + '</strong> of <strong>' + LOADERS.length + '</strong> unique loaders';

    renderGallery();
  }

  function renderGallery() {
    dom.galleryGrid.innerHTML = '';

    if (state.filtered.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML =
        '<h3>No matching loaders found</h3>' +
        '<p>Try searching for keywords like <strong>orbit</strong>, <strong>cup</strong>, <strong>skeleton</strong>, <strong>svg</strong>, or an ID like <strong>#042</strong>.</p>' +
        '<button type="button" class="btn btn-primary" id="emptyResetBtn">Show All ' + LOADERS.length + ' Loaders</button>';
      dom.galleryGrid.appendChild(empty);
      empty.querySelector('#emptyResetBtn').addEventListener('click', resetFilters);
      return;
    }

    const frag = document.createDocumentFragment();
    state.filtered.forEach((loader) => {
      const card = document.createElement('article');
      card.className = 'loader-card' + (loader.featured ? ' featured' : '');
      card.dataset.id = loader.id;

      const heritageBadge = loader.featured
        ? '<span class="heritage-tag">Cup/ Classic</span>'
        : '';

      card.innerHTML =
        '<div class="card-top">' +
          '<span class="card-id">#' + loader.num + '</span>' +
          '<span class="card-cat">' + escapeHtml(loader.category) + '</span>' +
        '</div>' +
        '<div class="loader-stage">' + loader.html + '</div>' +
        '<div class="card-body">' +
          '<h3 class="card-title">' + escapeHtml(loader.name) + heritageBadge + '</h3>' +
          '<p class="card-desc">' + escapeHtml(loader.description) + '</p>' +
        '</div>' +
        '<div class="card-actions">' +
          '<button type="button" class="card-btn card-btn-fs" data-action="fullscreen" data-id="' + loader.id + '">⛶ Full Screen</button>' +
          '<button type="button" class="card-btn card-btn-code" data-action="code" data-id="' + loader.id + '">&lt;/&gt; Copy Code</button>' +
        '</div>';

      frag.appendChild(card);
    });

    dom.galleryGrid.appendChild(frag);
  }

  function resetFilters() {
    state.category = 'all';
    state.query = '';
    dom.searchInput.value = '';
    renderCategories();
    filterAndRender();
  }

  function findLoaderById(id) {
    return LOADERS.find((item) => item.id === id) || null;
  }

  /* Full-Screen Preview */
  function openFullscreen(id) {
    const loader = findLoaderById(id);
    if (!loader) return;
    state.activeFullscreenId = loader.id;
    dom.fsId.textContent = '#' + loader.num;
    dom.fsName.textContent = loader.name;
    dom.fsCategory.textContent = loader.category;
    dom.fsDesc.textContent = loader.description;
    dom.fsStage.innerHTML = loader.html;
    dom.fsOverlay.classList.add('open');
    dom.body.style.overflow = 'hidden';
  }

  function closeFullscreen() {
    state.activeFullscreenId = null;
    dom.fsOverlay.classList.remove('open');
    if (!state.activeModalId) {
      dom.body.style.overflow = '';
    }
  }

  function stepFullscreen(delta) {
    if (!state.activeFullscreenId) return;
    const pool = state.filtered.length > 0 ? state.filtered : LOADERS;
    const idx = pool.findIndex((item) => item.id === state.activeFullscreenId);
    const nextIdx = (idx + delta + pool.length) % pool.length;
    openFullscreen(pool[nextIdx].id);
  }

  /* Code Modal & Standalone Snippet Builder */
  function buildStandaloneCss(loader) {
    const palette = ACCENTS[state.accent] || ACCENTS.indigo;
    const rawCss = (typeof LOADER_CSS_MAP !== 'undefined' && LOADER_CSS_MAP[loader.id]) || '';
    const isLight = state.theme === 'light';
    const rootBlock = [
      ':root {',
      '  --accent: ' + palette.primary + ';',
      '  --accent-2: ' + palette.secondary + ';',
      '  --accent-soft: ' + palette.soft + ';',
      '  --loader-track: ' + (isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.14)') + ';',
      '  --loader-surface: ' + (isLight ? '#ffffff' : '#131726') + ';',
      '  --loader-ink: ' + (isLight ? '#0f172a' : '#f1f5f9') + ';',
      '  --speed: ' + state.speed.toFixed(1) + ';',
      '}',
      '',
      '.' + loader.id + ', .' + loader.id + ' *, .' + loader.id + ' *::before, .' + loader.id + ' *::after {',
      '  box-sizing: border-box;',
      '}',
      '.' + loader.id + ' {',
      '  position: relative;',
      '}',
      ''
    ].join('\n');
    return rootBlock + rawCss;
  }

  function getActiveCodeSnippet(loader) {
    const html = loader.html;
    const css = buildStandaloneCss(loader);
    if (state.activeTab === 'html') {
      return { label: 'Standalone HTML markup', code: html };
    }
    if (state.activeTab === 'css') {
      return { label: 'Standalone CSS (includes active accent & speed variables)', code: css };
    }
    return {
      label: 'Drop-in HTML + <style> snippet',
      code: '<!-- ' + loader.name + ' (#' + loader.num + ') -->\n' + html + '\n\n<style>\n' + css + '\n</style>'
    };
  }

  function updateCodeModalContent() {
    const loader = findLoaderById(state.activeModalId);
    if (!loader) return;
    const { label, code } = getActiveCodeSnippet(loader);
    dom.codeLabel.textContent = label;
    dom.codeOutput.textContent = code;
  }

  function openCodeModal(id) {
    const loader = findLoaderById(id);
    if (!loader) return;
    state.activeModalId = loader.id;
    dom.modalId.textContent = '#' + loader.num;
    dom.modalTitle.textContent = loader.name;
    dom.modalMiniStage.innerHTML = loader.html;
    updateCodeModalContent();
    dom.modalBackdrop.classList.add('open');
    dom.body.style.overflow = 'hidden';
  }

  function closeCodeModal() {
    state.activeModalId = null;
    dom.modalBackdrop.classList.remove('open');
    if (!state.activeFullscreenId) {
      dom.body.style.overflow = '';
    }
  }

  function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (_) {
      showToast('Copy failed — please select and copy manually.');
    }
    document.body.removeChild(ta);
  }

  /* Event Bindings */
  function bindEvents() {
    dom.searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      filterAndRender();
    });

    dom.searchClear.addEventListener('click', () => {
      state.query = '';
      dom.searchInput.value = '';
      dom.searchInput.focus();
      filterAndRender();
    });

    dom.swatchBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch');
      if (!btn) return;
      applyAccent(btn.dataset.accent);
    });

    dom.speedSlider.addEventListener('input', (e) => {
      applySpeed(e.target.value);
    });

    dom.motionToggle.addEventListener('click', () => {
      applyMotionPaused(!state.paused, true);
      showToast(state.paused ? 'Animations paused' : 'Animations resumed');
    });

    dom.themeToggle.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    dom.resetFiltersBtn.addEventListener('click', resetFilters);

    dom.randomFullscreenBtn.addEventListener('click', () => {
      const pool = state.filtered.length > 0 ? state.filtered : LOADERS;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      openFullscreen(pick.id);
    });

    dom.galleryGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      if (btn.dataset.action === 'fullscreen') {
        openFullscreen(id);
      } else if (btn.dataset.action === 'code') {
        openCodeModal(id);
      }
    });

    dom.fsCloseBtn.addEventListener('click', closeFullscreen);
    dom.fsPrevBtn.addEventListener('click', () => stepFullscreen(-1));
    dom.fsNextBtn.addEventListener('click', () => stepFullscreen(1));
    dom.fsCopyBtn.addEventListener('click', () => {
      if (state.activeFullscreenId) {
        openCodeModal(state.activeFullscreenId);
      }
    });

    dom.modalCloseBtn.addEventListener('click', closeCodeModal);
    dom.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === dom.modalBackdrop) closeCodeModal();
    });

    document.querySelectorAll('.tab-btn').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.activeTab = tab.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        updateCodeModalContent();
      });
    });

    dom.copyActiveCodeBtn.addEventListener('click', () => {
      const loader = findLoaderById(state.activeModalId);
      if (!loader) return;
      const { code } = getActiveCodeSnippet(loader);
      const tabLabel = state.activeTab.toUpperCase();
      copyToClipboard(code, 'Copied ' + tabLabel + ' for #' + loader.num + ' ' + loader.name);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.activeModalId) {
          closeCodeModal();
        } else if (state.activeFullscreenId) {
          closeFullscreen();
        }
        return;
      }

      if (state.activeFullscreenId && !state.activeModalId) {
        if (e.key === 'ArrowRight') stepFullscreen(1);
        if (e.key === 'ArrowLeft') stepFullscreen(-1);
        return;
      }

      if (e.key === '/' && document.activeElement !== dom.searchInput && !state.activeModalId) {
        e.preventDefault();
        dom.searchInput.focus();
      }
    });
  }

  /* Initialization */
  function init() {
    dom.totalBadge.textContent = LOADERS.length + ' CSS';
    applyTheme(safeStorageGet(STORAGE_KEYS.theme, 'dark'));
    applyAccent(safeStorageGet(STORAGE_KEYS.accent, 'indigo'));
    applySpeed(safeStorageGet(STORAGE_KEYS.speed, '1'));

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    applyMotionPaused(prefersReduced, false);

    renderCategories();
    filterAndRender();
    bindEvents();
  }

  init();
})();
