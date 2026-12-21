/*
 * Copyright (c) 2018-2026 eAbhiSoft — Abhinav Jha (aBITnav)
 * Licensed under the eAbhiSoft Public License v1.0 (EASL-1.0)
 * SPDX-License-Identifier: LicenseRef-EASL-1.0
 * https://eabhisoft.github.io/eAbhiSoft/license.html
 */

/* ==========================================================================
   Loading Studio — 1,040-Loader Interactive Studio Controller
   Features:
     - 48/page Pagination + Load More + IntersectionObserver Offscreen Pause
     - Multi-Facet Filtering (Search + Use Case + Design Skin + Archetype)
     - Drag & Drop Studio Canvas (4 App Frames, Reorder, Property Inspector)
     - Multi-Format Export Modal (HTML+CSS, React/JSX, Web Component, Agentic)
     - Agentic API & llms.txt Live Explorer
     - Dark Mode (default) & Light Mode Persistence
   ========================================================================== */

(function () {
  'use strict';

  const PAGES_BASE = 'https://eabhisoft.github.io/Loading';
  const PAGE_SIZE = 48;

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
    speed: 'loading-studio-speed',
    canvas: 'loading-studio-canvas-v2',
    frame: 'loading-studio-canvas-frame'
  };

  const SKIN_CLASSES = LOADER_SKINS.map((s) => s.className);

  const state = {
    view: 'gallery', // 'gallery' | 'canvas' | 'agentic'
    useCase: 'all',
    skin: 'all',
    category: 'all',
    query: '',
    page: 1,
    extraLoaded: 0, // incremented by "Load +48 More" on current page
    theme: 'dark',
    accent: 'indigo',
    speed: 1.0,
    paused: false,
    filtered: CATALOG_LOADERS.slice(),
    activeFullscreenId: null,
    modalMode: null, // 'single' | 'canvas'
    activeModalId: null,
    activeTab: 'htmlcss',
    canvasFrame: 'ai-chat',
    canvasItems: [],
    selectedCanvasUid: null,
    paletteQuery: '',
    draggedCanvasUid: null,
    agenticLookupId: 'ld-0001'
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
    openCanvasHeroBtn: document.getElementById('openCanvasHeroBtn'),
    tabViewGallery: document.getElementById('tabViewGallery'),
    tabViewCanvas: document.getElementById('tabViewCanvas'),
    tabViewAgentic: document.getElementById('tabViewAgentic'),
    canvasCountBadge: document.getElementById('canvasCountBadge'),
    viewGallery: document.getElementById('viewGallery'),
    viewCanvas: document.getElementById('viewCanvas'),
    viewAgentic: document.getElementById('viewAgentic'),
    useCasesBar: document.getElementById('useCasesBar'),
    skinsBar: document.getElementById('skinsBar'),
    categoriesBar: document.getElementById('categoriesBar'),
    resultsText: document.getElementById('resultsText'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    galleryGrid: document.getElementById('galleryGrid'),
    paginationBar: document.getElementById('paginationBar'),
    loadMoreBtn: document.getElementById('loadMoreBtn'),
    paginationMeta: document.getElementById('paginationMeta'),
    paginationControls: document.getElementById('paginationControls'),
    frameSwitcher: document.getElementById('frameSwitcher'),
    canvasClearBtn: document.getElementById('canvasClearBtn'),
    canvasExportBtn: document.getElementById('canvasExportBtn'),
    paletteSearchInput: document.getElementById('paletteSearchInput'),
    paletteList: document.getElementById('paletteList'),
    canvasAppFrame: document.getElementById('canvasAppFrame'),
    inspectorItemBadge: document.getElementById('inspectorItemBadge'),
    inspectorEmpty: document.getElementById('inspectorEmpty'),
    inspectorForm: document.getElementById('inspectorForm'),
    inspCaption: document.getElementById('inspCaption'),
    inspSkin: document.getElementById('inspSkin'),
    inspScale: document.getElementById('inspScale'),
    inspScaleVal: document.getElementById('inspScaleVal'),
    inspSpeed: document.getElementById('inspSpeed'),
    inspSpeedVal: document.getElementById('inspSpeedVal'),
    inspAccentPicker: document.getElementById('inspAccentPicker'),
    inspAccentHex: document.getElementById('inspAccentHex'),
    inspAccentReset: document.getElementById('inspAccentReset'),
    inspMoveUpBtn: document.getElementById('inspMoveUpBtn'),
    inspMoveDownBtn: document.getElementById('inspMoveDownBtn'),
    inspDuplicateBtn: document.getElementById('inspDuplicateBtn'),
    inspRemoveBtn: document.getElementById('inspRemoveBtn'),
    agenticLookupInput: document.getElementById('agenticLookupInput'),
    agenticRandomBtn: document.getElementById('agenticRandomBtn'),
    agenticCopyPromptBtn: document.getElementById('agenticCopyPromptBtn'),
    agenticLiveStage: document.getElementById('agenticLiveStage'),
    agenticPromptOutput: document.getElementById('agenticPromptOutput'),
    copyFetchRecipeBtn: document.getElementById('copyFetchRecipeBtn'),
    agenticFetchSnippet: document.getElementById('agenticFetchSnippet'),
    dropDock: document.getElementById('dropDock'),
    dropDockTitle: document.getElementById('dropDockTitle'),
    dropDockSubtitle: document.getElementById('dropDockSubtitle'),
    dropDockChips: document.getElementById('dropDockChips'),
    dockOpenCanvasBtn: document.getElementById('dockOpenCanvasBtn'),
    dockCountNum: document.getElementById('dockCountNum'),
    dockExportBtn: document.getElementById('dockExportBtn'),
    fsOverlay: document.getElementById('fullscreenOverlay'),
    fsId: document.getElementById('fsId'),
    fsName: document.getElementById('fsName'),
    fsSkin: document.getElementById('fsSkin'),
    fsUseCase: document.getElementById('fsUseCase'),
    fsAddCanvasBtn: document.getElementById('fsAddCanvasBtn'),
    fsCopyBtn: document.getElementById('fsCopyBtn'),
    fsCloseBtn: document.getElementById('fsCloseBtn'),
    fsStageWrap: document.getElementById('fsStageWrap'),
    fsStage: document.getElementById('fsStage'),
    fsCaption: document.getElementById('fsCaption'),
    fsStatusTitle: document.getElementById('fsStatusTitle'),
    fsDesc: document.getElementById('fsDesc'),
    fsPrevBtn: document.getElementById('fsPrevBtn'),
    fsNextBtn: document.getElementById('fsNextBtn'),
    modalBackdrop: document.getElementById('codeModalBackdrop'),
    modalId: document.getElementById('modalId'),
    modalTitle: document.getElementById('modalTitle'),
    modalSubtitle: document.getElementById('modalSubtitle'),
    modalCloseBtn: document.getElementById('modalCloseBtn'),
    modalMiniStage: document.getElementById('modalMiniStage'),
    agenticPromptBanner: document.getElementById('agenticPromptBanner'),
    copyAgentPromptModalBtn: document.getElementById('copyAgentPromptModalBtn'),
    agentPromptOutput: document.getElementById('agentPromptOutput'),
    codeLabel: document.getElementById('codeLabel'),
    copyActiveCodeBtn: document.getElementById('copyActiveCodeBtn'),
    codeOutput: document.getElementById('codeOutput'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  let offscreenObserver = null;

  /* ==================== Utilities ==================== */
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
      // Ignore quota / privacy errors
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function toPascalCase(str) {
    return String(str)
      .replace(/[^a-zA-Z0-9]+/g, ' ')
      .trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('');
  }

  function hexToSoftRgba(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return 'rgba(99, 102, 241, 0.22)';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return 'rgba(' + r + ', ' + g + ', ' + b + ', 0.22)';
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove('show');
    }, 2400);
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
      showToast('Copy failed — select and copy manually.');
    }
    document.body.removeChild(ta);
  }

  function findLoaderById(id) {
    return CATALOG_BY_ID[id] || null;
  }

  /* ==================== Theme, Accent, Speed, Motion ==================== */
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
    if (state.modalMode) updateExportModalContent();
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

    if (state.modalMode) updateExportModalContent();
  }

  function applySpeed(speedVal) {
    const num = Math.min(2, Math.max(0.5, parseFloat(speedVal) || 1));
    state.speed = num;
    dom.root.style.setProperty('--speed', String(num));
    dom.speedSlider.value = String(num);
    dom.speedValue.textContent = num.toFixed(1) + 'x';
    safeStorageSet(STORAGE_KEYS.speed, String(num));

    if (state.modalMode) updateExportModalContent();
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

  /* ==================== Studio View Switching ==================== */
  function setStudioView(viewName) {
    const valid = viewName === 'canvas' || viewName === 'agentic' ? viewName : 'gallery';
    state.view = valid;

    const views = {
      gallery: [dom.viewGallery, dom.tabViewGallery],
      canvas: [dom.viewCanvas, dom.tabViewCanvas],
      agentic: [dom.viewAgentic, dom.tabViewAgentic]
    };

    Object.keys(views).forEach((key) => {
      const [panel, tab] = views[key];
      const active = key === valid;
      panel.hidden = !active;
      panel.classList.toggle('active', active);
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    dom.dropDock.classList.toggle('hidden-dock', valid !== 'gallery');

    if (valid === 'canvas') {
      renderCanvasPalette();
      renderCanvasFrame();
      renderInspector();
    } else if (valid === 'agentic') {
      renderAgenticLookup();
    }
  }

  /* ==================== IntersectionObserver (60fps Performance) ==================== */
  function setupOffscreenObserver() {
    if (typeof IntersectionObserver === 'undefined') return;
    offscreenObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.removeAttribute('data-offscreen');
          } else {
            entry.target.setAttribute('data-offscreen', 'true');
          }
        });
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );
  }

  /* ==================== Multi-Facet Filters & Pagination ==================== */
  function renderUseCasesBar() {
    const frag = document.createDocumentFragment();

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'cat-pill' + (state.useCase === 'all' ? ' active' : '');
    allBtn.innerHTML = '<span>✦</span><span>All Domains</span><span class="cat-count">' + CATALOG_LOADERS.length + '</span>';
    allBtn.addEventListener('click', () => {
      state.useCase = 'all';
      state.page = 1;
      state.extraLoaded = 0;
      renderFilterBars();
      filterAndRender();
    });
    frag.appendChild(allBtn);

    LOADER_USE_CASES.forEach((uc) => {
      const count = CATALOG_LOADERS.filter((item) => item.useCase === uc.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill' + (state.useCase === uc.id ? ' active' : '');
      btn.innerHTML =
        '<span aria-hidden="true">' + uc.icon + '</span>' +
        '<span>' + escapeHtml(uc.label) + '</span>' +
        '<span class="cat-count">' + count + '</span>';
      btn.addEventListener('click', () => {
        state.useCase = uc.id;
        state.page = 1;
        state.extraLoaded = 0;
        renderFilterBars();
        filterAndRender();
      });
      frag.appendChild(btn);
    });

    dom.useCasesBar.innerHTML = '';
    dom.useCasesBar.appendChild(frag);
  }

  function renderSkinsBar() {
    const frag = document.createDocumentFragment();

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'cat-pill' + (state.skin === 'all' ? ' active' : '');
    allBtn.innerHTML = '<span>◈</span><span>All Skins</span><span class="cat-count">10</span>';
    allBtn.addEventListener('click', () => {
      state.skin = 'all';
      state.page = 1;
      state.extraLoaded = 0;
      renderFilterBars();
      filterAndRender();
    });
    frag.appendChild(allBtn);

    LOADER_SKINS.forEach((sk) => {
      const count = CATALOG_LOADERS.filter((item) => item.skin === sk.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill' + (state.skin === sk.id ? ' active' : '');
      btn.innerHTML =
        '<span aria-hidden="true">' + sk.icon + '</span>' +
        '<span>' + escapeHtml(sk.shortLabel) + '</span>' +
        '<span class="cat-count">' + count + '</span>';
      btn.addEventListener('click', () => {
        state.skin = sk.id;
        state.page = 1;
        state.extraLoaded = 0;
        renderFilterBars();
        filterAndRender();
      });
      frag.appendChild(btn);
    });

    dom.skinsBar.innerHTML = '';
    dom.skinsBar.appendChild(frag);
  }

  function renderCategoriesBar() {
    const frag = document.createDocumentFragment();
    LOADER_CATEGORIES.forEach((cat) => {
      const count = cat.id === 'all'
        ? CATALOG_LOADERS.length
        : CATALOG_LOADERS.filter((item) => item.category === cat.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-pill' + (state.category === cat.id ? ' active' : '');
      btn.innerHTML =
        '<span aria-hidden="true">' + cat.icon + '</span>' +
        '<span>' + escapeHtml(cat.label) + '</span>' +
        '<span class="cat-count">' + count + '</span>';
      btn.addEventListener('click', () => {
        state.category = cat.id;
        state.page = 1;
        state.extraLoaded = 0;
        renderFilterBars();
        filterAndRender();
      });
      frag.appendChild(btn);
    });
    dom.categoriesBar.innerHTML = '';
    dom.categoriesBar.appendChild(frag);
  }

  function renderFilterBars() {
    renderUseCasesBar();
    renderSkinsBar();
    renderCategoriesBar();
  }

  function matchesQuery(item, rawQuery) {
    if (!rawQuery) return true;
    const q = rawQuery.trim().toLowerCase().replace(/^#/, '');
    if (!q) return true;
    return item.searchBlob.indexOf(q) !== -1;
  }

  function filterAndRender() {
    state.filtered = CATALOG_LOADERS.filter((item) => {
      if (state.useCase !== 'all' && item.useCase !== state.useCase) return false;
      if (state.skin !== 'all' && item.skin !== state.skin) return false;
      if (state.category !== 'all' && item.category !== state.category) return false;
      return matchesQuery(item, state.query);
    });

    const totalPages = Math.max(1, Math.ceil(state.filtered.length / PAGE_SIZE));
    if (state.page > totalPages) {
      state.page = 1;
      state.extraLoaded = 0;
    }

    const isFiltered =
      state.useCase !== 'all' ||
      state.skin !== 'all' ||
      state.category !== 'all' ||
      state.query.trim().length > 0;
    dom.resetFiltersBtn.hidden = !isFiltered;
    dom.searchClear.classList.toggle('visible', state.query.length > 0);

    renderGalleryPage();
  }

  function createGalleryCard(loader) {
    const card = document.createElement('article');
    card.className = 'loader-card' + (loader.featured ? ' featured' : '');
    card.dataset.id = loader.id;
    card.setAttribute('draggable', 'true');

    const inCanvas = state.canvasItems.some((c) => c.loaderId === loader.id);
    const heritageBadge = loader.featured
      ? '<span class="heritage-tag">Cup/ Classic</span>'
      : '';

    card.innerHTML =
      '<div class="card-top">' +
        '<div class="card-top-left">' +
          '<span class="card-id">#' + loader.num + '</span>' +
          '<span class="card-badge">' + escapeHtml(SKIN_BY_ID[loader.skin].shortLabel) + '</span>' +
        '</div>' +
        '<span class="card-drag-grip" title="Drag onto Canvas Drop Dock">⋮⋮ Drag</span>' +
      '</div>' +
      '<div class="loader-stage loader-skin-stage ' + loader.skinClass + '">' +
        '<div class="skin-loader-wrap">' + loader.html + '</div>' +
        '<div class="skin-caption">' + escapeHtml(loader.caption) + '</div>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-badges">' +
          '<span class="card-badge badge-usecase">' + loader.useCaseIcon + ' ' + escapeHtml(loader.useCase) + '</span>' +
          '<span class="card-badge">' + escapeHtml(loader.category) + '</span>' +
        '</div>' +
        '<h3 class="card-title">' + escapeHtml(loader.name) + heritageBadge + '</h3>' +
        '<p class="card-desc">' + escapeHtml(loader.description) + '</p>' +
      '</div>' +
      '<div class="card-actions">' +
        '<button type="button" class="card-btn card-btn-add' + (inCanvas ? ' added' : '') + '" data-action="add-canvas" data-id="' + loader.id + '">' + (inCanvas ? '✓ Canvas' : '+ Canvas') + '</button>' +
        '<button type="button" class="card-btn" data-action="fullscreen" data-id="' + loader.id + '">⛶ Full</button>' +
        '<button type="button" class="card-btn card-btn-code" data-action="code" data-id="' + loader.id + '">&lt;/&gt; Export</button>' +
      '</div>';

    card.addEventListener('dragstart', (e) => {
      card.classList.add('dragging');
      dom.dropDock.classList.add('drag-ready');
      e.dataTransfer.effectAllowed = 'copy';
      e.dataTransfer.setData('text/plain', loader.id);
      e.dataTransfer.setData('application/x-loading-id', loader.id);
    });

    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      dom.dropDock.classList.remove('drag-ready', 'drag-over');
    });

    return card;
  }

  function renderGalleryPage() {
    if (offscreenObserver) {
      offscreenObserver.disconnect();
    }
    dom.galleryGrid.innerHTML = '';

    const total = state.filtered.length;
    if (total === 0) {
      dom.resultsText.innerHTML = 'Showing <strong>0</strong> of <strong>' + formatNumber(CATALOG_LOADERS.length) + '</strong> loaders';
      dom.paginationBar.hidden = true;
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.innerHTML =
        '<h3>No matching loaders found</h3>' +
        '<p>Try searching for <strong>AI</strong>, <strong>cyber</strong>, <strong>cup</strong>, <strong>rag</strong>, <strong>terminal</strong>, or an ID like <strong>#0042</strong>.</p>' +
        '<button type="button" class="btn btn-primary" id="emptyResetBtn">Show All ' + formatNumber(CATALOG_LOADERS.length) + ' Loaders</button>';
      dom.galleryGrid.appendChild(empty);
      empty.querySelector('#emptyResetBtn').addEventListener('click', resetFilters);
      return;
    }

    const startIdx = (state.page - 1) * PAGE_SIZE;
    const endIdx = Math.min(total, startIdx + PAGE_SIZE + state.extraLoaded);
    const slice = state.filtered.slice(startIdx, endIdx);

    dom.resultsText.innerHTML =
      'Showing <strong>' + formatNumber(startIdx + 1) + '–' + formatNumber(endIdx) + '</strong> of <strong>' + formatNumber(total) + '</strong> loaders' +
      (total < CATALOG_LOADERS.length ? ' (filtered from ' + formatNumber(CATALOG_LOADERS.length) + ')' : '');

    const frag = document.createDocumentFragment();
    slice.forEach((loader) => {
      const card = createGalleryCard(loader);
      frag.appendChild(card);
      if (offscreenObserver) {
        offscreenObserver.observe(card);
      }
    });
    dom.galleryGrid.appendChild(frag);

    renderPagination(total, endIdx);
  }

  function renderPagination(total, endIdx) {
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    dom.paginationBar.hidden = total <= PAGE_SIZE;

    const remaining = total - endIdx;
    dom.loadMoreBtn.hidden = remaining <= 0;
    if (remaining > 0) {
      dom.loadMoreBtn.textContent = 'Load +' + Math.min(PAGE_SIZE, remaining) + ' More';
    }

    dom.paginationMeta.textContent = 'Page ' + state.page + ' of ' + totalPages + ' (' + PAGE_SIZE + ' per page)';

    const frag = document.createDocumentFragment();

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn';
    prevBtn.textContent = '← Prev';
    prevBtn.disabled = state.page <= 1;
    prevBtn.addEventListener('click', () => goToPage(state.page - 1));
    frag.appendChild(prevBtn);

    const pageNumbers = getVisiblePageNumbers(state.page, totalPages);
    pageNumbers.forEach((p) => {
      if (p === '...') {
        const span = document.createElement('span');
        span.className = 'page-ellipsis';
        span.textContent = '…';
        frag.appendChild(span);
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'page-btn' + (p === state.page ? ' active' : '');
        btn.textContent = String(p);
        btn.addEventListener('click', () => goToPage(p));
        frag.appendChild(btn);
      }
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn';
    nextBtn.textContent = 'Next →';
    nextBtn.disabled = state.page >= totalPages;
    nextBtn.addEventListener('click', () => goToPage(state.page + 1));
    frag.appendChild(nextBtn);

    dom.paginationControls.innerHTML = '';
    dom.paginationControls.appendChild(frag);
  }

  function getVisiblePageNumbers(current, total) {
    if (total <= 7) {
      const arr = [];
      for (let i = 1; i <= total; i++) arr.push(i);
      return arr;
    }
    const pages = [1];
    if (current > 3) pages.push('...');
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (current < total - 2) pages.push('...');
    pages.push(total);
    return pages;
  }

  function goToPage(pageNum) {
    const totalPages = Math.max(1, Math.ceil(state.filtered.length / PAGE_SIZE));
    state.page = Math.min(totalPages, Math.max(1, pageNum));
    state.extraLoaded = 0;
    renderGalleryPage();
    window.scrollTo({ top: 180, behavior: 'smooth' });
  }

  function resetFilters() {
    state.useCase = 'all';
    state.skin = 'all';
    state.category = 'all';
    state.query = '';
    state.page = 1;
    state.extraLoaded = 0;
    dom.searchInput.value = '';
    renderFilterBars();
    filterAndRender();
  }

  /* ==================== Drag & Drop Studio Canvas ==================== */
  function makeCanvasItem(loaderId) {
    const loader = findLoaderById(loaderId);
    if (!loader) return null;
    return {
      uid: 'ci-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6),
      loaderId: loader.id,
      caption: loader.caption,
      skin: loader.skin,
      scale: 1.0,
      speed: 1.0,
      accentHex: ''
    };
  }

  function loadInitialCanvas() {
    const savedFrame = safeStorageGet(STORAGE_KEYS.frame, 'ai-chat');
    state.canvasFrame = ['ai-chat', 'cloud-dash', 'checkout', 'splash'].includes(savedFrame) ? savedFrame : 'ai-chat';

    const raw = safeStorageGet(STORAGE_KEYS.canvas, '');
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          state.canvasItems = parsed.filter((x) => x && findLoaderById(x.loaderId));
        }
      } catch (_) {
        state.canvasItems = [];
      }
    }

    if (state.canvasItems.length === 0) {
      // Seed 2 polished default loaders (1 AI & Agentic + 1 Cyber/Glass)
      const seedA = makeCanvasItem('ld-0001');
      const seedB = CATALOG_LOADERS.find((x) => x.useCase === 'AI & Agentic' && x.skin === 'cyber');
      if (seedA) state.canvasItems.push(seedA);
      if (seedB) state.canvasItems.push(makeCanvasItem(seedB.id));
    }

    if (state.canvasItems.length > 0) {
      state.selectedCanvasUid = state.canvasItems[0].uid;
    }
  }

  function saveCanvasState() {
    safeStorageSet(STORAGE_KEYS.canvas, JSON.stringify(state.canvasItems));
    safeStorageSet(STORAGE_KEYS.frame, state.canvasFrame);
  }

  function addLoaderToCanvas(loaderId, silent) {
    const item = makeCanvasItem(loaderId);
    if (!item) return;
    state.canvasItems.push(item);
    state.selectedCanvasUid = item.uid;
    saveCanvasState();
    syncCanvasBadgesAndDock();
    if (state.view === 'canvas') {
      renderCanvasFrame();
      renderInspector();
    } else {
      // Update button state in gallery
      const btn = dom.galleryGrid.querySelector('.card-btn-add[data-id="' + loaderId + '"]');
      if (btn) {
        btn.classList.add('added');
        btn.textContent = '✓ Canvas';
      }
    }
    if (!silent) {
      const loader = findLoaderById(loaderId);
      showToast('Added #' + loader.num + ' ' + loader.name + ' to Canvas');
    }
  }

  function removeCanvasItem(uid) {
    const idx = state.canvasItems.findIndex((x) => x.uid === uid);
    if (idx === -1) return;
    state.canvasItems.splice(idx, 1);
    if (state.selectedCanvasUid === uid) {
      state.selectedCanvasUid = state.canvasItems[0] ? state.canvasItems[0].uid : null;
    }
    saveCanvasState();
    syncCanvasBadgesAndDock();
    if (state.view === 'canvas') {
      renderCanvasFrame();
      renderInspector();
    } else {
      renderGalleryPage();
    }
  }

  function moveCanvasItem(uid, delta) {
    const idx = state.canvasItems.findIndex((x) => x.uid === uid);
    if (idx === -1) return;
    const next = idx + delta;
    if (next < 0 || next >= state.canvasItems.length) return;
    const [moved] = state.canvasItems.splice(idx, 1);
    state.canvasItems.splice(next, 0, moved);
    saveCanvasState();
    syncCanvasBadgesAndDock();
    renderCanvasFrame();
    renderInspector();
  }

  function reorderCanvasItems(sourceUid, targetUid) {
    if (!sourceUid || !targetUid || sourceUid === targetUid) return;
    const fromIdx = state.canvasItems.findIndex((x) => x.uid === sourceUid);
    const toIdx = state.canvasItems.findIndex((x) => x.uid === targetUid);
    if (fromIdx === -1 || toIdx === -1) return;
    const [moved] = state.canvasItems.splice(fromIdx, 1);
    state.canvasItems.splice(toIdx, 0, moved);
    saveCanvasState();
    syncCanvasBadgesAndDock();
    renderCanvasFrame();
    renderInspector();
  }

  function syncCanvasBadgesAndDock() {
    const count = state.canvasItems.length;
    dom.canvasCountBadge.textContent = String(count);
    dom.dockCountNum.textContent = String(count);
    dom.dockExportBtn.disabled = count === 0;
    dom.canvasExportBtn.disabled = count === 0;

    dom.dropDockChips.innerHTML = '';
    if (count === 0) {
      dom.dropDockSubtitle.textContent = 'Drag any loader card here or click + Canvas';
      return;
    }

    dom.dropDockSubtitle.textContent = count + ' loader' + (count === 1 ? '' : 's') + ' ready to compose & export';
    const frag = document.createDocumentFragment();
    state.canvasItems.slice(0, 6).forEach((ci) => {
      const loader = findLoaderById(ci.loaderId);
      if (!loader) return;
      const chip = document.createElement('span');
      chip.className = 'dock-chip';
      chip.innerHTML =
        '<span>#' + loader.num + ' ' + escapeHtml(loader.archetypeName) + '</span>' +
        '<button type="button" class="dock-chip-rm" aria-label="Remove from canvas" data-uid="' + ci.uid + '">&times;</button>';
      frag.appendChild(chip);
    });
    if (count > 6) {
      const more = document.createElement('span');
      more.className = 'dock-chip';
      more.textContent = '+' + (count - 6) + ' more';
      frag.appendChild(more);
    }
    dom.dropDockChips.appendChild(frag);
  }

  function renderCanvasPalette() {
    const q = state.paletteQuery.trim().toLowerCase().replace(/^#/, '');
    const matches = CATALOG_LOADERS.filter((item) => !q || item.searchBlob.indexOf(q) !== -1).slice(0, 36);

    const frag = document.createDocumentFragment();
    matches.forEach((loader) => {
      const row = document.createElement('div');
      row.className = 'palette-item';
      row.setAttribute('draggable', 'true');
      row.innerHTML =
        '<div class="palette-item-info">' +
          '<div class="palette-item-name">#' + loader.num + ' ' + escapeHtml(loader.name) + '</div>' +
          '<div class="palette-item-meta">' + escapeHtml(loader.useCase) + ' &bull; ' + escapeHtml(SKIN_BY_ID[loader.skin].shortLabel) + '</div>' +
        '</div>' +
        '<button type="button" class="btn-mini" data-palette-add="' + loader.id + '">+</button>';

      row.addEventListener('dragstart', (e) => {
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('application/x-loading-id', loader.id);
        e.dataTransfer.setData('text/plain', loader.id);
      });
      frag.appendChild(row);
    });

    dom.paletteList.innerHTML = '';
    dom.paletteList.appendChild(frag);
  }

  function getFrameChromeHtml(frameId) {
    if (frameId === 'ai-chat') {
      return {
        title: 'agent-workspace.ai — Autonomous Thinking Stream',
        before:
          '<div class="mock-bubble mock-bubble-user">Refactor the auth middleware, run unit tests, and prepare a clean PR diff.</div>' +
          '<div class="mock-bubble"><strong>Antigravity Agent</strong> &bull; Live execution trace (drag loaders below to compose):</div>',
        after: ''
      };
    }
    if (frameId === 'cloud-dash') {
      return {
        title: 'cloud.console.dev — Edge Telemetry Dashboard',
        before:
          '<div class="mock-kpi-row">' +
            '<div class="mock-kpi"><span>Active Clusters</span><strong>24 Regions</strong></div>' +
            '<div class="mock-kpi"><span>P99 Latency</span><strong>18.4 ms</strong></div>' +
            '<div class="mock-kpi"><span>Deploy Pipeline</span><strong>Syncing...</strong></div>' +
          '</div>',
        after: ''
      };
    }
    if (frameId === 'checkout') {
      return {
        title: 'pay.studio.app — Instant 3DS2 Checkout Modal',
        before:
          '<div class="mock-checkout-card">' +
            '<div class="mock-order-row"><span>Pro Team Workspace (Annual)</span><strong>$288.00</strong></div>' +
            '<div class="mock-order-row"><span>Payment Verification</span><strong>Processing</strong></div>' +
          '</div>',
        after: ''
      };
    }
    return {
      title: 'app.launch — Full-Screen Glass Splash Stage',
      before: '',
      after: ''
    };
  }

  function renderCanvasFrame() {
    dom.canvasAppFrame.dataset.frame = state.canvasFrame;
    dom.frameSwitcher.querySelectorAll('.frame-btn').forEach((btn) => {
      const active = btn.dataset.frame === state.canvasFrame;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const chrome = getFrameChromeHtml(state.canvasFrame);
    dom.canvasAppFrame.innerHTML =
      '<div class="frame-chrome">' +
        '<div class="frame-dots"><span></span><span></span><span></span></div>' +
        '<div class="frame-title-bar">' + chrome.title + '</div>' +
        '<span class="card-badge">' + state.canvasItems.length + ' item' + (state.canvasItems.length === 1 ? '' : 's') + '</span>' +
      '</div>' +
      '<div class="frame-content">' +
        chrome.before +
        '<div class="canvas-drop-zone" id="canvasDropZone"></div>' +
        chrome.after +
      '</div>';

    const dropZone = dom.canvasAppFrame.querySelector('#canvasDropZone');
    bindDropZoneEvents(dropZone);

    if (state.canvasItems.length === 0) {
      dropZone.innerHTML =
        '<div class="canvas-empty-drop">' +
          '<strong>Drop loaders here to compose your live UI</strong>' +
          '<span>Drag from the Quick Palette on the left, or browse the 1,040 Gallery and click + Canvas.</span>' +
        '</div>';
      return;
    }

    const frag = document.createDocumentFragment();
    state.canvasItems.forEach((ci) => {
      const loader = findLoaderById(ci.loaderId);
      if (!loader) return;
      const skinObj = SKIN_BY_ID[ci.skin] || SKIN_BY_ID[loader.skin];

      const itemEl = document.createElement('div');
      itemEl.className = 'canvas-item' + (state.selectedCanvasUid === ci.uid ? ' selected' : '');
      itemEl.dataset.uid = ci.uid;
      itemEl.setAttribute('draggable', 'true');

      const inlineVars = [
        '--loader-scale:' + ci.scale.toFixed(1),
        '--speed:' + ci.speed.toFixed(1)
      ];
      if (ci.accentHex) {
        inlineVars.push('--accent:' + ci.accentHex);
        inlineVars.push('--accent-soft:' + hexToSoftRgba(ci.accentHex));
      }

      itemEl.innerHTML =
        '<div class="canvas-item-bar">' +
          '<span class="canvas-item-tag" title="Drag to reorder">⋮⋮ #' + loader.num + '</span>' +
          '<button type="button" class="canvas-item-rm" data-remove-uid="' + ci.uid + '" aria-label="Remove loader">&times;</button>' +
        '</div>' +
        '<div class="loader-skin-stage ' + skinObj.className + '" style="' + inlineVars.join(';') + '">' +
          '<div class="skin-loader-wrap">' + loader.html + '</div>' +
          '<div class="skin-caption">' + escapeHtml(ci.caption) + '</div>' +
        '</div>';

      itemEl.addEventListener('click', (e) => {
        if (e.target.closest('[data-remove-uid]')) {
          removeCanvasItem(ci.uid);
          return;
        }
        state.selectedCanvasUid = ci.uid;
        renderCanvasFrame();
        renderInspector();
      });

      itemEl.addEventListener('dragstart', (e) => {
        state.draggedCanvasUid = ci.uid;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('application/x-canvas-uid', ci.uid);
      });

      itemEl.addEventListener('dragend', () => {
        state.draggedCanvasUid = null;
        itemEl.classList.remove('drag-over-item');
      });

      itemEl.addEventListener('dragover', (e) => {
        if (state.draggedCanvasUid && state.draggedCanvasUid !== ci.uid) {
          e.preventDefault();
          itemEl.classList.add('drag-over-item');
        }
      });

      itemEl.addEventListener('dragleave', () => {
        itemEl.classList.remove('drag-over-item');
      });

      itemEl.addEventListener('drop', (e) => {
        const srcUid = e.dataTransfer.getData('application/x-canvas-uid') || state.draggedCanvasUid;
        if (srcUid && srcUid !== ci.uid) {
          e.preventDefault();
          e.stopPropagation();
          itemEl.classList.remove('drag-over-item');
          reorderCanvasItems(srcUid, ci.uid);
        }
      });

      frag.appendChild(itemEl);
    });

    dropZone.appendChild(frag);
  }

  function bindDropZoneEvents(dropZone) {
    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });
    dropZone.addEventListener('dragleave', (e) => {
      if (!dropZone.contains(e.relatedTarget)) {
        dropZone.classList.remove('drag-over');
      }
    });
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
      const loaderId = e.dataTransfer.getData('application/x-loading-id') || e.dataTransfer.getData('text/plain');
      if (loaderId && findLoaderById(loaderId)) {
        addLoaderToCanvas(loaderId, false);
      }
    });
  }

  function getSelectedCanvasItem() {
    return state.canvasItems.find((x) => x.uid === state.selectedCanvasUid) || null;
  }

  function populateSkinSelect() {
    dom.inspSkin.innerHTML = '';
    LOADER_SKINS.forEach((sk) => {
      const opt = document.createElement('option');
      opt.value = sk.id;
      opt.textContent = sk.label;
      dom.inspSkin.appendChild(opt);
    });
  }

  function renderInspector() {
    const ci = getSelectedCanvasItem();
    if (!ci) {
      dom.inspectorEmpty.hidden = false;
      dom.inspectorForm.hidden = true;
      dom.inspectorItemBadge.textContent = 'Select an item';
      return;
    }

    const loader = findLoaderById(ci.loaderId);
    dom.inspectorEmpty.hidden = true;
    dom.inspectorForm.hidden = false;
    dom.inspectorItemBadge.textContent = '#' + loader.num + ' ' + loader.archetypeName;

    dom.inspCaption.value = ci.caption;
    dom.inspSkin.value = ci.skin;
    dom.inspScale.value = String(ci.scale);
    dom.inspScaleVal.textContent = ci.scale.toFixed(1) + 'x';
    dom.inspSpeed.value = String(ci.speed);
    dom.inspSpeedVal.textContent = ci.speed.toFixed(1) + 'x';

    const activeAccentHex = ci.accentHex || (ACCENTS[state.accent] ? ACCENTS[state.accent].primary : '#6366f1');
    dom.inspAccentPicker.value = activeAccentHex;
    dom.inspAccentHex.value = activeAccentHex;
  }

  /* ==================== Full-Screen Preview ==================== */
  function applyStageSkinClass(el, skinClass) {
    SKIN_CLASSES.forEach((c) => el.classList.remove(c));
    el.classList.add(skinClass);
  }

  function openFullscreen(id) {
    const loader = findLoaderById(id);
    if (!loader) return;
    state.activeFullscreenId = loader.id;
    dom.fsId.textContent = '#' + loader.num;
    dom.fsName.textContent = loader.name;
    dom.fsSkin.textContent = loader.skinLabel;
    dom.fsUseCase.textContent = loader.useCaseIcon + ' ' + loader.useCase;
    dom.fsCaption.textContent = loader.caption;
    dom.fsStatusTitle.textContent = loader.caption;
    dom.fsDesc.textContent = loader.description;
    applyStageSkinClass(dom.fsStageWrap, loader.skinClass);
    dom.fsStage.innerHTML = loader.html;
    dom.fsOverlay.classList.add('open');
    dom.body.style.overflow = 'hidden';
  }

  function closeFullscreen() {
    state.activeFullscreenId = null;
    dom.fsOverlay.classList.remove('open');
    if (!state.modalMode) {
      dom.body.style.overflow = '';
    }
  }

  function stepFullscreen(delta) {
    if (!state.activeFullscreenId) return;
    const pool = state.filtered.length > 0 ? state.filtered : CATALOG_LOADERS;
    const idx = pool.findIndex((item) => item.id === state.activeFullscreenId);
    const safeIdx = idx === -1 ? 0 : idx;
    const nextIdx = (safeIdx + delta + pool.length) % pool.length;
    openFullscreen(pool[nextIdx].id);
  }

  /* ==================== Multi-Format & Agentic Code Generators ==================== */
  function buildRootVarsCss(accentHex, speedVal) {
    const palette = ACCENTS[state.accent] || ACCENTS.indigo;
    const primary = accentHex || palette.primary;
    const soft = accentHex ? hexToSoftRgba(accentHex) : palette.soft;
    const isLight = state.theme === 'light';
    return [
      ':root {',
      '  --accent: ' + primary + ';',
      '  --accent-2: ' + palette.secondary + ';',
      '  --accent-soft: ' + soft + ';',
      '  --loader-track: ' + (isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.14)') + ';',
      '  --loader-surface: ' + (isLight ? '#ffffff' : '#131726') + ';',
      '  --loader-ink: ' + (isLight ? '#0f172a' : '#f1f5f9') + ';',
      '  --speed: ' + Number(speedVal || state.speed).toFixed(1) + ';',
      '}'
    ].join('\n');
  }

  function buildSingleLoaderCss(loader, opts) {
    const o = opts || {};
    const skinId = o.skin || loader.skin;
    const rawArchCss = (typeof LOADER_CSS_MAP !== 'undefined' && LOADER_CSS_MAP[loader.archetype]) || '';
    const skinCss = SKIN_CSS_MAP[skinId] || '';
    return [
      buildRootVarsCss(o.accentHex, o.speed),
      '',
      '.' + loader.archetype + ', .' + loader.archetype + ' *, .' + loader.archetype + ' *::before, .' + loader.archetype + ' *::after { box-sizing: border-box; }',
      '.' + loader.archetype + ' { position: relative; }',
      '',
      SKIN_STAGE_BASE_CSS,
      '',
      skinCss,
      '',
      rawArchCss
    ].join('\n');
  }

  function buildSingleLoaderHtml(loader, opts) {
    const o = opts || {};
    const skinObj = SKIN_BY_ID[o.skin || loader.skin] || SKIN_BY_ID[loader.skin];
    const caption = o.caption || loader.caption;
    return [
      '<!-- ' + loader.name + ' (#' + loader.num + ' | ' + loader.useCase + ') -->',
      '<div class="loader-skin-stage ' + skinObj.className + '">',
      '  <div class="skin-loader-wrap">',
      '    ' + loader.html,
      '  </div>',
      '  <div class="skin-caption">' + escapeHtml(caption) + '</div>',
      '</div>'
    ].join('\n');
  }

  function buildSingleReactJsx(loader) {
    const compName = toPascalCase(loader.name) + 'Loader';
    const css = buildSingleLoaderCss(loader);
    const jsxHtml = loader.html.replace(/class=/g, 'className=');
    return [
      "import React from 'react';",
      '',
      'const LOADER_STYLES = `' + css.replace(/`/g, '\\`') + '`;',
      '',
      'export function ' + compName + '({',
      "  label = '" + loader.caption.replace(/'/g, "\\'") + "',",
      '  speed = ' + state.speed.toFixed(1) + ',',
      "  accent = '" + (ACCENTS[state.accent] || ACCENTS.indigo).primary + "',",
      '  scale = 1',
      '}) {',
      '  return (',
      '    <>',
      '      <style>{LOADER_STYLES}</style>',
      '      <div',
      '        className="loader-skin-stage ' + loader.skinClass + '"',
      "        style={{ '--speed': speed, '--accent': accent, '--loader-scale': scale }}",
      '      >',
      '        <div className="skin-loader-wrap">',
      '          ' + jsxHtml,
      '        </div>',
      '        <div className="skin-caption">{label}</div>',
      '      </div>',
      '    </>',
      '  );',
      '}'
    ].join('\n');
  }

  function buildSingleWebComponent(loader) {
    const tagName = 'eabhi-loader-' + loader.num;
    const className = 'EabhiLoader' + loader.num;
    const css = buildSingleLoaderCss(loader).replace(':root', ':host');
    return [
      '<!-- Usage: <' + tagName + ' label="' + escapeHtml(loader.caption) + '" speed="' + state.speed.toFixed(1) + '" scale="1"></' + tagName + '> -->',
      '<script>',
      'class ' + className + ' extends HTMLElement {',
      "  static get observedAttributes() { return ['label', 'speed', 'accent', 'scale']; }",
      '  constructor() {',
      '    super();',
      '    this.attachShadow({ mode: "open" });',
      '  }',
      '  connectedCallback() { this.render(); }',
      '  attributeChangedCallback() { this.render(); }',
      '  render() {',
      "    const label = this.getAttribute('label') || '" + loader.caption.replace(/'/g, "\\'") + "';",
      "    const speed = this.getAttribute('speed') || '" + state.speed.toFixed(1) + "';",
      "    const scale = this.getAttribute('scale') || '1';",
      "    const accent = this.getAttribute('accent') || '" + (ACCENTS[state.accent] || ACCENTS.indigo).primary + "';",
      '    this.shadowRoot.innerHTML = `',
      '      <style>',
      css.replace(/`/g, '\\`'),
      '      </style>',
      '      <div class="loader-skin-stage ' + loader.skinClass + '" style="--speed:${speed};--accent:${accent};--loader-scale:${scale}">',
      '        <div class="skin-loader-wrap">' + loader.html.replace(/`/g, '\\`') + '</div>',
      '        <div class="skin-caption">${label}</div>',
      '      </div>`;',
      '  }',
      '}',
      "if (!customElements.get('" + tagName + "')) {",
      "  customElements.define('" + tagName + "', " + className + ');',
      '}',
      '</script>'
    ].join('\n');
  }

  function buildSingleAgenticPrompt(loader) {
    return (
      'Drop loader #' + loader.num + ' ("' + loader.name + '" — ' + loader.useCase + ') ' +
      'from ' + PAGES_BASE + '/catalog.json into my app.\n' +
      'Archetype: ' + loader.archetype + ' (' + loader.category + ') | Design Skin: ' + loader.skin + ' | Caption: "' + loader.caption + '".\n' +
      'Load ' + PAGES_BASE + '/loaders.css and ' + PAGES_BASE + '/skins.css (or inline the CSS from catalog.json), ' +
      'and render with speed=' + state.speed.toFixed(1) + 'x and accent=' + (ACCENTS[state.accent] || ACCENTS.indigo).primary + '.'
    );
  }

  function buildSingleAgenticJson(loader) {
    return JSON.stringify({
      id: loader.id,
      num: loader.num,
      name: loader.name,
      archetype: loader.archetype,
      category: loader.category,
      skin: loader.skin,
      skinClass: loader.skinClass,
      useCase: loader.useCase,
      caption: loader.caption,
      tags: loader.tags,
      registry: {
        llmsTxt: PAGES_BASE + '/llms.txt',
        catalogJson: PAGES_BASE + '/catalog.json',
        loadersCss: PAGES_BASE + '/loaders.css',
        skinsCss: PAGES_BASE + '/skins.css'
      },
      html: buildSingleLoaderHtml(loader)
    }, null, 2);
  }

  /* Canvas Composed Bundle Exports */
  function buildCanvasCss() {
    const usedArch = Object.create(null);
    const usedSkins = Object.create(null);
    const chunks = [
      buildRootVarsCss('', state.speed),
      '',
      '.eabhi-canvas-bundle {',
      '  display: grid;',
      '  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));',
      '  gap: 16px;',
      '  padding: 18px;',
      '  border-radius: 18px;',
      '  background: #0c1220;',
      '}',
      '',
      SKIN_STAGE_BASE_CSS
    ];

    state.canvasItems.forEach((ci) => {
      const loader = findLoaderById(ci.loaderId);
      if (!loader) return;
      if (!usedSkins[ci.skin] && SKIN_CSS_MAP[ci.skin]) {
        usedSkins[ci.skin] = true;
        chunks.push('\n' + SKIN_CSS_MAP[ci.skin]);
      }
      if (!usedArch[loader.archetype] && LOADER_CSS_MAP[loader.archetype]) {
        usedArch[loader.archetype] = true;
        chunks.push(
          '\n.' + loader.archetype + ', .' + loader.archetype + ' *, .' + loader.archetype + ' *::before, .' + loader.archetype + ' *::after { box-sizing: border-box; }\n' +
          '.' + loader.archetype + ' { position: relative; }\n' +
          LOADER_CSS_MAP[loader.archetype]
        );
      }
    });

    return chunks.join('\n');
  }

  function buildCanvasItemsHtml() {
    return state.canvasItems.map((ci) => {
      const loader = findLoaderById(ci.loaderId);
      if (!loader) return '';
      const skinObj = SKIN_BY_ID[ci.skin] || SKIN_BY_ID[loader.skin];
      const vars = [
        '--loader-scale:' + ci.scale.toFixed(1),
        '--speed:' + ci.speed.toFixed(1)
      ];
      if (ci.accentHex) {
        vars.push('--accent:' + ci.accentHex);
        vars.push('--accent-soft:' + hexToSoftRgba(ci.accentHex));
      }
      return (
        '  <!-- #' + loader.num + ' ' + loader.name + ' -->\n' +
        '  <div class="loader-skin-stage ' + skinObj.className + '" style="' + vars.join(';') + '">\n' +
        '    <div class="skin-loader-wrap">' + loader.html + '</div>\n' +
        '    <div class="skin-caption">' + escapeHtml(ci.caption) + '</div>\n' +
        '  </div>'
      );
    }).join('\n');
  }

  function buildCanvasReactJsx() {
    const css = buildCanvasCss();
    const itemsJsx = state.canvasItems.map((ci) => {
      const loader = findLoaderById(ci.loaderId);
      if (!loader) return '';
      const skinObj = SKIN_BY_ID[ci.skin] || SKIN_BY_ID[loader.skin];
      const styleEntries = ["'--loader-scale': " + ci.scale.toFixed(1), "'--speed': " + ci.speed.toFixed(1)];
      if (ci.accentHex) {
        styleEntries.push("'--accent': '" + ci.accentHex + "'");
        styleEntries.push("'--accent-soft': '" + hexToSoftRgba(ci.accentHex) + "'");
      }
      return (
        '        <div className="loader-skin-stage ' + skinObj.className + '" style={{ ' + styleEntries.join(', ') + ' }}>\n' +
        '          <div className="skin-loader-wrap">' + loader.html.replace(/class=/g, 'className=') + '</div>\n' +
        '          <div className="skin-caption">' + escapeHtml(ci.caption) + '</div>\n' +
        '        </div>'
      );
    }).join('\n');

    return [
      "import React from 'react';",
      '',
      'const CANVAS_STYLES = `' + css.replace(/`/g, '\\`') + '`;',
      '',
      'export function LoadingStudioCanvas() {',
      '  return (',
      '    <>',
      '      <style>{CANVAS_STYLES}</style>',
      '      <section className="eabhi-canvas-bundle" data-frame="' + state.canvasFrame + '">',
      itemsJsx,
      '      </section>',
      '    </>',
      '  );',
      '}'
    ].join('\n');
  }

  function buildCanvasWebComponent() {
    const css = buildCanvasCss().replace(':root', ':host');
    const inner = buildCanvasItemsHtml().replace(/`/g, '\\`');
    return [
      '<!-- Usage: <eabhi-loader-stage></eabhi-loader-stage> -->',
      '<script>',
      'class EabhiLoaderStage extends HTMLElement {',
      '  constructor() {',
      '    super();',
      '    this.attachShadow({ mode: "open" });',
      '  }',
      '  connectedCallback() {',
      '    this.shadowRoot.innerHTML = `',
      '      <style>',
      css.replace(/`/g, '\\`'),
      '      </style>',
      '      <section class="eabhi-canvas-bundle" data-frame="' + state.canvasFrame + '">',
      inner,
      '      </section>`;',
      '  }',
      '}',
      "if (!customElements.get('eabhi-loader-stage')) {",
      "  customElements.define('eabhi-loader-stage', EabhiLoaderStage);",
      '}',
      '</script>'
    ].join('\n');
  }

  function buildCanvasAgenticPrompt() {
    const ids = state.canvasItems.map((ci) => '#' + findLoaderById(ci.loaderId).num + ' (' + ci.skin + ')').join(', ');
    return (
      'Compose a multi-loader stage in my app using these ' + state.canvasItems.length + ' components from ' +
      PAGES_BASE + '/catalog.json: ' + ids + '.\n' +
      'Target frame: "' + state.canvasFrame + '". Reference ' + PAGES_BASE + '/llms.txt for stylesheet links and exact markup.'
    );
  }

  function buildCanvasAgenticJson() {
    return JSON.stringify({
      type: 'loading-studio-canvas-bundle',
      frame: state.canvasFrame,
      count: state.canvasItems.length,
      registry: {
        llmsTxt: PAGES_BASE + '/llms.txt',
        catalogJson: PAGES_BASE + '/catalog.json',
        loadersCss: PAGES_BASE + '/loaders.css',
        skinsCss: PAGES_BASE + '/skins.css'
      },
      items: state.canvasItems.map((ci, i) => {
        const loader = findLoaderById(ci.loaderId);
        return {
          order: i + 1,
          id: loader.id,
          name: loader.name,
          archetype: loader.archetype,
          skin: ci.skin,
          useCase: loader.useCase,
          caption: ci.caption,
          scale: ci.scale,
          speed: ci.speed,
          accentHex: ci.accentHex || (ACCENTS[state.accent] || ACCENTS.indigo).primary
        };
      })
    }, null, 2);
  }

  /* ==================== Export Modal Controller ==================== */
  function getActiveExportPayload() {
    if (state.modalMode === 'canvas') {
      if (state.activeTab === 'htmlcss') {
        return {
          label: 'Zero-dependency composed Canvas HTML + <style> bundle (' + state.canvasItems.length + ' loaders)',
          code: '<section class="eabhi-canvas-bundle" data-frame="' + state.canvasFrame + '">\n' + buildCanvasItemsHtml() + '\n</section>\n\n<style>\n' + buildCanvasCss() + '\n</style>',
          prompt: ''
        };
      }
      if (state.activeTab === 'react') {
        return {
          label: 'React JSX Component for Composed Canvas (' + state.canvasItems.length + ' loaders)',
          code: buildCanvasReactJsx(),
          prompt: ''
        };
      }
      if (state.activeTab === 'webcomponent') {
        return {
          label: 'Shadow DOM Custom Element (<eabhi-loader-stage>)',
          code: buildCanvasWebComponent(),
          prompt: ''
        };
      }
      return {
        label: 'Machine-Readable Canvas JSON Spec',
        code: buildCanvasAgenticJson(),
        prompt: buildCanvasAgenticPrompt()
      };
    }

    const loader = findLoaderById(state.activeModalId);
    if (!loader) return { label: '', code: '', prompt: '' };

    if (state.activeTab === 'htmlcss') {
      return {
        label: 'Zero-dependency drop-in HTML + <style> snippet',
        code: buildSingleLoaderHtml(loader) + '\n\n<style>\n' + buildSingleLoaderCss(loader) + '\n</style>',
        prompt: ''
      };
    }
    if (state.activeTab === 'react') {
      return {
        label: 'Clean React / JSX functional component with props',
        code: buildSingleReactJsx(loader),
        prompt: ''
      };
    }
    if (state.activeTab === 'webcomponent') {
      return {
        label: 'Self-contained Shadow DOM Web Component (<eabhi-loader-' + loader.num + '>)',
        code: buildSingleWebComponent(loader),
        prompt: ''
      };
    }
    return {
      label: 'Machine-Readable Component JSON Spec (catalog.json format)',
      code: buildSingleAgenticJson(loader),
      prompt: buildSingleAgenticPrompt(loader)
    };
  }

  function updateExportModalContent() {
    const payload = getActiveExportPayload();
    dom.codeLabel.textContent = payload.label;
    dom.codeOutput.textContent = payload.code;

    const showPrompt = state.activeTab === 'agentic' && Boolean(payload.prompt);
    dom.agenticPromptBanner.hidden = !showPrompt;
    if (showPrompt) {
      dom.agentPromptOutput.textContent = payload.prompt;
    }
  }

  function openCodeModal(id) {
    const loader = findLoaderById(id);
    if (!loader) return;
    state.modalMode = 'single';
    state.activeModalId = loader.id;
    dom.modalId.textContent = '#' + loader.num;
    dom.modalTitle.textContent = loader.name;
    dom.modalSubtitle.textContent = loader.skinLabel + ' • ' + loader.useCase + ' • ' + loader.category;

    applyStageSkinClass(dom.modalMiniStage, loader.skinClass);
    dom.modalMiniStage.innerHTML =
      '<div class="skin-loader-wrap">' + loader.html + '</div>' +
      '<div class="skin-caption">' + escapeHtml(loader.caption) + '</div>';

    updateExportModalContent();
    dom.modalBackdrop.classList.add('open');
    dom.body.style.overflow = 'hidden';
  }

  function openCanvasExportModal() {
    if (state.canvasItems.length === 0) {
      showToast('Add at least one loader to the Canvas first.');
      return;
    }
    state.modalMode = 'canvas';
    state.activeModalId = null;
    dom.modalId.textContent = 'CANVAS';
    dom.modalTitle.textContent = 'Composed Canvas Bundle (' + state.canvasItems.length + ' Loaders)';
    dom.modalSubtitle.textContent = 'Frame: ' + state.canvasFrame + ' • Ready for HTML, React, Web Component, or AI Agent';

    const first = findLoaderById(state.canvasItems[0].loaderId);
    if (first) {
      const skinObj = SKIN_BY_ID[state.canvasItems[0].skin] || SKIN_BY_ID[first.skin];
      applyStageSkinClass(dom.modalMiniStage, skinObj.className);
      dom.modalMiniStage.innerHTML =
        '<div class="skin-loader-wrap">' + first.html + '</div>' +
        '<div class="skin-caption">' + state.canvasItems.length + ' items</div>';
    }

    updateExportModalContent();
    dom.modalBackdrop.classList.add('open');
    dom.body.style.overflow = 'hidden';
  }

  function closeCodeModal() {
    state.modalMode = null;
    state.activeModalId = null;
    dom.modalBackdrop.classList.remove('open');
    if (!state.activeFullscreenId) {
      dom.body.style.overflow = '';
    }
  }

  /* ==================== Agentic API & llms.txt View ==================== */
  function resolveAgenticLookup(raw) {
    const q = String(raw || '').trim().toLowerCase().replace(/^#/, '');
    if (!q) return CATALOG_LOADERS[0];
    if (CATALOG_BY_ID[q]) return CATALOG_BY_ID[q];
    if (/^\d{1,4}$/.test(q)) {
      const padded = 'ld-' + '0000'.slice(q.length) + q;
      if (CATALOG_BY_ID[padded]) return CATALOG_BY_ID[padded];
    }
    return CATALOG_LOADERS.find((item) => item.searchBlob.indexOf(q) !== -1) || CATALOG_LOADERS[0];
  }

  function renderAgenticLookup() {
    const loader = resolveAgenticLookup(dom.agenticLookupInput.value || state.agenticLookupId);
    if (!loader) return;
    state.agenticLookupId = loader.id;

    dom.agenticLiveStage.innerHTML =
      '<div class="loader-skin-stage ' + loader.skinClass + '">' +
        '<div class="skin-loader-wrap">' + loader.html + '</div>' +
        '<div class="skin-caption">' + escapeHtml(loader.caption) + '</div>' +
      '</div>';

    dom.agenticPromptOutput.textContent =
      buildSingleAgenticPrompt(loader) + '\n\n' + buildSingleAgenticJson(loader);
  }

  /* ==================== Event Bindings ==================== */
  function bindEvents() {
    // Topbar controls
    dom.searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      state.page = 1;
      state.extraLoaded = 0;
      if (state.view !== 'gallery') setStudioView('gallery');
      filterAndRender();
    });

    dom.searchClear.addEventListener('click', () => {
      state.query = '';
      dom.searchInput.value = '';
      dom.searchInput.focus();
      state.page = 1;
      state.extraLoaded = 0;
      filterAndRender();
    });

    dom.swatchBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.swatch');
      if (!btn) return;
      applyAccent(btn.dataset.accent);
    });

    dom.speedSlider.addEventListener('input', (e) => applySpeed(e.target.value));

    dom.motionToggle.addEventListener('click', () => {
      applyMotionPaused(!state.paused, true);
      showToast(state.paused ? 'Animations paused' : 'Animations resumed');
    });

    dom.themeToggle.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Hero & Studio view tabs
    dom.randomFullscreenBtn.addEventListener('click', () => {
      const pool = state.filtered.length > 0 ? state.filtered : CATALOG_LOADERS;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      openFullscreen(pick.id);
    });

    dom.openCanvasHeroBtn.addEventListener('click', () => setStudioView('canvas'));

    document.querySelectorAll('.studio-tab').forEach((tab) => {
      tab.addEventListener('click', () => setStudioView(tab.dataset.view));
    });

    dom.resetFiltersBtn.addEventListener('click', resetFilters);

    dom.loadMoreBtn.addEventListener('click', () => {
      state.extraLoaded += PAGE_SIZE;
      renderGalleryPage();
    });

    // Gallery card actions
    dom.galleryGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      if (action === 'fullscreen') {
        openFullscreen(id);
      } else if (action === 'code') {
        openCodeModal(id);
      } else if (action === 'add-canvas') {
        addLoaderToCanvas(id, false);
      }
    });

    // Floating Bottom Drop Zone Dock
    dom.dropDock.addEventListener('dragover', (e) => {
      e.preventDefault();
      dom.dropDock.classList.add('drag-over');
    });
    dom.dropDock.addEventListener('dragleave', (e) => {
      if (!dom.dropDock.contains(e.relatedTarget)) {
        dom.dropDock.classList.remove('drag-over');
      }
    });
    dom.dropDock.addEventListener('drop', (e) => {
      e.preventDefault();
      dom.dropDock.classList.remove('drag-over', 'drag-ready');
      const loaderId = e.dataTransfer.getData('application/x-loading-id') || e.dataTransfer.getData('text/plain');
      if (loaderId && findLoaderById(loaderId)) {
        addLoaderToCanvas(loaderId, false);
      }
    });

    dom.dropDockChips.addEventListener('click', (e) => {
      const rmBtn = e.target.closest('.dock-chip-rm');
      if (rmBtn) removeCanvasItem(rmBtn.dataset.uid);
    });

    dom.dockOpenCanvasBtn.addEventListener('click', () => setStudioView('canvas'));
    dom.dockExportBtn.addEventListener('click', openCanvasExportModal);

    // Canvas Studio controls
    dom.frameSwitcher.addEventListener('click', (e) => {
      const btn = e.target.closest('.frame-btn');
      if (!btn) return;
      state.canvasFrame = btn.dataset.frame;
      saveCanvasState();
      renderCanvasFrame();
    });

    dom.canvasClearBtn.addEventListener('click', () => {
      state.canvasItems = [];
      state.selectedCanvasUid = null;
      saveCanvasState();
      syncCanvasBadgesAndDock();
      renderCanvasFrame();
      renderInspector();
      showToast('Canvas cleared');
    });

    dom.canvasExportBtn.addEventListener('click', openCanvasExportModal);

    dom.paletteSearchInput.addEventListener('input', (e) => {
      state.paletteQuery = e.target.value;
      renderCanvasPalette();
    });

    dom.paletteList.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-palette-add]');
      if (addBtn) {
        addLoaderToCanvas(addBtn.dataset.paletteAdd, false);
      }
    });

    // Live Property Inspector bindings
    dom.inspCaption.addEventListener('input', (e) => {
      const ci = getSelectedCanvasItem();
      if (!ci) return;
      ci.caption = e.target.value;
      saveCanvasState();
      renderCanvasFrame();
    });

    dom.inspSkin.addEventListener('change', (e) => {
      const ci = getSelectedCanvasItem();
      if (!ci) return;
      ci.skin = e.target.value;
      saveCanvasState();
      renderCanvasFrame();
    });

    dom.inspScale.addEventListener('input', (e) => {
      const ci = getSelectedCanvasItem();
      if (!ci) return;
      ci.scale = parseFloat(e.target.value) || 1;
      dom.inspScaleVal.textContent = ci.scale.toFixed(1) + 'x';
      saveCanvasState();
      renderCanvasFrame();
    });

    dom.inspSpeed.addEventListener('input', (e) => {
      const ci = getSelectedCanvasItem();
      if (!ci) return;
      ci.speed = parseFloat(e.target.value) || 1;
      dom.inspSpeedVal.textContent = ci.speed.toFixed(1) + 'x';
      saveCanvasState();
      renderCanvasFrame();
    });

    dom.inspAccentPicker.addEventListener('input', (e) => {
      const ci = getSelectedCanvasItem();
      if (!ci) return;
      ci.accentHex = e.target.value;
      dom.inspAccentHex.value = e.target.value;
      saveCanvasState();
      renderCanvasFrame();
    });

    dom.inspAccentHex.addEventListener('change', (e) => {
      const ci = getSelectedCanvasItem();
      if (!ci) return;
      const val = e.target.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(val)) {
        ci.accentHex = val;
        dom.inspAccentPicker.value = val;
        saveCanvasState();
        renderCanvasFrame();
      }
    });

    dom.inspAccentReset.addEventListener('click', () => {
      const ci = getSelectedCanvasItem();
      if (!ci) return;
      ci.accentHex = '';
      saveCanvasState();
      renderCanvasFrame();
      renderInspector();
    });

    dom.inspMoveUpBtn.addEventListener('click', () => moveCanvasItem(state.selectedCanvasUid, -1));
    dom.inspMoveDownBtn.addEventListener('click', () => moveCanvasItem(state.selectedCanvasUid, 1));
    dom.inspDuplicateBtn.addEventListener('click', () => {
      const ci = getSelectedCanvasItem();
      if (!ci) return;
      const copy = Object.assign({}, ci, {
        uid: 'ci-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 6)
      });
      state.canvasItems.push(copy);
      state.selectedCanvasUid = copy.uid;
      saveCanvasState();
      syncCanvasBadgesAndDock();
      renderCanvasFrame();
      renderInspector();
      showToast('Duplicated loader in Canvas');
    });
    dom.inspRemoveBtn.addEventListener('click', () => removeCanvasItem(state.selectedCanvasUid));

    // Agentic API view events
    dom.viewAgentic.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-url]');
      if (!btn) return;
      copyToClipboard(btn.dataset.copyUrl, 'Copied to clipboard');
    });

    dom.agenticLookupInput.addEventListener('input', renderAgenticLookup);

    dom.agenticRandomBtn.addEventListener('click', () => {
      const aiPool = CATALOG_LOADERS.filter((x) => x.useCase === 'AI & Agentic');
      const pick = aiPool[Math.floor(Math.random() * aiPool.length)];
      dom.agenticLookupInput.value = pick.id;
      renderAgenticLookup();
    });

    dom.agenticCopyPromptBtn.addEventListener('click', () => {
      const loader = resolveAgenticLookup(dom.agenticLookupInput.value);
      copyToClipboard(buildSingleAgenticPrompt(loader), 'Copied AI Agent Prompt for #' + loader.num);
    });

    dom.copyFetchRecipeBtn.addEventListener('click', () => {
      copyToClipboard(dom.agenticFetchSnippet.textContent, 'Copied catalog.json fetch snippet');
    });

    // Full-Screen Preview events
    dom.fsCloseBtn.addEventListener('click', closeFullscreen);
    dom.fsPrevBtn.addEventListener('click', () => stepFullscreen(-1));
    dom.fsNextBtn.addEventListener('click', () => stepFullscreen(1));
    dom.fsAddCanvasBtn.addEventListener('click', () => {
      if (state.activeFullscreenId) addLoaderToCanvas(state.activeFullscreenId, false);
    });
    dom.fsCopyBtn.addEventListener('click', () => {
      if (state.activeFullscreenId) openCodeModal(state.activeFullscreenId);
    });

    // Export Modal events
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
        updateExportModalContent();
      });
    });

    dom.copyActiveCodeBtn.addEventListener('click', () => {
      const payload = getActiveExportPayload();
      const target = state.modalMode === 'canvas' ? 'Canvas bundle' : '#' + (findLoaderById(state.activeModalId) || { num: '' }).num;
      copyToClipboard(payload.code, 'Copied ' + state.activeTab.toUpperCase() + ' for ' + target);
    });

    dom.copyAgentPromptModalBtn.addEventListener('click', () => {
      const payload = getActiveExportPayload();
      if (payload.prompt) {
        copyToClipboard(payload.prompt, 'Copied 1-Click AI Agent Prompt');
      }
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.modalMode) {
          closeCodeModal();
        } else if (state.activeFullscreenId) {
          closeFullscreen();
        }
        return;
      }

      if (state.activeFullscreenId && !state.modalMode) {
        if (e.key === 'ArrowRight') stepFullscreen(1);
        if (e.key === 'ArrowLeft') stepFullscreen(-1);
        return;
      }

      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT' && !state.modalMode) {
        e.preventDefault();
        dom.searchInput.focus();
      }
    });
  }

  /* ==================== Initialization ==================== */
  function init() {
    dom.totalBadge.textContent = formatNumber(CATALOG_LOADERS.length) + ' CSS';
    setupOffscreenObserver();
    populateSkinSelect();

    applyTheme(safeStorageGet(STORAGE_KEYS.theme, 'dark'));
    applyAccent(safeStorageGet(STORAGE_KEYS.accent, 'indigo'));
    applySpeed(safeStorageGet(STORAGE_KEYS.speed, '1'));

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    applyMotionPaused(prefersReduced, false);

    loadInitialCanvas();
    syncCanvasBadgesAndDock();
    renderFilterBars();
    filterAndRender();
    renderAgenticLookup();
    bindEvents();
  }

  init();
})();
