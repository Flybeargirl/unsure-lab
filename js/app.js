/**
 * UNSURE LAB 6.0 · Main Application Controller
 * - Zero-Canyon 2-Col Bento Homepage (eliminates horizontal eye travel)
 * - Compact High-Density 900px Report Dashboard + Pro Studio Dark-Glass Acoustic EQ
 * - Astro & Eastern Almanac (Zodiac/4 Elements/Mercury Retrograde + GanZhi/WuXing/24 Solar Terms + I-Ching)
 * - Psychology & MBTI Knowledge Wiki (compact expandable cards)
 * - 5 Reality Simulators Cockpit + 30 Merged Quizzes (404 Questions)
 */
(function () {
  const CFG = window.UNSURE_CONFIG;
  const QUIZZES = window.UNSURE_QUIZZES || [];
  const SIMS = window.UNSURE_SIMULATORS || [];
  const SOCIAL_TPLS = window.UNSURE_SOCIAL_TEMPLATES || [];
  const CAT = window.UNSURE_CATALOG;
  const ICONS = window.LabIcons || {};
  const ASTRO = window.UNSURE_ASTRO;
  const WIKI = window.UNSURE_WIKI;
  const PERSONAS = window.UNSURE_PERSONAS || {};
  const PERSONA_LIST = window.UNSURE_PERSONA_LIST || [];
  const CORR = window.CorrelationEngine;

  function resolvePersona(avatarKey) {
    if (!avatarKey) return null;
    const raw = String(avatarKey).toUpperCase().trim();
    if (PERSONAS[raw]) return PERSONAS[raw];
    return PERSONAS[raw.slice(0, 4)] || null;
  }

  const FEATURED_IDS = [
    'mbti-deep',
    'stem-straight-guy',
    'player-index',
    'history-figure-match',
    'political-compass',
    'love-brain-deep',
    'eq-social-radar',
    'star-vibe-match',
    'enneagram',
    'attachment',
    'work-battery',
    'hsp-sensory'
  ];

  const state = {
    tab: 'home',            // home | zodiac | shengxiao | divination | lab | wiki | room (v8.0 7-tab IA)
    view: 'tab',            // tab | guide | quiz | report | sim_run | social_editor | social_play | zodiac_detail | shengxiao_detail
    search: '',
    mood: 'featured',
    reportTab: 'charts',
    nick: CFG.defaultProfile.nick,
    history: [],
    activeQuiz: null,
    answers: [],
    qIndex: 0,
    activeReport: null,
    compareFriend: null,
    activeSim: null,
    simVals: {},
    voiceScriptIdx: 0,
    voiceSilentMode: false,
    voiceSilentAns: [50, 56, 54, 62],
    lumiMsgIdx: 0,
    heroSlideIdx: 0,
    blindBoxQuiz: null,
    blindBoxCat: null,
    socialDraft: null,
    socialPlay: null,
    socialPlayAns: [],
    astroInput: { year: 1998, month: 6, day: 18, shichen: 6 },
    hexQuestion: '',
    activeHex: null,
    wikiCat: 'all',
    wikiSearch: '',
    wikiOpenId: null,
    personaGuild: 'all',
    activePersona: null,
    // v8.0 · 星座 / 生肖 / 占卜 殿堂状态
    labSub: 'sim',           // lab 子页签：sim | voice | social
    zodiacEl: 'all',         // 星座四象筛选：all | fire | earth | air | water
    zodiacMatch: null,       // 生日匹配结果 { id } 或 null
    activeZodiac: null,      // 当前查看的星座详情
    zodiacClaimed: {},       // 已领取星座徽章 { id: true }
    shengxiaoYear: null,     // 生肖年匹配
    activeShengxiao: null,   // 当前查看的生肖详情
    shengxiaoClaimed: {},    // 已领取生肖徽章
    divTarot: [],            // 已抽塔罗 { card, pos }
    divTarotDrawn: false,
    divAnswerCat: 'all',     // 灵签分类
    divCoins: null,          // 六爻铜钱 1=正 0=反
    divHex: null,            // 起卦结果
    divAnswer: null,         // 已抽灵签
    triClaims: { mbti: false, zodiac: false, shengxiao: false }, // 三联身份卡领取状态
    expandedMoods: new Set(), // v8.2 · 分类分区展开状态
    chemMbti: null,          // v8.1 · MBTI 碰撞当前选中
    pairCodeInput: ''        // v8.2 · 双人配对码输入
  };

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function cleanTitle(item) {
    const raw = (item.shortTitle || item.title || '').trim();
    return raw.replace(/\s*[×x]\s*$/i, '').replace(/\s+vs\s*$/i, ' vs 内核');
  }

  function showToast(msg) { return toast(msg); }
  function toast(msg) {
    const el = document.getElementById('toastBox');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function sanitizeNick(raw) {
    const stripped = String(raw || '')
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
      .replace(/<[^>]*>/g, '')
      .replace(/[^\u4e00-\u9fa5A-Za-z0-9_\-· ]+/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 20);
    return stripped || CFG.defaultProfile.nick;
  }

  function loadStorage() {
    try {
      const raw = localStorage.getItem(CFG.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.nick) state.nick = sanitizeNick(parsed.nick);
        if (Array.isArray(parsed.history)) state.history = parsed.history;
      }
    } catch (_) {}
  }

  function saveStorage() {
    try {
      state.nick = sanitizeNick(state.nick);
      localStorage.setItem(CFG.storageKey, JSON.stringify({
        nick: state.nick,
        history: state.history.slice(0, 60)
      }));
    } catch (_) {}
  }

  const DRAFT_KEY = CFG.draftKey || 'unsure_lab_v5_draft';
  function saveQuizDraft() {
    if (!state.activeQuiz) return;
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        quizId: state.activeQuiz.id,
        qIndex: state.qIndex,
        answers: state.answers,
        savedAt: Date.now()
      }));
    } catch (_) {}
  }
  function loadQuizDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const d = JSON.parse(raw);
      if (!d || !d.quizId || !Array.isArray(d.answers)) return null;
      if (Date.now() - (d.savedAt || 0) > 7 * 24 * 3600 * 1000) return null;
      return d;
    } catch (_) { return null; }
  }
  function clearQuizDraft() {
    try { localStorage.removeItem(DRAFT_KEY); } catch (_) {}
  }

  const TAB_TITLES = {
    home: '测验馆',
    zodiac: '星座殿堂',
    shengxiao: '生肖图腾馆',
    divination: '占卜仪式馆',
    lab: '测不准实验室',
    wiki: '心理学与 MBTI 科普馆',
    room: '我的'
  };

  // v8.1 legacy tab routes → new IA (100% compatibility)
  const LEGACY_TAB_MAP = { astro: 'zodiac', sim: 'lab', voice: 'lab', social: 'lab', terrarium: 'room' };

  let _suppressHashSync = false;
  function buildCurrentHash() {
    if (state.view === 'guide' && state.activeQuiz) return `#guide/${encodeURIComponent(state.activeQuiz.id)}`;
    if (state.view === 'quiz' && state.activeQuiz) return `#quiz/${encodeURIComponent(state.activeQuiz.id)}/${state.qIndex}`;
    if (state.view === 'sim_run' && state.activeSim) return `#sim/${encodeURIComponent(state.activeSim.id)}`;
    if (state.view === 'report' && state.activeReport) return `#report/${encodeURIComponent(state.activeReport.quizId || 'result')}`;
    if (state.view === 'persona_detail' && state.activePersona) return `#persona/${encodeURIComponent(state.activePersona.code)}`;
    if (state.view === 'social_editor') return '#tab/lab';
    if (state.view === 'social_play') return '#tab/lab';
    if (state.view === 'zodiac_detail' && state.activeZodiac) return `#zodiac/${encodeURIComponent(state.activeZodiac.id)}`;
    if (state.view === 'shengxiao_detail' && state.activeShengxiao) return `#shengxiao/${encodeURIComponent(state.activeShengxiao.id)}`;
    return `#tab/${encodeURIComponent(state.tab || 'home')}`;
  }

  function syncHashAndTitle() {
    // Dynamic document.title (P2-11)
    let pageTitle = '测不准研究所 · UNSURE LAB 5.1';
    if (state.view === 'guide' && state.activeQuiz) {
      pageTitle = `${state.activeQuiz.shortTitle || state.activeQuiz.title} · 测不准研究所`;
    } else if (state.view === 'quiz' && state.activeQuiz) {
      pageTitle = `Q${state.qIndex + 1}/${state.activeQuiz.questions.length} ${state.activeQuiz.shortTitle || state.activeQuiz.title} · 测不准研究所`;
    } else if (state.view === 'sim_run' && state.activeSim) {
      pageTitle = `${state.activeSim.shortTitle || state.activeSim.title} · 测不准研究所`;
    } else if (state.view === 'report' && state.activeReport) {
      pageTitle = `${state.activeReport.name} · 观测报告 · 测不准研究所`;
    } else if (state.view === 'persona_detail' && state.activePersona) {
      pageTitle = `${state.activePersona.code} ${state.activePersona.title} · 人格立绘图鉴 · 测不准研究所`;
    } else if (state.view === 'zodiac_detail' && state.activeZodiac) {
      pageTitle = `${state.activeZodiac.name} · 星座殿堂 · 测不准研究所`;
    } else if (state.view === 'shengxiao_detail' && state.activeShengxiao) {
      pageTitle = `${state.activeShengxiao.name}生肖 · 图腾馆 · 测不准研究所`;
    } else if (TAB_TITLES[state.tab]) {
      pageTitle = `${TAB_TITLES[state.tab]} · 测不准研究所`;
    }
    if (typeof document !== 'undefined') document.title = pageTitle;

    // Hash routing sync (P1-2)
    if (typeof location === 'undefined' || _suppressHashSync) return;
    const targetHash = buildCurrentHash();
    if (location.hash !== targetHash) {
      try {
        history.pushState(null, '', targetHash);
      } catch (_) {
        location.hash = targetHash;
      }
    }
  }

  function applyHashRoute(hashStr) {
    if (typeof clearAdvanceTimer === 'function') clearAdvanceTimer();
    const raw = String(hashStr || (typeof location !== 'undefined' ? location.hash : '') || '').replace(/^#\/?/, '');
    if (!raw) {
      state.tab = 'home';
      state.view = 'tab';
      return true;
    }
    const parts = raw.split('/').map(s => { try { return decodeURIComponent(s); } catch (_) { return s; } });
    const head = parts[0];
    if (head === 'tab') {
      let tabName = parts[1];
      // v8.0 legacy route compatibility: #tab/astro→#tab/zodiac, #tab/sim|voice|social→#tab/lab
      if (LEGACY_TAB_MAP[tabName]) {
        const mapped = LEGACY_TAB_MAP[tabName];
        state.tab = mapped;
        state.view = 'tab';
        if (mapped === 'lab') state.labSub = tabName;
        try { history.replaceState(null, '', `#tab/${mapped}`); } catch (_) {}
        return true;
      }
      if (TAB_TITLES[tabName]) {
        state.tab = tabName;
        state.view = 'tab';
        return true;
      }
    }
    if (head === 'zodiac' && parts[1]) {
      const sign = (window.UNSURE_ZODIAC_SIGNS || []).find(x => x.id === parts[1]);
      if (sign) {
        state.activeZodiac = sign;
        state.view = 'zodiac_detail';
        return true;
      }
    }
    if (head === 'shengxiao' && parts[1]) {
      const animal = (window.UNSURE_SHENGXIAO || []).find(x => x.id === parts[1]);
      if (animal) {
        state.activeShengxiao = animal;
        state.view = 'shengxiao_detail';
        return true;
      }
    }
    if (head === 'guide' && parts[1]) {
      const q = QUIZZES.find(x => x.id === parts[1]);
      if (q) {
        state.activeQuiz = q;
        state.view = 'guide';
        return true;
      }
    }
    if (head === 'quiz' && parts[1]) {
      const q = QUIZZES.find(x => x.id === parts[1]);
      if (q) {
        const draft = loadQuizDraft();
        if (draft && draft.quizId === q.id) {
          state.answers = draft.answers.slice();
        } else if (!state.activeQuiz || state.activeQuiz.id !== q.id) {
          state.answers = [];
        }
        state.activeQuiz = q;
        const idx = Math.max(0, Math.min(q.questions.length - 1, Number(parts[2]) || 0));
        state.qIndex = idx;
        state.view = 'quiz';
        return true;
      }
    }
    if (head === 'sim' && parts[1]) {
      const sim = SIMS.find(x => x.id === parts[1]);
      if (sim) {
        if (!state.activeSim || state.activeSim.id !== sim.id) {
          state.activeSim = sim;
          state.simVals = {};
          sim.sliders.forEach(s => { state.simVals[s.key] = s.val; });
        }
        state.view = 'sim_run';
        return true;
      }
    }
    if (head === 'persona' && parts[1]) {
      const ps = resolvePersona(parts[1]);
      if (ps) {
        state.activePersona = ps;
        state.view = 'persona_detail';
        return true;
      }
    }
    if (head === 'report') {
      if (state.activeReport) {
        state.view = 'report';
        return true;
      }
      // Fallback gracefully if reloaded on #report without in-memory report and sync URL hash
      state.tab = 'room';
      state.view = 'tab';
      try { history.replaceState(null, '', '#tab/room'); } catch (_) {}
      return true;
    }
    state.tab = 'home';
    state.view = 'tab';
    return true;
  }

  function recordResult(report) {
    const entry = {
      id: 'rec_' + Date.now(),
      quizId: report.quizId,
      quizTitle: report.quizTitle,
      resultName: report.name,
      avatarKey: report.avatarKey,
      artifactName: report.artifactName || '微光标本',
      artifactEmoji: report.artifactEmoji || '✦',
      scores: report.scores || [],
      date: new Date().toLocaleDateString('zh-CN')
    };
    state.history.unshift(entry);
    saveStorage();
  }

  function completedSet() {
    return new Set(state.history.map(h => h.quizId));
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme || 'blue');
  }

  function announceA11y(msg) {
    const box = document.getElementById('a11yAnnouncer');
    if (!box) return;
    box.textContent = '';
    setTimeout(() => { box.textContent = msg; }, 30);
  }

  let a11yWired = false;
  function wireA11yControls() {
    if (a11yWired) return;
    a11yWired = true;
    const root = document.documentElement;
    const btnA11y = document.getElementById('btnA11y');
    const pop = document.getElementById('a11yPopover');
    const btnClose = document.getElementById('btnA11yClose');
    const btnReset = document.getElementById('btnA11yReset');
    const darkSwitch = document.getElementById('a11yDarkToggle');
    const contrastSwitch = document.getElementById('a11yContrastToggle');
    const motionSwitch = document.getElementById('a11yMotionToggle');
    const scaleBtns = document.querySelectorAll('.a11y-seg-btn[data-font-scale]');
    const themeBtns = document.querySelectorAll('.a11y-theme-chip[data-reading-theme]');
    const familyBtns = document.querySelectorAll('.a11y-seg-btn[data-font-family]');
    const themeMetaColors = { porcelain: '#FAF8F4', parchment: '#F3EAD7', forest: '#0B1512', obsidian: '#0B1018' };
    const themeNames = { porcelain: '暖瓷日光', parchment: '羊皮纸护眼', forest: '松林静谧', obsidian: '深夜曜石' };

    function syncA11yUI() {
      const isDark = root.getAttribute('data-color-mode') === 'dark';
      const isHC = root.getAttribute('data-contrast') === 'high';
      const isReduced = root.getAttribute('data-motion') === 'reduced';
      const scale = root.getAttribute('data-font-scale') || '100';
      const rTheme = root.getAttribute('data-reading-theme') || (isDark ? 'obsidian' : 'porcelain');
      const fFamily = root.getAttribute('data-font-family') || 'sans';

      const darkBtn = document.getElementById('btnDarkMode');
      const darkLbl = document.getElementById('darkModeLabel');
      if (darkBtn) {
        darkBtn.classList.toggle('active', isDark);
        darkBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      }
      if (darkLbl) darkLbl.textContent = isDark ? '日间' : '深夜';
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', themeMetaColors[rTheme] || (isDark ? '#0B1018' : '#FAF8F4'));

      if (darkSwitch) darkSwitch.setAttribute('aria-checked', isDark ? 'true' : 'false');
      if (contrastSwitch) contrastSwitch.setAttribute('aria-checked', isHC ? 'true' : 'false');
      if (motionSwitch) motionSwitch.setAttribute('aria-checked', isReduced ? 'true' : 'false');
      scaleBtns.forEach(b => {
        b.setAttribute('aria-pressed', b.getAttribute('data-font-scale') === scale ? 'true' : 'false');
      });
      themeBtns.forEach(b => {
        b.setAttribute('aria-pressed', b.getAttribute('data-reading-theme') === rTheme ? 'true' : 'false');
      });
      familyBtns.forEach(b => {
        b.setAttribute('aria-pressed', b.getAttribute('data-font-family') === fFamily ? 'true' : 'false');
      });
      if (btnA11y) {
        btnA11y.classList.toggle('active', scale !== '100' || isHC || isReduced || fFamily === 'serif' || rTheme === 'parchment' || rTheme === 'forest');
      }
    }

    function applyReadingTheme(t) {
      const dark = (t === 'forest' || t === 'obsidian');
      root.setAttribute('data-reading-theme', t);
      root.setAttribute('data-color-mode', dark ? 'dark' : 'light');
      try {
        localStorage.setItem('unsure_reading_theme', t);
        localStorage.setItem('unsure_color_mode', dark ? 'dark' : 'light');
      } catch (e) {}
      syncA11yUI();
      if (window.AudioEngine) window.AudioEngine.tap();
      const msg = `已切换至「${themeNames[t] || t}」主题`;
      toast(msg);
      announceA11y(msg);
      render();
    }

    function toggleDarkMode() {
      const nextDark = root.getAttribute('data-color-mode') !== 'dark';
      applyReadingTheme(nextDark ? 'obsidian' : 'porcelain');
    }

    themeBtns.forEach(b => {
      b.onclick = () => applyReadingTheme(b.getAttribute('data-reading-theme') || 'porcelain');
    });

    familyBtns.forEach(b => {
      b.onclick = () => {
        const ff = b.getAttribute('data-font-family') === 'serif' ? 'serif' : 'sans';
        root.setAttribute('data-font-family', ff);
        try { localStorage.setItem('unsure_font_family', ff); } catch (e) {}
        syncA11yUI();
        if (window.AudioEngine) window.AudioEngine.tap();
        const msg = ff === 'serif' ? '已切换为精装书卷衬线体' : '已切换为现代无衬线体';
        toast(msg);
        announceA11y(msg);
      };
    });

    // Top Reading Progress Bar listener
    function updateReadingBar() {
      const track = document.getElementById('readingProgressTrack');
      const fill = document.getElementById('readingProgressFill');
      if (!track || !fill) return;
      const isLongView = (state.view === 'report' || state.view === 'persona' || state.view === 'guide' || (state.view === 'tab' && state.tab === 'wiki'));
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (!isLongView || docH <= 120) {
        track.classList.remove('visible');
        fill.style.width = '0%';
        return;
      }
      track.classList.add('visible');
      const pct = Math.max(0, Math.min(100, (window.scrollY / docH) * 100));
      fill.style.width = pct.toFixed(1) + '%';
    }
    window.addEventListener('scroll', updateReadingBar, { passive: true });
    window.addEventListener('resize', updateReadingBar, { passive: true });
    window._updateReadingBar = updateReadingBar;

    const darkBtn = document.getElementById('btnDarkMode');
    if (darkBtn) darkBtn.onclick = toggleDarkMode;
    if (darkSwitch) darkSwitch.onclick = toggleDarkMode;

    if (contrastSwitch) {
      contrastSwitch.onclick = () => {
        const nextHC = root.getAttribute('data-contrast') !== 'high';
        if (nextHC) root.setAttribute('data-contrast', 'high');
        else root.removeAttribute('data-contrast');
        try { localStorage.setItem('unsure_contrast', nextHC ? 'high' : 'normal'); } catch (e) {}
        syncA11yUI();
        if (window.AudioEngine) window.AudioEngine.tap();
        const msg = nextHC ? '已开启 WCAG AAA 高对比度模式' : '已关闭高对比度模式';
        toast(msg);
        announceA11y(msg);
        render();
      };
    }

    if (motionSwitch) {
      motionSwitch.onclick = () => {
        const nextRed = root.getAttribute('data-motion') !== 'reduced';
        if (nextRed) root.setAttribute('data-motion', 'reduced');
        else root.removeAttribute('data-motion');
        try { localStorage.setItem('unsure_motion', nextRed ? 'reduced' : 'normal'); } catch (e) {}
        syncA11yUI();
        if (window.AudioEngine) window.AudioEngine.tap();
        const msg = nextRed ? '已开启减弱动效模式' : '已恢复标准动效';
        toast(msg);
        announceA11y(msg);
      };
    }

    scaleBtns.forEach(b => {
      b.onclick = () => {
        const sc = b.getAttribute('data-font-scale') || '100';
        root.setAttribute('data-font-scale', sc);
        try { localStorage.setItem('unsure_font_scale', sc); } catch (e) {}
        syncA11yUI();
        if (window.AudioEngine) window.AudioEngine.tap();
        const labelMap = { '100': '标准字号', '112': '舒适大字 +12%', '125': '视障特大字 +25%' };
        const msg = `已切换为${labelMap[sc] || '标准字号'}`;
        toast(msg);
        announceA11y(msg);
      };
    });

    if (btnReset) {
      btnReset.onclick = () => {
        root.setAttribute('data-reading-theme', 'porcelain');
        root.setAttribute('data-color-mode', 'light');
        root.setAttribute('data-font-scale', '100');
        root.setAttribute('data-font-family', 'sans');
        root.removeAttribute('data-contrast');
        root.removeAttribute('data-motion');
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) metaTheme.setAttribute('content', '#FAF8F4');
        try {
          localStorage.setItem('unsure_reading_theme', 'porcelain');
          localStorage.setItem('unsure_color_mode', 'light');
          localStorage.setItem('unsure_font_family', 'sans');
          localStorage.setItem('unsure_font_scale', '100');
          localStorage.setItem('unsure_contrast', 'normal');
          localStorage.setItem('unsure_motion', 'normal');
        } catch (e) {}
        syncA11yUI();
        if (window.AudioEngine) window.AudioEngine.tap();
        toast('阅读与无障碍偏好已恢复默认');
        announceA11y('阅读与无障碍偏好已恢复默认');
        render();
      };
    }

    function closePop() {
      if (!pop || pop.hidden) return;
      pop.hidden = true;
      if (btnA11y) btnA11y.setAttribute('aria-expanded', 'false');
    }

    if (btnA11y && pop) {
      btnA11y.onclick = (e) => {
        e.stopPropagation();
        const opening = pop.hidden;
        pop.hidden = !opening;
        btnA11y.setAttribute('aria-expanded', opening ? 'true' : 'false');
        if (opening) syncA11yUI();
      };
      if (btnClose) btnClose.onclick = () => { closePop(); btnA11y.focus(); };
      document.addEventListener('click', (e) => {
        if (!pop.hidden && !pop.contains(e.target) && e.target !== btnA11y && !btnA11y.contains(e.target)) {
          closePop();
        }
      });
      document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.blindBoxQuiz) { state.blindBoxQuiz = null; state.blindBoxCat = null; render(); return; }
        if (e.key === 'Escape' && !pop.hidden) {
          closePop();
          btnA11y.focus();
        }
      });
    }

    syncA11yUI();
  }

  function syncNavUI() {
    document.querySelectorAll('.nav-tab, .d-nav-btn').forEach(btn => {
      const t = btn.getAttribute('data-tab');
      const isActive = state.view === 'tab' && t === state.tab;
      btn.classList.toggle('active', isActive);
      if (isActive) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    wireA11yControls();

    const sfxBtn = document.getElementById('btnSfx');
    const bgmBtn = document.getElementById('btnBgm');
    if (sfxBtn) {
      const on = window.AudioEngine.isSfxOn();
      sfxBtn.classList.toggle('active', on);
      sfxBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    if (bgmBtn) {
      const on = window.AudioEngine.isBgmOn();
      bgmBtn.classList.toggle('active', on);
      bgmBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast(okMsg || '链接已复制')).catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }
  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast(okMsg || '链接已复制'); } catch (_) { toast('请手动复制地址栏链接'); }
    document.body.removeChild(ta);
  }

  function pickNextRecommendations(currentQuizId) {
    const done = completedSet();
    const candidates = QUIZZES.filter(q => q.id !== currentQuizId && !done.has(q.id));
    const pool = candidates.length >= 2 ? candidates : QUIZZES.filter(q => q.id !== currentQuizId);
    return pool.slice(0, 2);
  }

  /* =========================================================================
     VIEW 1: ZERO-CANYON 2-COL BENTO HOMEPAGE (测验馆)
     ========================================================================= */
  const COLLECTION_CATS = [
    { id: 'iqeq',    name: '智力与情商',   accent: 'iqeq' },
    { id: 'social',  name: '社会与立场',   accent: 'social' },
    { id: 'love',    name: '情感与恋爱脑', accent: 'love' },
    { id: 'persona', name: '历史与明星',   accent: 'persona' },
    { id: 'mbti',    name: 'MBTI 专项',    accent: 'mbti' },
    { id: 'depth',   name: '人格与职场',   accent: 'depth' },
    { id: 'anchor',  name: '人格锚定',     accent: 'anchor' },
    { id: 'scale',   name: '静默量表',     accent: 'scale' }
  ];

  function getObservatoryRank(doneCount, totalCount) {
    if (doneCount >= totalCount && totalCount > 0) return { title: '测不准全知者', badge: '👑 满星大满贯' };
    if (doneCount >= 70) return { title: '全维洞察宗师', badge: '✦ 宗师阶' };
    if (doneCount >= 35) return { title: '百题大典学者', badge: '✦ 学者阶' };
    if (doneCount >= 15) return { title: '人心解码者', badge: '✦ 解码阶' };
    if (doneCount >= 5)  return { title: '星图测绘师', badge: '✦ 测绘阶' };
    if (doneCount >= 1)  return { title: '微光观测员', badge: '✦ 观测阶' };
    return { title: '初光见习生', badge: '✦ 启程阶' };
  }

  function pickBlindBoxQuiz(catId, excludeId) {
    const done = completedSet();
    let pool = catId ? QUIZZES.filter(x => x.category === catId) : QUIZZES.slice();
    if (!pool.length) pool = QUIZZES.slice();
    let uncompleted = pool.filter(x => !done.has(x.id) && x.id !== excludeId);
    if (!uncompleted.length) uncompleted = pool.filter(x => x.id !== excludeId);
    if (!uncompleted.length) uncompleted = pool;
    return uncompleted[Math.floor(Math.random() * uncompleted.length)] || null;
  }

  function renderBlindBoxModal() {
    const q = state.blindBoxQuiz;
    if (!q) return '';
    const done = completedSet();
    const isDone = done.has(q.id);
    const catMeta = COLLECTION_CATS.find(c => c.id === q.category);
    return `
      <div class="blindbox-backdrop" id="blindBoxBackdrop" role="dialog" aria-modal="true" aria-labelledby="blindBoxTitle">
        <div class="blindbox-modal accent-${q.category || 'mbti'}">
          <div class="blindbox-head">
            <span class="micro-badge highlight">🎲 今日灵魂盲盒${state.blindBoxCat && catMeta ? ' · ' + esc(catMeta.name) : ''}</span>
            <button class="a11y-close-btn" id="btnBlindBoxClose" aria-label="关闭盲盒弹窗">✕</button>
          </div>
          <div class="blindbox-body">
            <div class="blindbox-cat-row">
              ${ICONS.catBadge ? ICONS.catBadge(q.category || 'mbti') : ''}
              <span class="engine-pill">${q.questions.length}题 · ${esc(q.duration || '约 2 分钟')}</span>
              ${isDone ? '<span class="blindbox-done-tag">✓ 已测过</span>' : '<span class="blindbox-new-tag">✦ 未探索新题</span>'}
            </div>
            <h2 class="blindbox-title" id="blindBoxTitle">${esc(q.title)}</h2>
            <p class="blindbox-desc">${esc(q.guideIntro || q.badge || '用 2 分钟照见你平时忽略的隐藏侧面。')}</p>
            <div class="blindbox-reward">
              <span>完成即点亮微光缸物件：</span>
              <strong>${q.artifactEmoji || '✨'} ${esc(q.artifactName || '微光标本')}</strong>
            </div>
          </div>
          <div class="blindbox-actions">
            <button class="btn-primary" id="btnBlindBoxStart" data-open-quiz="${esc(q.id)}">就测这套 →</button>
            <button class="btn-secondary" id="btnBlindBoxReroll">换一个盲盒 🎲</button>
          </div>
        </div>
      </div>`;
  }

  function renderCollectionWall() {
    const done = completedSet();
    const quizIds = new Set(QUIZZES.map(x => x.id));
    let doneCount = 0;
    done.forEach(id => { if (quizIds.has(id)) doneCount++; });
    const totalCount = QUIZZES.length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;
    const rank = getObservatoryRank(doneCount, totalCount);

    const catCards = COLLECTION_CATS.map(c => {
      const items = QUIZZES.filter(x => x.category === c.id);
      const cDone = items.filter(x => done.has(x.id)).length;
      const cTotal = items.length;
      const cPct = cTotal ? Math.round((cDone / cTotal) * 100) : 0;
      const statusText = cDone >= cTotal && cTotal > 0 ? '✓ 已通关' : cDone > 0 ? '探索中' : '待点亮';
      const statusCls = cDone >= cTotal && cTotal > 0 ? 'cleared' : cDone > 0 ? 'active' : 'idle';
      return `
        <div class="collection-cat-card accent-${c.accent} ${statusCls}" data-cat-card="${c.id}">
          <div class="collection-cat-top">
            ${ICONS.catBadge ? ICONS.catBadge(c.id) : ''}
            <span class="collection-status-pill ${statusCls}">${statusText}</span>
          </div>
          <div class="collection-cat-name">${esc(c.name)}</div>
          <div class="collection-cat-meta">
            <span class="collection-frac"><strong>${cDone}</strong> / ${cTotal}</span>
            <span class="muted">${cPct}%</span>
          </div>
          <div class="collection-bar-track"><div class="collection-bar-fill" style="width:${cPct}%"></div></div>
          <div class="collection-cat-actions">
            <button class="collection-mini-btn" data-jump-cat="${c.id}">逛分类 →</button>
            <button class="collection-mini-btn dice" data-blindbox-cat="${c.id}" aria-label="从${esc(c.name)}随机抽一题">🎲 抽一题</button>
          </div>
        </div>`;
    }).join('');

    return `
      <section class="report-section collection-wall-section" id="collectionWallSection" style="margin-top:12px">
        <div class="collection-wall-head">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <h3 style="margin:0">百题全维收集进度墙（8 大维域）</h3>
              <span class="micro-badge highlight" id="observatoryRankBadge">${esc(rank.badge)} · ${esc(rank.title)}</span>
            </div>
            <div class="muted" style="margin-top:4px">全站 ${totalCount} 套深度测验 · 已点亮 ${doneCount} 套（${pct}%）· 点击任意维域逛目录或抽盲盒</div>
          </div>
          <button class="btn-primary collection-blindbox-btn" id="btnRoomBlindBox">🎲 抽一道未测盲盒</button>
        </div>
        <div class="collection-master-bar">
          <div class="collection-master-fill" style="width:${Math.max(pct, doneCount > 0 ? 3 : 0)}%"></div>
        </div>
        <div class="collection-wall-grid">${catCards}</div>
      </section>`;
  }

  function renderHome() {
    setTheme('blue');
    window.AudioEngine.setBgmScene('daylight');
    const done = completedSet();
    const topAvatar = (state.history[0] && state.history[0].avatarKey) || CFG.defaultProfile.avatarKey;
    const q = state.search.trim().toLowerCase();

    const lumiLine = state.history.length
      ? `已点亮 ${done.size} 件 · 最新：${state.history[0].resultName}`
      : CAT.lumiLines[state.lumiMsgIdx % CAT.lumiLines.length];

    const countByCat = (cat) => QUIZZES.filter(x => x.category === cat).length;
    const tabs = [
      { id: 'featured', label: `今日精选 (${FEATURED_IDS.length})` },
      { id: 'iqeq', label: `智力与情商 (${countByCat('iqeq')})` },
      { id: 'social', label: `社会与立场 (${countByCat('social')})` },
      { id: 'love', label: `情感与恋爱脑 (${countByCat('love')})` },
      { id: 'persona', label: `历史与明星 (${countByCat('persona')})` },
      { id: 'mbti', label: `MBTI (${countByCat('mbti')})` },
      { id: 'depth', label: `人格与职场 (${countByCat('depth')})` },
      { id: 'anchor', label: `人格锚定 (${countByCat('anchor')})` },
      { id: 'scale', label: `静默量表 (${countByCat('scale')})` },
      { id: 'all', label: `全部 (${QUIZZES.length})` }
    ];

    let displayList = [];
    let secTitle = `今日精选 · ${FEATURED_IDS.length} 套高人气观测`;
    let secSub = `全站 ${QUIZZES.length} 套测验 · 8 大维域自由切换`;

    if (q) {
      displayList = QUIZZES.filter(item =>
        (item.title + item.shortTitle + item.categoryLabel + (item.guideIntro || '')).toLowerCase().includes(q)
      );
      secTitle = `搜索结果（${displayList.length}）`;
      secSub = `关键词「${state.search.trim()}」`;
    } else if (state.mood === 'featured') {
      displayList = FEATURED_IDS.map(id => QUIZZES.find(x => x.id === id)).filter(Boolean);
      if (displayList.length < 8) {
        QUIZZES.forEach(x => { if (displayList.length < 8 && !displayList.includes(x)) displayList.push(x); });
      }
    } else if (state.mood === 'all') {
      displayList = QUIZZES;
      secTitle = `全部观测目录（${QUIZZES.length}）`;
      secSub = '心理学模型 · 情感关系 · 社交洞察';
    } else {
      displayList = QUIZZES.filter(x => x.category === state.mood);
      const foundCat = (CAT.categories || []).find(c => c.id === state.mood);
      secTitle = foundCat ? foundCat.title : '测验分类';
      secSub = foundCat ? foundCat.sub : `共 ${displayList.length} 套`;
    }

    // v8.2 · 分类分区默认折叠（前 6 张）+ 专业量表独立分区
    const collapsible = !q && state.mood !== 'featured' && displayList.length > 6;
    const expanded = state.expandedMoods.has(state.mood);
    const shownList = collapsible && !expanded ? displayList.slice(0, 6) : displayList;
    if (state.mood === 'scale' && !q) {
      secTitle = '专业心理自评量表区';
      secSub = `${countByCat('scale')} 套自筛量表 · 结果仅供自我觉察参考，不构成任何医疗诊断`;
    }

    const draft = loadQuizDraft();
    const draftQuiz = draft ? QUIZZES.find(x => x.id === draft.quizId) : null;
    const draftAnswered = draft ? draft.answers.filter(a => a != null).length : 0;
    const draftHtml = (draftQuiz && draftAnswered > 0) ? `
      <div class="draft-resume-bar">
        <div>
          <strong style="color:var(--accent)">未完成的观测进度</strong>
          <span class="muted" style="margin-left:6px">${esc(draftQuiz.shortTitle || draftQuiz.title)} · 已答 ${draftAnswered}/${draftQuiz.questions.length} 题</span>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0">
          <button class="btn-primary" id="btnResumeDraft" style="padding:6px 12px;font-size:12px">继续答题 →</button>
          <button class="btn-secondary" id="btnDiscardDraft" style="padding:6px 10px;font-size:12px">放弃</button>
        </div>
      </div>` : '';

    // v8.2 · 8 宫格快捷入口
    const quickGrid = [
      { icon: '🔥', label: '热门测验', action: 'data-mood="featured"' },
      { icon: '👥', label: '双人配对', action: 'data-lab-go="social"' },
      { icon: '📊', label: '专业量表', action: 'data-mood="scale"' },
      { icon: '🧠', label: 'MBTI 专项', action: 'data-mood="mbti"' },
      { icon: '💘', label: '情感恋爱', action: 'data-mood="love"' },
      { icon: '🪞', label: '人格认知', action: 'data-mood="depth"' },
      { icon: '💼', label: '天赋职场', action: 'data-mood="anchor"' },
      { icon: '🌿', label: '心理健康', action: 'data-mood="iqeq"' }
    ].map(g => `
      <button class="quick-tile" ${g.action} aria-label="${g.label}">
        <span class="quick-tile-icon" aria-hidden="true">${g.icon}</span>
        <span class="quick-tile-label">${g.label}</span>
      </button>`).join('');

    return `
      ${draftHtml}
      <div class="home-bento-top">
        <section class="hero-cockpit hero-v64" aria-label="精选主推与快速搜索">
          <div class="hero-carousel" id="heroCarousel" role="region" aria-roledescription="carousel" aria-label="首页精选轮播">
            ${[
              {
                kicker: '今日主推 · 永久免费 · 0广告 · 0登录',
                title: '把模糊的情绪与人格，折射成可触摸的微光',
                desc: '全站已扩容至 110 套深度测验：涵盖智商情商、社会立场、恋爱脑、历史明星原型与荣格八维。',
                cta: '开始 MBTI 深度观测 →',
                attr: 'data-open-quiz="mbti-deep"',
                img: './assets/personas/infj.webp',
                alt: 'MBTI 深度观测精选立绘'
              },
              {
                kicker: '深度百科 · 42 篇心理科普大典',
                title: '从荣格阴影到多巴胺陷阱，把复杂心智读透',
                desc: '覆盖认知偏差、亲密关系、情绪疗愈与神经睡眠，每篇附生活切片与反制心法。',
                cta: '进入心理科普馆 →',
                attr: 'data-go-tab="wiki"',
                img: './assets/personas/ennea-t4.webp',
                alt: '心理科普大典精选立绘'
              },
              {
                kicker: '实时声学采样 · 本地 FFT 分析',
                title: '用声纹实验室，听见你声音里的情绪底色',
                desc: '全程浏览器本地计算绝不上传音频，生成专属声学均衡器与暗夜典藏票根。',
                cta: '进入声纹实验室 →',
                attr: 'data-go-tab="voice"',
                img: './assets/personas/animal-whale.webp',
                alt: '声纹实验室精选立绘'
              }
            ].map((sl, idx) => `
              <div class="hero-slide ${idx === (state.heroSlideIdx % 3) ? 'active' : ''}" data-slide-idx="${idx}" role="group" aria-roledescription="slide" aria-label="第 ${idx + 1} 帧，共 3 帧">
                <div class="hero-slide-copy">
                  <div class="hero-slide-kicker">${esc(sl.kicker)}</div>
                  <h1 class="hero-slide-title">${esc(sl.title)}</h1>
                  <p class="hero-slide-desc">${esc(sl.desc)}</p>
                  <button class="btn-primary hero-slide-cta" ${sl.attr}>${esc(sl.cta)}</button>
                </div>
                <div class="hero-slide-art" aria-hidden="true">
                  <img src="${sl.img}" alt="${esc(sl.alt)}" />
                </div>
              </div>
            `).join('')}

            <div class="hero-carousel-controls">
              <div class="hero-dots" role="tablist" aria-label="切换轮播帧">
                ${[0, 1, 2].map(i => `<button class="hero-dot ${i === (state.heroSlideIdx % 3) ? 'active' : ''}" data-hero-dot="${i}" role="tab" aria-selected="${i === (state.heroSlideIdx % 3) ? 'true' : 'false'}" aria-label="切换到第 ${i + 1} 帧"></button>`).join('')}
              </div>
              <div class="hero-arrows">
                <button class="hero-arrow-btn" id="heroPrevBtn" aria-label="上一帧">‹</button>
                <button class="hero-arrow-btn" id="heroNextBtn" aria-label="下一帧">›</button>
              </div>
            </div>
          </div>

          <div class="cockpit-search-bar">
            <span style="color:var(--ink-muted);display:grid;place-items:center">${ICONS.search || ''}</span>
            <input id="searchInput" type="search" aria-label="搜索测验" placeholder="搜索 110 套测验：理工男 / 渣男 / 历史人物 / 情商 / 恋爱脑..." value="${esc(state.search)}" />
            ${state.search
              ? `<button id="btnClearSearch" aria-label="清空搜索" style="font-size:16px;padding:0 6px;color:var(--ink-muted)">×</button>`
              : `<div class="search-quick-tags">${['理工男', '渣男', '历史人物', '恋爱脑', '高敏'].map(kw => `<button class="search-quick-chip" data-quick-search="${kw}">${kw}</button>`).join('')}</div>`}
          </div>
        </section>

        <aside class="hero-gallery-card" aria-label="30 位原创立绘人物图鉴与快捷入口">
          <div class="row-between" style="align-items:center">
            <div style="font-size:13.5px;font-weight:850;color:var(--ink-primary)">30 位原创立绘人物图鉴<span class="gallery-new-tag">NEW</span></div>
            <button class="muted" style="font-weight:750;color:var(--accent)" data-go-tab="room">MBTI·九型·动物 →</button>
          </div>
          <div class="home-persona-strip">
            ${['INTP', 'ENNEA_T4', 'ANIMAL_FOX', 'ANIMAL_WHALE'].map(code => {
              const ps = PERSONAS[code];
              if (!ps) return '';
              const shortLabel = ps.series === 'enneagram' ? ps.displayBadge.split(' ')[0] : ps.series === 'animal' ? ps.title.slice(-2) : ps.code;
              return `<button class="home-persona-mini" data-open-persona="${code}" title="${esc(ps.title)}">
                <img src="${ps.img}" alt="${esc(ps.title)}" loading="lazy" />
                <span>${esc(shortLabel)}</span>
              </button>`;
            }).join('')}
          </div>
          <div class="quick-portal-row">
            <button class="quick-portal-btn" data-go-tab="astro">${ICONS.spark || ''} 星象/易经</button>
            <button class="quick-portal-btn" data-go-tab="wiki">${ICONS.book || ''} 心理科普</button>
            <button class="quick-portal-btn" data-go-tab="social">${ICONS.users || ''} 双人互考</button>
          </div>
          <button class="blindbox-trigger-btn" id="btnBlindBox">
            <span class="blindbox-dice" aria-hidden="true">🎲</span>
            <span>今日灵魂盲盒 · 110 套随机抽一测</span>
            <span class="blindbox-arrow" aria-hidden="true">→</span>
          </button>
        </aside>
      </div>

      <div class="mood-strip">
        ${tabs.map(t => `<button class="mood-chip ${!q && state.mood === t.id ? 'active' : ''}" data-mood="${t.id}">${esc(t.label)}</button>`).join('')}
      </div>

      <div class="quick-grid" role="group" aria-label="专区快捷入口">
        ${quickGrid}
      </div>

      <div class="sec-head" style="margin-top:6px">
        <h2 class="sec-title">${ICONS.spark || ''} ${esc(secTitle)}</h2>
        <span class="sec-sub">${esc(secSub)}</span>
      </div>

      ${shownList.length ? `
        <div class="quiz-grid">
          ${shownList.map(item => renderBentoCard(item, done.has(item.id))).join('')}
        </div>` : `
        <div class="report-section" style="text-align:center;color:var(--ink-muted)">没有找到匹配的测验，换个关键词试试～</div>`}

      ${collapsible ? `
        <div style="text-align:center;margin-top:12px">
          <button class="btn-secondary" data-expand-mood="${state.mood}">${expanded ? '收起分区 ∧' : `展开全部（共 ${displayList.length} 套）∨`}</button>
        </div>` : ''}

      ${!q && state.mood === 'featured' ? `
        <div style="text-align:center;margin-top:12px">
          <button class="btn-secondary" data-mood="all">展开全部 ${QUIZZES.length} 套测验目录 →</button>
        </div>` : ''}
    `;
  }

  function renderBentoCard(item, isDone) {
    const engineTag = item.engine === 'swipe' ? '滑卡' : item.engine === 'visual' ? '图卡' : item.engine === 'scale' ? '量表' : '滑选';
    const cat = item.category || 'mbti';
    const subtitle = item.badge || item.guideIntro || '';
    const ps = typeof PERSONAS !== 'undefined' ? PERSONAS[item.avatarKey] : null;
    const img = ps && ps.img ? `<img class="quiz-tile-img" src="${ps.img}" alt="" loading="lazy" draggable="false" />` : `<span class="quiz-tile-icon" aria-hidden="true">${item.artifactEmoji || '✦'}</span>`;
    return `
      <button class="quiz-tile accent-${cat} ${isDone ? 'done' : ''}" data-open-quiz="${item.id}" aria-label="${esc(cleanTitle(item))}">
        ${isDone ? '<span class="done-dot" title="已观测"></span>' : ''}
        ${img}
        <div class="quiz-tile-body">
          <div class="quiz-tile-title">${esc(cleanTitle(item))}</div>
          <div class="quiz-tile-sub">${esc(subtitle)}</div>
          <div class="quiz-tile-meta"><span class="quiz-tile-count">${item.questions.length}题 · ${engineTag}</span></div>
        </div>
      </button>`;
  }

  /* =========================================================================
     VIEW 2: ASTROLOGY & EASTERN ALMANAC (星座四象 · 干支五行 · 节气 · 易经摇卦)
     ========================================================================= */
  function renderAstroTab() {
    setTheme('violet');
    window.AudioEngine.setBgmScene('voice');
    const a = state.astroInput;
    const prof = ASTRO.computeEasternProfile(a.year, a.month, a.day, a.shichen);
    const hex = state.activeHex || ASTRO.HEXAGRAMS[0];

    return `
      <div class="sec-head" style="margin-top:2px">
        <h2 class="sec-title">${ICONS.spark || ''} 星象历法与赛博易经</h2>
        <span class="sec-sub">星座四象 · 干支生肖五行 · 二十四节气 · 每日一卦</span>
      </div>

      <div class="astro-split">
        <section class="report-section" style="margin-bottom:0">
          <h3>生日星象 × 东方五行节气推演</h3>
          <div class="astro-input-grid">
            <div>
              <label class="muted">出生年份</label>
              <input id="astroYear" class="input-field" type="number" min="1940" max="2035" value="${a.year}" />
            </div>
            <div>
              <label class="muted">月份</label>
              <input id="astroMonth" class="input-field" type="number" min="1" max="12" value="${a.month}" />
            </div>
            <div>
              <label class="muted">日期（公历）</label>
              <input id="astroDay" class="input-field" type="number" min="1" max="31" value="${a.day}" />
            </div>
            <div>
              <label class="muted">出生时辰</label>
              <select id="astroShichen" class="input-field">
                ${ASTRO.SHICHEN.map(sc => `<option value="${sc.idx}" ${sc.idx === a.shichen ? 'selected' : ''}>${esc(sc.label)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="scene-box astro-zodiac-card">
            <div class="row-between" style="margin-bottom:4px">
              <strong style="font-size:16px;color:${prof.zodiac.color}">${esc(prof.zodiac.name)} · ${esc(prof.zodiac.el)}</strong>
              <span class="micro-badge highlight">${esc(prof.ganZhi)}年 · 属${esc(prof.animal)} · ${esc(prof.term.name)}</span>
            </div>
            <p class="sb" style="margin:4px 0 6px">${esc(prof.zodiac.desc)}</p>
            <div class="astro-retro-tip"><strong>水逆生存指南：</strong>${esc(prof.zodiac.retroTip)}</div>
          </div>

          <div class="chart-grid" style="align-items:center">
            <div>${window.ChartEngine.renderFiveElementsSVG(prof.wuxing)}</div>
            <div class="stack-sm">
              <div class="scene-box">
                <div class="st">节气意象 · ${esc(prof.term.name)}</div>
                <div class="sb">${esc(prof.term.trait)}</div>
              </div>
              <div class="scene-box">
                <div class="st">五行主能量 · ${esc(prof.dominant)}旺</div>
                <div class="sb">${esc(prof.dominantDesc)} ${esc(prof.balanceTip)}</div>
              </div>
            </div>
          </div>
        </section>

        <section class="report-section" style="margin-bottom:0">
          <h3>赛博易经 · 每日灵感摇卦</h3>
          <p class="muted" style="margin:0 0 8px">心里默念一件拿不准的事（可选填），点击起卦获取六爻现代决策启示。</p>
          <div style="display:flex;gap:8px;margin-bottom:10px">
            <input id="hexQuestionInput" class="input-field" placeholder="例如：这周要不要主动提加薪 / 换赛道？" value="${esc(state.hexQuestion)}" />
            <button class="btn-primary" id="btnDrawHex" style="flex-shrink:0">摇一卦</button>
          </div>

          <div class="hexagram-box">
            <div style="font-size:11px;letter-spacing:1.2px;color:#94A3B8">I-CHING HEXAGRAM · 六爻灵感签</div>
            <div class="hex-lines">
              ${hex.lines.map(l => l === 1 ? `<div class="hex-line"></div>` : `<div class="hex-line yin"><span></span><span></span><span></span></div>`).join('')}
            </div>
            <div style="font-size:21px;font-weight:900;margin-bottom:3px">${esc(hex.name)} · ${esc(hex.verdict)}</div>
            <div style="font-size:12px;color:#38BDF8;font-weight:750;margin-bottom:8px">${esc(hex.tag)}</div>
            <p style="margin:0 0 10px;font-size:12.8px;color:#E2E8F0;line-height:1.55;text-align:left">${esc(hex.modern)}</p>
            <div style="padding:8px 10px;border-radius:10px;background:rgba(255,255,255,0.08);font-size:12px;color:#FDE68A;text-align:left">
              <strong>今日行动签：</strong>${esc(hex.advice)}
            </div>
          </div>
          <p class="muted" style="margin:8px 0 0;text-align:center">仅供传统文化体验与自我觉察参考，理性决策由你掌舵。</p>
        </section>
      </div>`;
  }

  /* =========================================================================
     VIEW 3: PSYCHOLOGY & MBTI WIKI (心理科普馆)
     ========================================================================= */
  function renderWikiTab() {
    setTheme('mint');
    window.AudioEngine.setBgmScene('quiet');
    const q = (state.wikiSearch || '').trim().toLowerCase();
    const catCount = (cid) => cid === 'all' ? WIKI.items.length : WIKI.items.filter(x => x.cat === cid).length;
    let items = state.wikiCat === 'all' ? WIKI.items : WIKI.items.filter(x => x.cat === state.wikiCat);
    if (q) {
      items = WIKI.items.filter(x =>
        (x.title + ' ' + (x.enTitle || '') + ' ' + x.tag + ' ' + x.summary + ' ' + x.detail + ' ' + (x.origin || '')).toLowerCase().includes(q)
      );
    }
    return `
      <div class="sec-head" style="margin-top:2px">
        <h2 class="sec-title">${ICONS.spark || ''} 深度心理科普大典</h2>
        <span class="sec-sub">共 ${WIKI.items.length} 篇深度词条 · 理论溯源 · 生活切片 · 3 步反制心法</span>
      </div>
      <div class="cockpit-search-bar" style="margin:6px 0 10px">
        <span style="color:var(--ink-muted);display:grid;place-items:center">${ICONS.search || ''}</span>
        <input id="wikiSearchInput" type="search" aria-label="搜索心理科普词条" placeholder="搜索词条：八维 / 死循环 / 巴纳姆 / 依恋 / 高敏 / 拖延 / 多巴胺 / 熬夜..." value="${esc(state.wikiSearch)}" />
        ${state.wikiSearch ? `<button id="btnClearWikiSearch" style="font-size:16px;padding:0 6px;color:var(--ink-muted)">×</button>` : ''}
      </div>
      <div class="mood-strip">
        ${WIKI.categories.map(c => `<button class="mood-chip ${!q && state.wikiCat === c.id ? 'active' : ''}" data-wikicat="${c.id}">${esc(c.label)} (${catCount(c.id)})</button>`).join('')}
      </div>
      <div class="muted" style="font-size:11.8px;margin:2px 0 10px">
        ${q ? `关键词「${esc(state.wikiSearch)}」命中 ${items.length} 篇词条` : `当前展示 ${items.length} 篇深度词条 · 点击任意卡片展开完整深读`}
      </div>
      ${items.length ? `
        <div class="wiki-grid">
          ${items.map((item, idx) => {
            const open = state.wikiOpenId === item.id;
            const linkedQ = item.linkedQuiz ? QUIZZES.find(qz => qz.id === item.linkedQuiz) : null;
            return `
              <article class="wiki-card ${open ? 'is-open' : ''}">
                <button class="wiki-card-head" data-wiki-toggle="${item.id}" aria-expanded="${open ? 'true' : 'false'}">
                  <div class="row-between" style="margin-bottom:6px;gap:8px">
                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                      <span class="micro-badge highlight">${esc(item.tag)}</span>
                      ${item.readTime ? `<span class="muted" style="font-size:11px">${esc(item.readTime)}</span>` : ''}
                    </div>
                    <span class="muted" style="font-weight:750;color:${open ? 'var(--accent)' : 'var(--ink-muted)'}">${open ? '收起 ▲' : '展开深读 ▼'}</span>
                  </div>
                  <div style="font-size:15.5px;font-weight:850;margin-bottom:3px;color:var(--ink-primary);line-height:1.38">${esc(item.title)}</div>
                  ${item.enTitle ? `<div style="font-size:11px;font-family:var(--font-mono);color:var(--ink-muted);margin-bottom:5px">${esc(item.enTitle)}</div>` : ''}
                  <div style="font-size:12.8px;color:var(--ink-secondary);line-height:1.52">${esc(item.summary)}</div>
                </button>
                ${open ? `
                  <div class="wiki-article-body">
                    ${item.origin ? `
                      <div class="wiki-block">
                        <div class="wiki-block-title">✦ 理论来源与底层机制</div>
                        <p class="wiki-prose">${esc(item.origin)}</p>
                      </div>` : ''}
                    <div class="wiki-block">
                      <div class="wiki-block-title">✦ 深度拆解</div>
                      <p class="wiki-prose">${esc(item.detail)}</p>
                    </div>
                    ${item.scenarios && item.scenarios.length ? `
                      <div class="wiki-block">
                        <div class="wiki-block-title">✦ 真实生活切片</div>
                        <ul class="wiki-scenario-list">
                          ${item.scenarios.map(sc => `<li>${esc(sc)}</li>`).join('')}
                        </ul>
                      </div>` : ''}
                    ${item.myth ? `<div class="wiki-myth-box"><strong>常见避坑：</strong>${esc(item.myth)}</div>` : ''}
                    ${item.actions && item.actions.length ? `
                      <div class="wiki-block">
                        <div class="wiki-block-title">✦ 可落地反制心法</div>
                        <ol class="wiki-action-list">
                          ${item.actions.map(ac => `<li>${esc(ac)}</li>`).join('')}
                        </ol>
                      </div>` : (item.tip ? `<div class="w-tip">实用心法：${esc(item.tip)}</div>` : '')}
                    ${linkedQ ? `
                      <div class="wiki-quiz-bridge">
                        <div>
                          <div style="font-size:11px;font-weight:750;color:var(--ink-muted)">关联实测验证</div>
                          <div style="font-size:13.2px;font-weight:850;color:var(--ink-primary)">${esc(linkedQ.shortTitle || linkedQ.title)}</div>
                        </div>
                        <button class="btn-primary" data-open-quiz="${esc(linkedQ.id)}" style="padding:7px 14px;font-size:12.5px">立刻测一测 →</button>
                      </div>` : ''}
                    <div class="wiki-reader-foot">
                      ${idx > 0 ? `<button class="wiki-nav-btn" data-wiki-jump="${items[idx - 1].id}">← 上一篇</button>` : '<span></span>'}
                      <button class="wiki-copy-btn" data-wiki-copy="${item.id}">复制本篇笔记</button>
                      ${idx < items.length - 1 ? `<button class="wiki-nav-btn" data-wiki-jump="${items[idx + 1].id}">下一篇 →</button>` : '<span></span>'}
                    </div>
                  </div>` : ''}
              </article>`;
          }).join('')}
        </div>` : `
        <div class="report-section" style="text-align:center;color:var(--ink-muted)">没有找到匹配的科普词条，换个关键词试试～</div>`}
      <footer class="wiki-disclaimer" role="note" aria-label="科普免责声明">
        <strong>科普声明：</strong>测不准研究所心理科普馆全部词条仅供心理学通识科普与自我觉察参考，不构成任何专业医疗、临床评估或心理诊断建议；如您正经历持续的情绪困扰，请及时寻求持证心理咨询师或精神科医生帮助。
      </footer>
    `;
  }

  /* =========================================================================
     VIEW 4: ACOUSTIC LAB VOICE STUDIO (声纹实验室)
     ========================================================================= */
  function renderVoiceTab() {
    setTheme('violet');
    window.AudioEngine.setBgmScene('voice');
    const script = window.VoiceEngine.scripts[state.voiceScriptIdx % window.VoiceEngine.scripts.length];

    if (state.voiceSilentMode) {
      const qs = [
        { k: 0, t: '平时说话的基频音高更偏哪一端？', l: '低沉磁感 (~110Hz)', r: '清亮高透 (~260Hz)' },
        { k: 1, t: '语音条里的泛音质感更接近？', l: '温润雾面/天鹅绒', r: '干净清泉/玻璃感' },
        { k: 2, t: '表达时的语速与停顿节奏？', l: '慢条斯理有留白', r: '利落清晰干脆' },
        { k: 3, t: '轻声交谈时带气声的柔和度？', l: '清晰直率穿透', r: '轻柔气声治愈' }
      ];
      return `
        <div class="voice-studio-card">
          <div class="row-between" style="margin-bottom:10px">
            <span class="micro-badge highlight">听觉直觉标定（静音模式）</span>
            <button class="btn-secondary" id="btnToggleVoiceMode" style="padding:5px 11px;font-size:12px">切回麦克风实时采样</button>
          </div>
          <h2 style="margin:4px 0 4px;font-size:19px">手动标定 4 维声学特征</h2>
          <p class="muted" style="margin-bottom:12px">拖动 4 项声学滑块，生成专属黑胶声纹诊断与专业均衡器分析图。</p>
          <div class="sim-controls-grid" style="text-align:left;margin-bottom:14px">
            ${qs.map(q => `
              <div class="sim-control-card">
                <div class="sim-slider-top">
                  <span>${q.t}</span>
                  <span class="sim-val-pill">${state.voiceSilentAns[q.k]}</span>
                </div>
                <input class="sim-range voice-silent-range" data-vk="${q.k}" type="range" min="15" max="95" value="${state.voiceSilentAns[q.k]}" />
                <div class="row-between muted" style="font-size:11px;margin-top:5px"><span>${q.l}</span><span>${q.r}</span></div>
              </div>`).join('')}
          </div>
          <button class="btn-primary" id="btnFinishVoiceSilent" style="width:100%">生成黑胶声纹报告 →</button>
        </div>`;
    }

    return `
      <div class="voice-studio-card">
        <div class="hero-badge-row" style="justify-content:center">
          <span class="micro-badge highlight">纯本地 Web Audio FFT 实时分析</span>
          <span class="micro-badge">绝不上传录音</span>
        </div>
        <h2 style="margin:4px 0 4px;font-size:19.5px">声纹实验室 · 声音质感与人格鉴定</h2>
        <p class="muted" style="margin:0 0 8px">朗读 5 秒，浏览器本地实时测算你的基频(Hz)、泛音质心、语速活跃度与气声柔和度。</p>

        <div class="voice-script-box" id="voiceScriptText">${esc(script)}</div>
        <button class="muted" id="btnNextScript" style="font-weight:750;color:var(--accent)">↻ 换一句朗读台词</button>

        <canvas id="voiceCanvas" class="voice-wave-canvas" width="560" height="145"></canvas>

        <div class="telemetry-row">
          <div class="telemetry-cell"><div class="tk">实时基频 F0</div><div class="tv" id="telHz">-- Hz</div></div>
          <div class="telemetry-cell"><div class="tk">泛音质心</div><div class="tv" id="telCent">-- Hz</div></div>
          <div class="telemetry-cell"><div class="tk">语速活跃</div><div class="tv" id="telCad">-- %</div></div>
          <div class="telemetry-cell"><div class="tk">气息柔和</div><div class="tv" id="telWarm">-- %</div></div>
        </div>

        <div id="voiceStatus" class="muted" style="min-height:20px;margin-bottom:6px">声学传感器就绪 · 点击下方按钮开始 5 秒采样</div>
        <button class="voice-mic-btn" id="btnStartVoice">开始<br>采样 5s</button>

        <div style="margin-top:10px">
          <button class="btn-secondary" id="btnToggleVoiceMode">此刻在安静场合？切为听觉直觉模式 →</button>
        </div>
      </div>`;
  }

  /* =========================================================================
     VIEW 5: LAB SANCTUARY (现实推演 · 声纹实验 · 双人互考 三舱整合)
     ========================================================================= */
  function renderLabTab() {
    setTheme('amber');
    window.AudioEngine.setBgmScene('daylight');
    const subs = [
      { id: 'sim', label: '现实推演', note: `${SIMS.length} 大驾驶舱` },
      { id: 'voice', label: '声纹实验', note: '本地 FFT / 听觉标定' },
      { id: 'social', label: '双人互考', note: '默契出题 · 合盘' }
    ];
    return `
      <div class="sec-head" style="margin-top:2px">
        <h2 class="sec-title">${ICONS.spark || ''} 测不准实验室</h2>
        <span class="sec-sub">现实推演 · 声纹实验 · 双人互考</span>
      </div>
      <div class="lab-subtabs" role="tablist" aria-label="实验室子舱">
        ${subs.map(s => `
          <button class="lab-subtab ${state.labSub === s.id ? 'active' : ''}" data-lab-sub="${s.id}" role="tab" aria-selected="${state.labSub === s.id}">
            <span class="lab-subtab-label">${s.label}</span>
            <span class="lab-subtab-note">${s.note}</span>
          </button>`).join('')}
      </div>
      ${state.labSub === 'sim' ? renderSimTab() : state.labSub === 'voice' ? renderVoiceTab() : renderSocialTab()}
      <p class="muted" style="text-align:center;margin:10px 0 4px">测不准研究所 · 仅供自我觉察与交流娱乐参考，不构成专业心理或医疗诊断。</p>`;
  }

  function renderSimTab() {
    return `
      <div class="card-grid-2" style="margin-top:12px">
        ${SIMS.map(s => `
          <button class="feature-card" data-open-sim="${s.id}">
            <div class="row-between">
              <span class="micro-badge highlight">${esc(s.badge)}</span>
              <span style="font-size:20px">${s.artifactEmoji}</span>
            </div>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.desc)}</p>
          </button>`).join('')}
      </div>`;
  }

  function renderSimGaugeInner(sim, res) {
    const maxVal = sim.id === 'sim-partner-prob' ? 50 : 100;
    return `
      <div style="font-size:11px;letter-spacing:1px;opacity:0.7;font-weight:750;margin-bottom:4px">REAL-TIME COCKPIT · 实时推演</div>
      ${window.ChartEngine.renderGaugeSVG(res.score, maxVal, res.unit, res.tier)}
      <p style="margin:6px 0 12px;font-size:12.5px;opacity:0.9;line-height:1.5;text-align:left">${esc(res.quote)}</p>
      <div class="guide-meta-grid" style="margin:0 0 12px">
        ${res.metrics.map(m => `
          <div class="guide-meta-item" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14)">
            <div class="k" style="color:rgba(255,255,255,0.72)">${esc(m.k)}</div>
            <div class="v" style="color:#FFF">${esc(m.v)}</div>
          </div>`).join('')}
      </div>
      <button class="btn-primary" id="btnLockSimReport" style="width:100%">锁定推演诊断并生成票根 →</button>`;
  }

  function renderSimRunner() {
    const sim = state.activeSim;
    setTheme(sim.theme || 'amber');
    const res = sim.evaluate(state.simVals);
    return `
      <div class="back-row">
        <button class="back-btn" id="btnBackToTab">← 返回模拟器</button>
        <span class="muted">${esc(sim.shortTitle)}</span>
      </div>
      <div class="sim-cockpit-grid">
        <div class="sim-gauge-panel" id="simGaugePanel">
          ${renderSimGaugeInner(sim, res)}
        </div>
        <div class="sim-controls-grid">
          ${sim.sliders.map(sl => `
            <div class="sim-control-card">
              <div class="sim-slider-top">
                <span>${esc(sl.label)}</span>
                <span class="sim-val-pill" id="simVal_${sl.key}">${state.simVals[sl.key]}${sl.unit}</span>
              </div>
              <input class="sim-range sim-live-input" data-skey="${sl.key}" data-unit="${sl.unit}" type="range" min="${sl.min}" max="${sl.max}" step="${sl.step}" value="${state.simVals[sl.key]}" />
            </div>`).join('')}
        </div>
      </div>`;
  }

  /* =========================================================================
     VIEW 6: SOCIAL LAB (双人局)
     ========================================================================= */
  function renderSocialTab() {
    setTheme('coral');
    window.AudioEngine.setBgmScene('daylight');
    return `
      <div class="card-grid-2" style="margin-top:12px;margin-bottom:14px">
        ${SOCIAL_TPLS.map(t => `
          <button class="feature-card" data-open-social-tpl="${t.id}">
            <div style="font-size:22px">${t.emoji}</div>
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.subtitle)}（${t.questions.length}题可改写）</p>
          </button>`).join('')}
      </div>

      <div class="sec-head">
        <h2 class="sec-title">好友盲评 & 双人合盘</h2>
      </div>
      <div class="dim-card-grid">
        <div class="report-section" style="margin-bottom:0">
          <h3>发起「好友盲评版 MBTI」</h3>
          <p class="muted" style="margin:0 0 12px">发给朋友凭印象选 8 题，立刻看到「你以为的自己 vs TA 眼中的你」反差雷达。</p>
          <div class="hero-actions">
            <button class="btn-primary" id="btnCopyBlindLink">复制我的盲评链接</button>
            <button class="btn-secondary" data-open-quiz="mbti-blind">直接体验</button>
          </div>
        </div>
        <div class="report-section" style="margin-bottom:0">
          <h3>一键体验「双人合盘对比」</h3>
          <p class="muted" style="margin:0 0 12px">与默认示例观测员 <strong>${esc(CFG.defaultProfile.nick)} (${CFG.defaultProfile.mbti})</strong> 试跑双人叠图雷达。</p>
          <button class="btn-secondary" id="btnDemoCompare">与 ${esc(CFG.defaultProfile.nick)} 试跑合盘 →</button>
        </div>
      </div>`;
  }

  function renderSocialEditor() {
    const d = state.socialDraft;
    return `
      <div class="back-row">
        <button class="back-btn" id="btnBackToTab">← 返回双人局</button>
        <span class="muted">可自由修改题干与你的标准答案</span>
      </div>
      <div class="report-shell">
        <div class="report-section">
          <label class="muted" style="display:block;margin-bottom:4px">问卷标题</label>
          <input id="socTitleInput" class="input-field" value="${esc(d.title)}" style="margin-bottom:10px" />
          <label class="muted" style="display:block;margin-bottom:4px">出题人昵称</label>
          <input id="socAuthorInput" class="input-field" value="${esc(d.author)}" />
        </div>
        ${d.questions.map((item, qi) => `
          <div class="report-section">
            <div class="row-between" style="margin-bottom:8px">
              <span class="micro-badge highlight">第 ${qi + 1} 题</span>
              <span class="muted">点选你的真实答案</span>
            </div>
            <input class="input-field soc-q-input" data-qi="${qi}" value="${esc(item.q)}" style="margin-bottom:8px" />
            <div class="stack-sm">
              ${item.opts.map((o, oi) => `
                <button class="list-opt-btn soc-ans-btn ${item.ans === oi ? 'selected' : ''}" data-qi="${qi}" data-oi="${oi}">
                  <span>${String.fromCharCode(65 + oi)}. ${esc(o)}</span>
                  <span>${item.ans === oi ? '✓ 我的答案' : ''}</span>
                </button>`).join('')}
            </div>
          </div>`).join('')}
        <button class="btn-primary" id="btnGenChallengeLink" style="width:100%">生成专属互考链接发给 TA →</button>
      </div>`;
  }

  function renderSocialPlay() {
    const p = state.socialPlay;
    if (!p || !Array.isArray(p.questions) || !p.questions.length) {
      return `
        <div class="report-shell">
          <div class="back-row">
            <button class="back-btn" id="btnBackToTab">← 回到首页</button>
          </div>
          <div class="report-section" style="text-align:center">
            <h3>该双人互考链接已失效</h3>
            <p class="muted" style="margin-top:6px">链接参数不完整或已损坏，请让好友重新生成分享链接，或前往「双人局」发起新挑战。</p>
          </div>
        </div>`;
    }
    const allAnswered = state.socialPlayAns.length === p.questions.length && !state.socialPlayAns.includes(undefined);
    let scoreHtml = '';
    if (p.finished) {
      let hit = 0;
      p.questions.forEach((q, i) => { if (state.socialPlayAns[i] === q.ans) hit++; });
      const pct = Math.round((hit / p.questions.length) * 100);
      scoreHtml = `
        <div class="report-hero">
          <div class="report-kicker">${esc(p.author)} 发来的默契大考</div>
          <div class="report-name">默契度 ${pct}%（答对 ${hit}/${p.questions.length} 题）</div>
          <p class="report-quote">${pct >= 80 ? '灵魂同步级选手，连小习惯都拿捏得死死的！' : pct >= 50 ? '很有默契，剩下那几道反差题刚好适合今晚拿来聊聊～' : '原来彼此还有这么多隐藏盲区，快把结果截图发给 TA！'}</p>
        </div>`;
    }
    return `
      <div class="report-shell">
        <div class="back-row">
          <button class="back-btn" id="btnBackToTab">← 回到首页</button>
          <span class="muted">来自 ${esc(p.author)} 的问卷</span>
        </div>
        ${scoreHtml}
        <div class="report-section">
          <h3>${esc(p.title)}</h3>
          ${p.questions.map((item, qi) => `
            <div style="margin-bottom:14px">
              <div style="font-weight:750;margin-bottom:7px">${qi + 1}. ${esc(item.q)}</div>
              <div class="stack-sm">
                ${item.opts.map((o, oi) => {
                  const picked = state.socialPlayAns[qi] === oi;
                  const isRight = p.finished && item.ans === oi;
                  return `<button class="list-opt-btn soc-play-opt ${picked ? 'selected' : ''}" data-qi="${qi}" data-oi="${oi}">
                    <span>${esc(o)}</span>
                    <span>${isRight ? '★ TA的答案' : (picked ? '已选' : '')}</span>
                  </button>`;
                }).join('')}
              </div>
            </div>`).join('')}
          ${!p.finished ? `<button class="btn-primary" id="btnSubmitSocialPlay" style="width:100%" ${allAnswered ? '' : 'disabled'}>交卷看默契分 →</button>` : ''}
        </div>
      </div>`;
  }

  /* =========================================================================
     VIEW 7: LUMI'S TERRARIUM (我的)
     ========================================================================= */
  function renderRoomTab() {
    setTheme('blue');
    window.AudioEngine.setBgmScene('terrarium');
    const uniqueArtifacts = [];
    const seen = new Set();
    state.history.forEach(h => {
      if (!seen.has(h.quizId)) { seen.add(h.quizId); uniqueArtifacts.push(h); }
    });
    const topAvatar = (state.history[0] && state.history[0].avatarKey) || CFG.defaultProfile.avatarKey;
    const synth = window.ScoringEngine.synthesizeCrossTests(state.history);

    return `
      <div class="sec-head" style="margin-top:2px">
        <h2 class="sec-title">${ICONS.spark || ''} 我的</h2>
        <span class="sec-sub">微光观测缸 · 三联身份护照 · 收集进度墙</span>
      </div>
      <div class="terrarium-desktop-grid">
        <div>
          <section class="terrarium-stage">
            <div class="row-between" style="margin-bottom:8px">
              <span class="micro-badge highlight" style="gap:5px">${ICONS.lumiDot || ''} ${esc(state.nick)} 的微光观测缸</span>
              <span class="muted">已点亮 ${uniqueArtifacts.length} 件物件</span>
            </div>
            <div class="terrarium-canvas-wrap">
              <div class="lumi-hero-stage" id="roomLumiBtn" style="width:118px;height:118px">
                <div class="lumi-float">${window.LumiIP.renderSVG(topAvatar, 114)}</div>
              </div>
              <div class="cockpit-lumi-tip" style="width:100%;justify-content:center;margin-top:6px">
                <span id="roomLumiLine">${esc(synth.unlocked ? `我记住了你的 ${synth.comboNames}，戳我听听我的悄悄话～` : '完成任意测验，这只玻璃缸就会亮起属于你的第一件微光物件。')}</span>
              </div>
              <div class="artifact-shelf">
                ${uniqueArtifacts.length
                  ? uniqueArtifacts.map(a => `<span class="artifact-pill">${a.artifactEmoji} ${esc(a.artifactName)}</span>`).join('')
                  : `<span class="artifact-pill" style="opacity:0.65">望远镜（待点亮）</span><span class="artifact-pill" style="opacity:0.65">声纹黑胶（待点亮）</span><span class="artifact-pill" style="opacity:0.65">心动贝壳（待点亮）</span>`}
              </div>
            </div>
          </section>

          <section class="report-section">
            <div class="row-between" style="margin-bottom:8px">
              <h3 style="margin:0">跨题库 A ↔ B ↔ C 关联星图</h3>
              <span class="muted">48 组关联边 · 12 组黄金三角 · 点击节点直达</span>
            </div>
            ${(() => {
              const graph = CORR ? CORR.buildCorrelationGraph(state.history, QUIZZES) : null;
              if (!graph) return window.ChartEngine.renderStarMapSVG(uniqueArtifacts);
              return `
                ${CORR.renderCorrelationGraphSVG(graph)}
                ${graph.triangles && graph.triangles.length ? `
                  <div class="corr-card-list" style="margin:10px 0 8px">
                    ${graph.triangles.map(t => `
                      <div class="corr-triangle-card">
                        <div class="corr-tri-badge">✦ ${esc(t.badge)}</div>
                        <div class="corr-formula" style="margin:4px 0 6px">
                          ${t.names.map((nm, idx) => `<span class="corr-chip tri-chip">${esc(nm)}</span>${idx < t.names.length - 1 ? '<span class="corr-arrow">×</span>' : ''}`).join('')}
                        </div>
                        <div class="tri-title">${esc(t.title)}</div>
                        <div class="muted" style="color:var(--ink-secondary);line-height:1.55">${esc(t.body)}</div>
                      </div>`).join('')}
                  </div>` : (graph.almostTriangle ? `
                  <div class="corr-tri-hint">
                    <span>✦ 已完成 2/3「${esc(graph.almostTriangle.title)}」</span>
                    <button class="muted tri-unlock-btn" data-open-quiz="${esc(graph.almostTriangle.missingId)}">再测「${esc(graph.almostTriangle.missingTitle)}」解锁三角合批 →</button>
                  </div>` : '')}
                ${graph.insights.length ? `
                  <div class="corr-card-list" style="margin:10px 0 12px">
                    ${graph.insights.map(ins => `
                      <div class="corr-card">
                        <div class="corr-formula">
                          <span class="corr-chip">${esc(ins.aName)}</span>
                          <span class="corr-arrow">×</span>
                          <span class="corr-chip">${esc(ins.bName)}</span>
                          <span class="corr-arrow">→</span>
                          <span style="color:var(--ink-primary)">${esc(ins.cTitle)}</span>
                        </div>
                        <div class="muted" style="color:var(--ink-secondary);line-height:1.5">${esc(ins.cBody)}</div>
                      </div>`).join('')}
                  </div>` : `<p class="guide-prose" style="margin:10px 0 12px">${esc(synth.body)}</p>`}
              `;
            })()}
            <button class="btn-primary" id="btnGenPassport" style="width:100%">生成「全维人格护照名片」长图 →</button>
            <div id="passportPreviewWrap"></div>
          </section>
        </div>

        <div>
          <section class="report-section">
            <h3>观测者昵称</h3>
            <div style="display:flex;gap:8px">
              <input id="nickInput" class="input-field" value="${esc(state.nick)}" placeholder="输入你的昵称" />
              <button class="btn-secondary" id="btnSaveNick" style="flex-shrink:0">保存</button>
            </div>
          </section>

          <section class="report-section">
            <div class="row-between" style="margin-bottom:10px">
              <h3 style="margin:0">人格时间线（成长与流动）</h3>
              <span class="muted">共 ${state.history.length} 次记录</span>
            </div>
            ${state.history.length ? state.history.slice(0, 10).map(h => `
              <div class="timeline-item">
                <div class="row-between">
                  <strong style="font-size:13.5px">${h.artifactEmoji} ${esc(h.resultName)}</strong>
                  <span class="muted">${esc(h.date)}</span>
                </div>
                <div class="muted" style="margin-top:2px">${esc(h.quizTitle)}</div>
              </div>`).join('')
              : `<p class="muted">还没有观测记录，去测验馆挑一个最感兴趣的开始吧。</p>`}
          </section>

          <section class="report-section">
            <h3>本地数据备份</h3>
            <div class="hero-actions">
              <button class="btn-secondary" id="btnExportJson">导出 JSON 档案</button>
              <button class="btn-secondary" id="btnImportJson">导入恢复档案</button>
              <input id="importJsonFile" type="file" accept=".json,application/json" style="display:none" aria-hidden="true" tabindex="-1" />
              <button class="btn-secondary" id="btnClearHistory" style="color:var(--coral)">清空本地记录</button>
            </div>
          </section>
        </div>
      </div>

      ${renderCollectionWall()}

      <section class="report-section" style="margin-top:12px">
        <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap">
          <h3 style="margin:0">三联身份卡</h3>
          <span class="muted">MBTI × 星座 × 生肖 · 三重观测样本</span>
        </div>
        ${(() => {
          const SIGNS = window.UNSURE_ZODIAC_SIGNS || [];
          const ANIMALS = window.UNSURE_SHENGXIAO || [];
          const sign = (typeof ASTRO !== 'undefined' && ASTRO.getZodiac) ? ASTRO.getZodiac(state.astroInput.month, state.astroInput.day) : null;
          const signFull = sign ? SIGNS.find(s => s.id === sign.id) : null;
          const aIdx = shengxiaoIndexForYear(state.astroInput.year);
          const animal = ANIMALS[aIdx] || null;
          const mbtiEntry = state.history.find(h => /mbti/i.test(h.quizId || ''));
          const mbtiCode = mbtiEntry ? mbtiEntry.resultName : CFG.defaultProfile.mbti;
          const claims = state.triClaims;
          return `
          <div class="triple-identity-grid">
            <div class="triple-card">
              <div class="triple-card-kicker">MBTI 人格</div>
              <div class="triple-card-main">${esc(mbtiCode)}</div>
              <div class="muted" style="font-size:11.5px">${mbtiEntry ? '来自你的观测记录' : '默认示例 · 完成 MBTI 测验后自动同步'}</div>
              <button class="btn-secondary btn-tri-claim ${claims.mbti ? 'claimed' : ''}" data-tri-claim="mbti" ${claims.mbti ? 'disabled' : ''} style="width:100%;margin-top:8px">${claims.mbti ? '✓ 已领取' : '领取人格徽章'}</button>
            </div>
            ${signFull ? `
            <div class="triple-card" style="--zc:${signFull.color}">
              <div class="triple-card-kicker">星座</div>
              <div class="triple-card-row">
                <img src="${signFull.img}" alt="${esc(signFull.name)}徽章" width="72" height="96" loading="lazy" />
                <div>
                  <div class="triple-card-main" style="color:${signFull.color}">${signFull.symbol} ${esc(signFull.name)}</div>
                  <div class="muted" style="font-size:11.5px">${esc(signFull.element)} · ${esc(signFull.dates)}</div>
                </div>
              </div>
              <button class="btn-secondary btn-tri-claim ${claims.zodiac ? 'claimed' : ''}" data-tri-claim="zodiac" ${claims.zodiac ? 'disabled' : ''} style="width:100%;margin-top:8px">${claims.zodiac ? '✓ 已领取' : '领取星座徽章'}</button>
            </div>` : ''}
            ${animal ? `
            <div class="triple-card" style="--zc:#D97706">
              <div class="triple-card-kicker">生肖</div>
              <div class="triple-card-row">
                <img src="${animal.img}" alt="${esc(animal.name)}生肖" width="72" height="96" loading="lazy" />
                <div>
                  <div class="triple-card-main" style="color:#D97706">${animal.emoji} ${esc(animal.name)}生肖</div>
                  <div class="muted" style="font-size:11.5px">${esc(animal.branch)}支 · ${esc(animal.wuxing)}行 · ${state.astroInput.year} 年</div>
                </div>
              </div>
              <button class="btn-secondary btn-tri-claim ${claims.shengxiao ? 'claimed' : ''}" data-tri-claim="shengxiao" ${claims.shengxiao ? 'disabled' : ''} style="width:100%;margin-top:8px">${claims.shengxiao ? '✓ 已领取' : '领取生肖徽章'}</button>
            </div>` : ''}
          </div>
          ${claims.mbti && claims.zodiac && claims.shengxiao ? `
          <div class="fusion-egg" role="status">
            <span class="fusion-egg-badge">✦ 三重观测样本已封存</span>
            <p>「<strong>${esc(state.nick)}</strong>」的跨维度档案：<strong>${esc(mbtiCode)}</strong> × <strong>${esc(signFull ? signFull.name : '')}</strong> × <strong>${esc(animal ? animal.name : '')}生肖</strong>。测不准研究所认证：人格、星辰与图腾三重观测已合流，微光缸为你点亮第 ${uniqueArtifacts.length + 3} 件融合标本。</p>
          </div>` : `<p class="muted" style="margin:10px 0 0">集齐三枚徽章，解锁跨维度融合彩蛋。</p>`}
        `;})()}
      </section>

      <section class="report-section" style="margin-top:12px">
        <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap">
          <h3 style="margin:0">特质拼图</h3>
          <span class="muted">已点亮 ${(() => { const pz = buildTraitPuzzle(); return pz.filter(c => c.lit).length; })()} / 8 核心特质</span>
        </div>
        <div class="puzzle-grid">
          ${buildTraitPuzzle().map(c => `
            <button class="puzzle-cell ${c.lit ? 'lit' : ''}" data-puzzle-quiz="${c.lit ? '' : (c.quiz || '')}" data-puzzle-tab="${c.lit ? '' : (c.tab || '')}" aria-label="${esc(c.label)}${c.lit ? '已点亮' : '未点亮，点击去测'}">
              <span class="puzzle-cell-icon" aria-hidden="true">${c.icon}</span>
              <span class="puzzle-cell-label">${esc(c.label)}</span>
              <span class="puzzle-cell-state">${c.lit ? '✓ 已点亮' : '待点亮'}</span>
            </button>`).join('')}
        </div>
        <p class="muted" style="margin:8px 0 0;font-size:12px">点亮全部 8 块拼图，解锁你的完整人格拼图档案。</p>
      </section>

      <section class="report-section" style="margin-top:12px">
        <h3>零后端双人配对码</h3>
        <p class="muted" style="margin:0 0 10px">把你已测的核心维度压缩成 8 位配对码发给 TA；输入 TA 的码，纯本地实时生成契合度报告与双人海报——全程不经任何服务器。</p>
        <div class="pair-code-row">
          <div class="pair-code-mine">
            <span class="muted">我的配对码</span>
            <strong id="myPairCode">${generatePairCode()}</strong>
            <button class="btn-secondary" id="btnCopyPairCode" style="padding:6px 12px;font-size:12px">复制我的码</button>
          </div>
          <div class="pair-code-input-row">
            <input id="pairCodeInput" class="input-field" maxlength="8" placeholder="输入 TA 的 8 位配对码" value="${esc(state.pairCodeInput || '')}" style="flex:1;min-width:150px" />
            <button class="btn-primary" id="btnDecodePair" style="flex-shrink:0">生成契合度报告 →</button>
          </div>
        </div>
        <div id="pairResultWrap">${state.pairResult ? renderPairReport(state.pairResult) : ''}</div>
      </section>

      <section class="report-section" style="margin-top:12px">
        <div class="row-between" style="margin-bottom:8px;flex-wrap:wrap">
          <h3 style="margin:0">我的相处说明书</h3>
          <span class="muted">MBTI × 星座 × 生肖 · 自动汇总</span>
        </div>
        <p class="muted" style="margin:0 0 10px">基于你的已测数据与本命星座/生肖，自动生成「黄金法则 / 隐秘雷区 / 最佳充电方式」，一键出 1080×1440 海报。</p>
        <button class="btn-primary" id="btnGenManual" style="width:100%">一键生成「我的相处说明书」海报 →</button>
        <div id="manualPosterWrap"></div>
      </section>

      <section class="report-section" style="margin-top:12px">
        <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap">
          <div>
            <h3 style="margin:0">30 位原创立绘收藏图鉴（MBTI · 九型 · 灵魂动物）</h3>
            <div class="muted">点击任意角色卡，查看专属道具、能量四维与跨题库关联测验</div>
          </div>
          <span class="micro-badge highlight">共 ${PERSONA_LIST.length} 位原创形象</span>
        </div>
        <div class="mood-strip" style="padding-bottom:8px">
          ${[
            { id: 'all', label: `全部 ${PERSONA_LIST.length} 位` },
            { id: 'NT', label: '紫人智识 (NT)' },
            { id: 'NF', label: '绿人理想 (NF)' },
            { id: 'SJ', label: '蓝人守护 (SJ)' },
            { id: 'SP', label: '黄人探险 (SP)' },
            { id: 'ENNEA', label: '九型动机 (9)' },
            { id: 'ANIMAL', label: '灵魂动物 (5)' }
          ].map(g => `<button class="mood-chip ${state.personaGuild === g.id ? 'active' : ''}" data-pguild="${g.id}">${g.label}</button>`).join('')}
        </div>
        <div class="persona-gallery-grid">
          ${PERSONA_LIST.filter(ps => state.personaGuild === 'all' || ps.guild === state.personaGuild).map(ps => `
            <button class="persona-tile" data-open-persona="${ps.code}">
              <div class="persona-tile-img">
                <img src="${ps.img}" alt="${esc(ps.title)}" loading="lazy" />
                <span class="persona-tile-code" style="color:${ps.accent}">${esc(ps.displayBadge || ps.code)}</span>
              </div>
              <div class="persona-tile-body">
                <div class="persona-tile-title">${esc(ps.title)}</div>
                <div class="persona-tile-nick">${esc(ps.nickname)}</div>
              </div>
            </button>`).join('')}
        </div>
      </section>`;
  }

  function renderPersonaDetailView() {
    const ps = state.activePersona;
    if (!ps) return renderRoomTab();
    setTheme(ps.guild === 'NF' ? 'mint' : ps.guild === 'SP' ? 'amber' : 'blue');
    const linked = (ps.linkedQuizzes || []).map(id => QUIZZES.find(q => q.id === id)).filter(Boolean);
    return `
      <div class="report-shell">
        <div class="back-row">
          <button class="back-btn" id="btnBackToTab">← 返回图鉴</button>
          <button class="btn-primary" data-open-quiz="${esc(ps.sourceQuizId || 'mbti-deep')}" style="padding:7px 14px;font-size:12.5px">测测我是不是 ${esc(ps.displayBadge || ps.code)} →</button>
        </div>

        <section class="persona-magazine-hero" style="background:${ps.bgSoft}">
          <div class="persona-portrait-col">
            <div class="persona-portrait-frame">
              <img src="${ps.img}" alt="${esc(ps.code + ' ' + ps.title)}" />
              <span class="persona-guild-pill" style="color:${ps.accent}">${esc(ps.displayBadge || (ps.guildName + ' · ' + ps.code))}</span>
              <span class="persona-nick-bar">${esc(ps.nickname)}</span>
            </div>
          </div>
          <div class="persona-meta-col">
            <div class="report-kicker" style="color:${ps.accent}">${esc(ps.guildName)} · 20–35 当代人物志</div>
            <h1 class="report-name" style="margin:2px 0 6px;font-size:23px">${esc(ps.series ? ps.title : (ps.code + ' · ' + ps.title))}</h1>
            <p class="report-quote" style="margin:0 0 8px;max-width:none">“${esc(ps.tagline)}”</p>
            <div class="prop-pill-row">
              ${ps.props.map(pr => `<span class="prop-pill">✦ ${esc(pr)}</span>`).join('')}
            </div>
            <div class="vitals-grid">
              ${ps.vitals.map(v => `
                <div class="vital-row">
                  <div class="vital-top">
                    <span>${esc(v.label)}</span>
                    <span style="color:${ps.accent};font-family:var(--font-mono)">${v.pct}%</span>
                  </div>
                  <div class="vital-bar"><div class="vital-fill" style="width:${v.pct}%;background:${ps.accent}"></div></div>
                  <div class="muted" style="font-size:10.8px">${esc(v.note)}</div>
                </div>`).join('')}
            </div>
          </div>
        </section>

        <section class="report-section">
          <h3>${esc(ps.stackTitle || '荣格认知功能四阶齿轮')}</h3>
          <div class="cog-stack-grid">
            ${ps.stack.map(st => `
              <div class="cog-card">
                <div class="row-between" style="margin-bottom:5px">
                  <span class="cog-code" style="background:${ps.accent}18;color:${ps.accent}">${st.fn}</span>
                  <strong style="font-size:12px;font-family:var(--font-mono);color:${ps.accent}">${st.pct}%</strong>
                </div>
                <div class="dim-mini-bar" style="margin:4px 0 5px"><div class="dim-mini-fill" style="width:${st.pct}%;background:${ps.accent}"></div></div>
                <div class="muted" style="font-size:11.2px;color:var(--ink-secondary)">${esc(st.name)}</div>
              </div>`).join('')}
          </div>
        </section>

        <section class="report-section">
          <div class="row-between" style="margin-bottom:8px">
            <h3 style="margin:0">灵魂共振搭档</h3>
            <span class="muted">点击切换查看搭档立绘</span>
          </div>
          <div class="next-link-strip">
            ${(ps.bestPairs || []).map(code => {
              const bp = PERSONAS[code];
              if (!bp) return '';
              return `<button class="next-link-card" data-open-persona="${code}" style="display:flex;align-items:center;gap:10px">
                <img src="${bp.img}" alt="${esc(bp.title)}" style="width:46px;height:60px;object-fit:cover;border-radius:10px;flex-shrink:0" />
                <div>
                  <div style="font-size:13px;font-weight:850;color:${bp.accent}">${esc(bp.displayBadge ? (bp.displayBadge + ' · ' + bp.title) : (bp.code + ' · ' + bp.title))}</div>
                  <div class="muted">${esc(bp.nickname)}</div>
                </div>
              </button>`;
            }).join('')}
          </div>
        </section>

        ${linked.length ? `
          <section class="report-section">
            <h3>最适合 ${ps.code} 交叉印证的 3 套关联测验</h3>
            <div class="corr-next-grid">
              ${linked.map(lq => `
                <button class="corr-next-card" data-open-quiz="${lq.id}">
                  <span class="micro-badge highlight" style="align-self:flex-start">${esc(lq.categoryLabel)}</span>
                  <div style="font-size:13.5px;font-weight:850">${esc(cleanTitle(lq))}</div>
                  <div class="muted">${lq.questions.length}题 · 解锁与 ${ps.code} 的深度合批</div>
                </button>`).join('')}
            </div>
          </section>` : ''}
      </div>`;
  }

  /* =========================================================================
     VIEW 8: GUIDE PAGE & ACTIVE QUIZ STAGE
     ========================================================================= */
  function renderGuidePage() {
    const q = state.activeQuiz;
    setTheme(q.theme || 'blue');
    window.AudioEngine.setBgmScene(q.category === 'scale' ? 'quiet' : 'daylight');
    const engineName = q.engine === 'swipe' ? '左右直觉滑卡' : q.engine === 'visual' ? '图文直觉多选' : q.engine === 'scale' ? '静默自评量表' : '5点连续光带滑选';
    const previewChart = q.chartType === 'quadrant_spectrum'
      ? window.ChartEngine.renderQuadrantSVG(68, 64, q.quadrantCfg)
      : window.ChartEngine.renderRadarSVG(q.dims, q.dims.map((_, i) => 55 + ((i * 13) % 32)), { size: 175 });

    return `
      <div class="back-row">
        <button class="back-btn" id="btnBackToTab">← 返回测验馆</button>
        <span class="micro-badge highlight">${esc(q.categoryLabel)}</span>
      </div>
      <div class="guide-card">
        <div style="text-align:center">
          <div style="width:76px;margin:0 auto 4px">${window.LumiIP.renderSVG(q.avatarKey, 76)}</div>
          <h1 style="margin:0 0 4px;font-size:20px;font-weight:900">${esc(q.title)}</h1>
          <div class="muted">完成后点亮微光缸物件：${q.artifactEmoji} ${esc(q.artifactName)}</div>
        </div>

        <div class="guide-preview-box">
          <div class="muted" style="margin-bottom:4px;font-weight:700">结果可视化预览（${q.chartType === 'quadrant_spectrum' ? '二维象限 + 双向光谱' : '多维雷达 + 双向光谱'}）</div>
          ${previewChart}
        </div>

        <div class="guide-meta-grid">
          <div class="guide-meta-item"><div class="k">测验题量</div><div class="v">${q.questions.length} 题</div></div>
          <div class="guide-meta-item"><div class="k">预计耗时</div><div class="v">${esc(q.duration)}</div></div>
          <div class="guide-meta-item"><div class="k">交互方式</div><div class="v">${engineName}</div></div>
        </div>

        <p class="guide-prose">${esc(q.guideIntro)}</p>
        <div class="guide-tips" style="display:flex;align-items:flex-start;gap:7px">
          <span style="flex-shrink:0;margin-top:2px">${ICONS.lumiDot || ''}</span>
          <span><strong>作答建议：</strong>${esc(q.guideTip)}</span>
        </div>

        <button class="btn-primary" id="btnStartQuiz" style="width:100%;height:48px;font-size:15px">开始本次观测 →</button>
      </div>`;
  }

  function renderQuizStage() {
    const q = state.activeQuiz;
    if (!q || !Array.isArray(q.questions) || !q.questions.length) return '';
    const total = q.questions.length;
    const idx = Math.max(0, Math.min(total - 1, Number(state.qIndex) || 0));
    state.qIndex = idx;
    const item = q.questions[idx];
    if (!item) return '';
    const pct = Math.round(((idx + 1) / total) * 100);
    const curAns = state.answers[idx];
    const isLast = idx === total - 1;
    const dimLabel = (item.dim != null && q.dims[item.dim]) ? q.dims[item.dim].name : q.categoryLabel;

    let bodyHtml = '';
    if (q.engine === 'likert') {
      const labels = ['很不符合', '不太符合', '中立', '比较符合', '非常符合'];
      bodyHtml = `
        <div class="likert-track-box" id="likertTrack">
          <div class="likert-poles"><span>← 很不符合</span><span>非常符合 →</span></div>
          <div class="likert-nodes">
            ${[1, 2, 3, 4, 5].map(v => `
              <div class="likert-node ${curAns === v ? 'active' : ''}" data-lv="${v}">
                <div class="likert-dot">${v}</div>
                <span class="likert-node-label">${labels[v - 1]}</span>
              </div>`).join('')}
          </div>
          <div class="likert-hint">手指左右滑动或直接点击选分，松手自动进入下一题</div>
        </div>`;
    } else if (q.engine === 'swipe') {
      bodyHtml = `
        <div class="swipe-stage" id="swipeStage">
          <div class="swipe-dual-grid">
            <button class="swipe-opt-card left-card ${curAns === 'L' ? 'selected' : ''}" data-swipe-pick="L">
              <span class="swipe-opt-badge">← 左滑 / 点选 A</span>
              <span class="swipe-opt-text">${esc(item.left.text)}</span>
            </button>
            <button class="swipe-opt-card right-card ${curAns === 'R' ? 'selected' : ''}" data-swipe-pick="R">
              <span class="swipe-opt-badge">右滑 / 点选 B →</span>
              <span class="swipe-opt-text">${esc(item.right.text)}</span>
            </button>
          </div>
        </div>`;
    } else if (q.engine === 'visual') {
      bodyHtml = `
        <div class="visual-opt-grid">
          ${(item.options || []).map((opt, oi) => `
            <button class="visual-opt-card ${curAns === oi ? 'selected' : ''}" data-opt-pick="${oi}">
              <div class="visual-opt-art">${opt.art || ''}</div>
              <div class="visual-opt-label">${esc(opt.label)}</div>
              ${opt.sub ? `<div class="visual-opt-sub">${esc(opt.sub)}</div>` : ''}
            </button>`).join('')}
        </div>`;
    } else {
      bodyHtml = `
        <div class="list-opt-stack">
          ${(item.options || []).map((opt, oi) => `
            <button class="list-opt-btn ${curAns === oi ? 'selected' : ''}" data-opt-pick="${oi}">
              <span>${esc(opt.label)}</span>
              <span>${curAns === oi ? '✓' : ''}</span>
            </button>`).join('')}
        </div>`;
    }

    const ritualHtml = (isLast && curAns != null) ? `
      <div class="ritual-box">
        <button class="ritual-btn" id="ritualBtn">
          <div class="ritual-fill" id="ritualFill"></div>
          <span class="ritual-label">长按 0.75 秒蓄力 · 揭晓微光报告</span>
        </button>
        <button class="muted" id="btnInstantReveal" style="margin-top:8px;font-weight:700">或点这里直接揭晓 →</button>
      </div>` : '';

    return `
      <div class="back-row">
        <button class="back-btn" id="btnPrevQ">${idx > 0 ? '← 上一题' : '← 退出测验'}</button>
        <span class="muted">${esc(q.shortTitle)}</span>
      </div>
      <div class="quiz-progress-wrap">
        <div class="quiz-progress-meta">
          <span>${esc(dimLabel)}</span>
          <strong>${idx + 1} / ${total}</strong>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
          <div class="progress-lumi-dot" style="left:${pct}%">${ICONS.lumiDot || ''}</div>
        </div>
      </div>

      <div class="question-card">
        <span class="q-dim-tag">Q${idx + 1} · ${esc(dimLabel)}</span>
        <h2 class="q-title">${esc(item.text)}</h2>
        ${bodyHtml}
        ${ritualHtml}
      </div>`;
  }

  /* =========================================================================
     VIEW 9: COMPACT 900PX HIGH-DENSITY 3-TAB VISUAL RESULT DASHBOARD
     ========================================================================= */
  function renderReportHero(r) {
    if (r.reportKind === 'voice') {
      const tel = r.rawTelemetry || { avgHz: 172, centroidHz: 1950, speechPct: 58, warmthPct: 68 };
      return `
        <section class="vinyl-report-card">
          <div class="row-between" style="margin-bottom:8px">
            <span class="micro-badge" style="background:rgba(255,255,255,0.12);color:#E2E8F0;border-color:rgba(255,255,255,0.18)">${esc(r.kicker)}</span>
            <span style="font-size:11px;color:#94A3B8;font-family:var(--font-mono)">${tel.isLive ? 'LIVE MIC FFT' : 'AUDITORY MODEL'}</span>
          </div>
          <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;flex-wrap:wrap">
            <svg viewBox="0 0 80 80" width="66" height="66" style="flex-shrink:0">
              <circle cx="40" cy="40" r="38" fill="#0B1120" stroke="#38BDF8" stroke-width="2"/>
              <circle cx="40" cy="40" r="28" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
              <circle cx="40" cy="40" r="20" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
              <circle cx="40" cy="40" r="13" fill="url(#hdr_lg)"/>
              <circle cx="40" cy="40" r="3.5" fill="#0B1120"/>
            </svg>
            <div style="flex:1;min-width:200px">
              <h1 style="margin:0 0 4px;font-size:21px;font-weight:900;color:#FFF">${esc(r.name)}</h1>
              <p style="margin:0;font-size:12.8px;color:#CBD5E1;line-height:1.48">“${esc(r.quote)}”</p>
            </div>
          </div>
          <div class="telemetry-row" style="margin-bottom:8px">
            <div class="telemetry-cell" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14)">
              <div class="tk" style="color:#94A3B8">主基频 F0</div>
              <div class="tv" style="color:#38BDF8">${tel.avgHz} Hz</div>
            </div>
            <div class="telemetry-cell" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14)">
              <div class="tk" style="color:#94A3B8">泛音质心</div>
              <div class="tv" style="color:#A5B4FC">${tel.centroidHz} Hz</div>
            </div>
            <div class="telemetry-cell" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14)">
              <div class="tk" style="color:#94A3B8">语速活跃</div>
              <div class="tv" style="color:#34D399">${tel.speechPct}%</div>
            </div>
            <div class="telemetry-cell" style="background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.14)">
              <div class="tk" style="color:#94A3B8">气息柔和</div>
              <div class="tv" style="color:#F472B6">${tel.warmthPct}%</div>
            </div>
          </div>
          <div class="tag-row" style="justify-content:flex-start">
            ${(r.tags || []).map(t => `<span class="soft-tag" style="background:rgba(255,255,255,0.1);color:#F1F5F9;border-color:rgba(255,255,255,0.18)">${esc(t)}</span>`).join('')}
          </div>
          <div style="margin-top:10px;font-size:11px;color:#94A3B8">声纹频谱由浏览器本地实时计算，音频绝不上传服务器；声线画像仅供趣味探索参考。</div>
        </section>`;
    }

    if (r.reportKind === 'sim') {
      const maxVal = r.quizId === 'sim-partner-prob' ? 50 : 100;
      return `
        <section class="sim-gauge-panel" style="margin-bottom:10px">
          <div style="font-size:11px;letter-spacing:1px;opacity:0.7;font-weight:750">${esc(r.kicker)}</div>
          ${window.ChartEngine.renderGaugeSVG(r.simScore, maxVal, r.simUnit, r.name)}
          <p style="margin:4px auto 10px;max-width:520px;font-size:12.8px;opacity:0.92;line-height:1.5">“${esc(r.quote)}”</p>
          <div class="tag-row">
            ${(r.tags || []).map(t => `<span class="soft-tag" style="background:rgba(255,255,255,0.12);color:#FFF;border-color:rgba(255,255,255,0.2)">${esc(t)}</span>`).join('')}
          </div>
        </section>`;
    }

    const ps = resolvePersona(r.avatarKey);
    if (ps) {
      return `
        <section class="persona-magazine-hero" style="background:${ps.bgSoft}">
          <div class="persona-portrait-col">
            <div class="persona-portrait-frame">
              <img src="${ps.img}" alt="${esc(ps.code + ' ' + ps.title)}" />
              <span class="persona-guild-pill" style="color:${ps.accent}">${esc(ps.displayBadge || (ps.guildName + ' · ' + ps.code))}</span>
              <span class="persona-nick-bar">${esc(ps.nickname)}</span>
            </div>
          </div>
          <div class="persona-meta-col">
            <div class="report-kicker" style="color:${ps.accent}">${esc(r.kicker)}</div>
            <h1 class="report-name" style="margin:2px 0 5px;font-size:22px">${esc(r.name)}</h1>
            <p class="report-quote" style="margin:0 0 8px;max-width:none">“${esc(r.quote)}”</p>
            <div class="tag-row" style="justify-content:flex-start">
              ${(r.tags || []).map(t => `<span class="soft-tag">${esc(t)}</span>`).join('')}
            </div>
            ${r.keywords && r.keywords.length ? `<div class="keyword-pill-row" style="justify-content:flex-start">${r.keywords.map(k => `<span class="keyword-pill">✦ ${esc(k)}</span>`).join('')}</div>` : ''}
            <div class="prop-pill-row">
              ${ps.props.map(pr => `<span class="prop-pill">✦ ${esc(pr)}</span>`).join('')}
            </div>
            <div class="vitals-grid">
              ${ps.vitals.map(v => `
                <div class="vital-row">
                  <div class="vital-top">
                    <span>${esc(v.label)}</span>
                    <span style="color:${ps.accent};font-family:var(--font-mono)">${v.pct}%</span>
                  </div>
                  <div class="vital-bar"><div class="vital-fill" style="width:${v.pct}%;background:${ps.accent}"></div></div>
                </div>`).join('')}
            </div>
          </div>
        </section>`;
    }

    return `
      <section class="report-hero" style="padding:14px 16px">
        <div style="display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;text-align:left">
          <div style="width:74px;flex-shrink:0">${window.LumiIP.renderSVG(r.avatarKey, 74)}</div>
          <div style="flex:1;min-width:220px">
            <div class="report-kicker">${esc(r.kicker)}</div>
            <h1 class="report-name" style="margin:2px 0 4px;font-size:21px">${esc(r.name)}</h1>
            <p class="report-quote" style="margin:0 0 8px;max-width:none">“${esc(r.quote)}”</p>
            <div class="tag-row" style="justify-content:flex-start">
              ${(r.tags || []).map(t => `<span class="soft-tag">${esc(t)}</span>`).join('')}
            </div>
            ${r.stack ? `<div style="margin-top:7px;font-size:11.8px;font-weight:800;color:var(--accent)">荣格认知功能栈：${esc(r.stack)}</div>` : ''}
            ${r.keywords && r.keywords.length ? `<div class="keyword-pill-row" style="justify-content:flex-start">${r.keywords.map(k => `<span class="keyword-pill">✦ ${esc(k)}</span>`).join('')}</div>` : ''}
          </div>
        </div>
      </section>`;
  }

  function renderReportView() {
    const r = state.activeReport;
    const q = state.activeQuiz;
    const dims = r.dims || (q && q.dims) || [];
    const cmp = state.compareFriend;
    const compat = cmp ? window.ScoringEngine.computeCompatibility(r.scores, cmp.scores) : null;
    const nextRecs = pickNextRecommendations(r.quizId);

    let primaryChart = '';
    if (r.reportKind === 'voice') {
      primaryChart = window.ChartEngine.renderQuadrantSVG(r.voiceXY.x, r.voiceXY.y, r.voiceQuadCfg);
    } else if (r.quadrantXY && q && q.quadrantCfg) {
      const cmpXY = cmp ? { x: cmp.scores[0] || 50, y: cmp.scores[1] || 50 } : null;
      primaryChart = window.ChartEngine.renderQuadrantSVG(r.quadrantXY.x, r.quadrantXY.y, q.quadrantCfg, cmpXY);
    } else {
      primaryChart = window.ChartEngine.renderRadarSVG(dims, r.scores, { compareScores: cmp ? cmp.scores : null });
    }

    const rightChart = r.reportKind === 'voice'
      ? window.ChartEngine.renderVoiceSpectrumSVG(r.voiceMetrics, r.rawTelemetry)
      : window.ChartEngine.renderSpectrumBars(dims, r.scores, cmp ? cmp.scores : null);

    let tabBody = '';
    if (state.reportTab === 'charts') {
      tabBody = `
        <section class="report-section">
          <h3>${r.reportKind === 'voice' ? '二维音色坐标 × 录音室四段均衡器' : r.quadrantXY ? '二维象限 × 双向光谱' : '多维雷达 × 双向光谱'}</h3>
          <div class="chart-grid">
            <div>${primaryChart}</div>
            <div>${rightChart}</div>
          </div>
        </section>

        <section class="report-section">
          <h3>逐维图形化拆解</h3>
          <div class="dim-card-grid">
            ${(r.dimBreakdown || []).map(d => `
              <div class="dim-mini-card">
                <div class="row-between">
                  <strong style="font-size:13px">${esc(d.name)}${d.midline ? '<span class="midline-badge">中线双栖</span>' : ''}</strong>
                  <span style="font-weight:850;color:var(--accent);font-family:var(--font-mono)">${d.score}%</span>
                </div>
                <div class="dim-mini-bar"><div class="dim-mini-fill" style="width:${Math.max(4, Math.min(100, d.score))}%"></div></div>
                <div class="muted" style="color:var(--ink-secondary);line-height:1.4">${esc(d.text)}</div>
              </div>`).join('')}
          </div>
          ${(r.midlineDims && r.midlineDims.length) ? `<div class="midline-callout">✦ 维度中线提示：你在「${r.midlineDims.map(esc).join('、')}」落在 48%–52% 平衡带，代表你在这几个维度并非固定偏向单侧，而是能随场景弹性切换的双栖特质。</div>` : ''}
        </section>`;
    } else if (state.reportTab === 'insights') {
      tabBody = `
        <section class="report-section">
          <h3>内在反差张力</h3>
          <p class="guide-prose" style="margin:0">${esc(r.tension)}</p>
        </section>

        <section class="report-section">
          <h3>三个真实生活切片</h3>
          <div class="scene-grid">
            ${(r.scenes || []).map(s => `
              <div class="scene-box">
                <div class="st">${esc(s.title)}</div>
                <div class="sb">${esc(s.body)}</div>
              </div>`).join('')}
          </div>
          ${r.footerNote ? `<p class="report-footer-note">${esc(r.footerNote)}</p>` : ''}
        </section>

        <section class="report-section">
          <h3>高光天赋 · 隐秘耗电 · 今日微行动</h3>
          <div class="scene-grid">
            <div class="scene-box"><div class="st">天然高光</div><div class="sb">${esc(r.gift)}</div></div>
            <div class="scene-box"><div class="st">隐秘耗电点</div><div class="sb">${esc(r.friction)}</div></div>
            <div class="scene-box"><div class="st">今日微建议</div><div class="sb">${esc(r.advice)}</div></div>
          </div>
        </section>`;
    } else {
      tabBody = `
        <section class="report-section" style="text-align:center">
          <h3>专属光影票根（微信长按直接存图）</h3>
          <div id="ticketSlot" class="poster-frame allow-save">
            <div style="padding:36px 12px" class="muted">正在渲染 1080×1440 高清票根...</div>
          </div>
          <div class="poster-tip">手机端长按上方图片即可保存 · 已点亮微光缸物件「${r.artifactEmoji} ${esc(r.artifactName)}」</div>
          <div class="hero-actions" style="justify-content:center;margin-top:12px">
            <button class="btn-primary" id="btnCopyShareCompare">复制好友双人合盘链接</button>
            <button class="btn-secondary" id="btnCompareDemo">与 ${esc(CFG.defaultProfile.nick)} 叠图对比</button>
          </div>
        </section>`;
    }

    return `
      <div class="report-shell">
        <div class="back-row">
          <button class="back-btn" id="btnBackToTab">← 返回${r.reportKind === 'sim' ? '模拟器' : r.reportKind === 'voice' ? '声纹实验室' : '测验馆'}</button>
          <button class="btn-secondary" data-go-tab="room" style="padding:6px 12px;font-size:12px;gap:5px">${ICONS.lumiDot || ''} 查看「我的」</button>
        </div>

        ${renderReportHero(r)}

        ${compat ? `
          <section class="report-section couple-alert-section">
            <div class="row-between" style="margin-bottom:5px">
              <strong style="font-size:17px;color:var(--coral)">双人合盘 ${compat.pct}% · ${esc(compat.label)}</strong>
              <span class="muted">蓝线=${esc(state.nick)} / 粉虚线=${esc(cmp.nick)}</span>
            </div>
            <p class="guide-prose" style="margin:0">${esc(compat.note)}</p>
          </section>` : ''}

        <div class="report-tabs">
          <button class="r-tab-btn ${state.reportTab === 'charts' ? 'active' : ''}" data-rtab="charts">${ICONS.chart || ''} 图谱与维度</button>
          <button class="r-tab-btn ${state.reportTab === 'insights' ? 'active' : ''}" data-rtab="insights">${ICONS.spark || ''} 深度洞察</button>
          <button class="r-tab-btn ${state.reportTab === 'ticket' ? 'active' : ''}" data-rtab="ticket">${ICONS.ticket || ''} 光影票根</button>
        </div>

        ${tabBody}

        ${(() => {
          const ps = resolvePersona(r.avatarKey);
          const cogHtml = (ps && state.reportTab === 'charts') ? `
            <section class="report-section">
              <div class="row-between" style="margin-bottom:8px">
                <h3 style="margin:0">底层认知功能四阶齿轮（${ps.code}）</h3>
                <button class="muted" style="font-weight:750;color:${ps.accent}" data-open-persona="${ps.code}">查看完整人物志 →</button>
              </div>
              <div class="cog-stack-grid">
                ${ps.stack.map(st => `
                  <div class="cog-card">
                    <div class="row-between" style="margin-bottom:5px">
                      <span class="cog-code" style="background:${ps.accent}18;color:${ps.accent}">${st.fn}</span>
                      <strong style="font-size:12px;font-family:var(--font-mono);color:${ps.accent}">${st.pct}%</strong>
                    </div>
                    <div class="dim-mini-bar" style="margin:4px 0 5px"><div class="dim-mini-fill" style="width:${st.pct}%;background:${ps.accent}"></div></div>
                    <div class="muted" style="font-size:11px;color:var(--ink-secondary)">${esc(st.name)}</div>
                  </div>`).join('')}
              </div>
            </section>` : '';

          const corrData = CORR ? CORR.buildReportCorrelations(r, state.history, QUIZZES) : { unlocked: [], previews: [] };
          const relList = CORR ? CORR.getRelatedQuizzes(r.quizId, completedSet(), QUIZZES) : nextRecs.map(q => ({ quiz: q, linkTag: '关联拼图', hook: q.categoryLabel, done: false }));

          return `
            ${cogHtml}
            <section class="report-section" style="margin-top:4px">
              <div class="row-between" style="margin-bottom:8px">
                <h3 style="margin:0">跨题库 A ↔ B ↔ C 关联推导</h3>
                <button class="muted" style="font-weight:750;color:var(--accent)" data-go-tab="room">查看完整星图 →</button>
              </div>
              ${corrData.unlocked.length ? `
                <div class="corr-card-list" style="margin-bottom:10px">
                  ${corrData.unlocked.map(u => `
                    <div class="corr-card">
                      <div class="corr-formula">
                        <span class="corr-chip">${esc(u.aName)}</span>
                        <span class="corr-arrow">×</span>
                        <span class="corr-chip">${esc(u.bName)}</span>
                        <span class="corr-arrow">→</span>
                        <span style="color:var(--ink-primary)">${esc(u.cTitle)}</span>
                      </div>
                      <div class="muted" style="color:var(--ink-secondary);line-height:1.5">${esc(u.cBody)}</div>
                    </div>`).join('')}
                </div>` : ''}
              <div class="corr-next-grid">
                ${relList.map(item => `
                  <button class="corr-next-card" data-open-quiz="${item.quiz.id}">
                    <div class="row-between">
                      <span class="micro-badge highlight">${esc(item.linkTag)}</span>
                      <span class="muted">${item.done ? '✓ 已测' : `${item.quiz.questions.length}题`}</span>
                    </div>
                    <div style="font-size:13.2px;font-weight:850;color:var(--ink-primary)">${esc(cleanTitle(item.quiz))}</div>
                    <div class="muted" style="line-height:1.4">${esc(item.hook)}</div>
                  </button>`).join('')}
              </div>
            </section>`;
        })()}

        <p class="muted" style="text-align:center;margin:8px 0 4px">测不准研究所 · 仅供自我觉察与交流娱乐参考，不构成专业心理或医疗诊断。</p>
      </div>`;
  }

  /* =========================================================================
     VIEW 8: ZODIAC SANCTUARY (星座殿堂 · 12 Q-cute 徽章立绘)
     ========================================================================= */

  // v8.1 · MBTI × 星座/生肖 化学反应生成器（元素/五行 × 认知四轴交叉逻辑）
  const MBTI_INFO = {
    INTJ: '架构师', INTP: '逻辑学家', ENTJ: '指挥官', ENTP: '辩论家',
    INFJ: '提倡者', INFP: '调停者', ENFJ: '主人公', ENFP: '竞选者',
    ISTJ: '物流师', ISFJ: '守卫者', ESTJ: '总经理', ESFJ: '执政官',
    ISTP: '鉴赏家', ISFP: '探险家', ESTP: '企业家', ESFP: '表演者'
  };
  const WUXING_TO_ELEM = { 金: 'earth', 木: 'air', 水: 'water', 火: 'fire', 土: 'earth' };
  const CHEM_ELEM_WORD = { fire: '燃系', earth: '基建系', air: '信息系', water: '深海系' };
  const CHEM_PRE = { IT: '外冷内精的', IF: '外柔内深的', ET: '锋芒外放的', EF: '热忱外放的' };
  const CHEM_BOOST_SN = {
    fire: ['你们都活在可能性里：TA 的直觉给火焰装上导航，点子聊三句就能变成行动。', 'TA 的落地实感是火种的风罩：热情终于能烧得又久又稳，不再一点就灭。'],
    earth: ['两个「具体胜过雄辩」的 believers：你们的关系像复利，一天比一天踏实。', 'TA 的发散直觉给你们的秩序感开窗：稳字当头，但从此有了远方。'],
    air: ['信息的双频共振：TA 的实感帮你把漫天灵感挑出能落地的那个。', 'TA 的直觉与你的流动感同频：别人看到的是聊天记录，你们看到的是正在成形的未来。'],
    water: ['TA 的直觉声呐配你的深海：很多事不用解释，双方已经对完了暗号。', 'TA 的实感锚点正好稳住你的潮汐：情绪再深，也有一个具体的坐标可以靠岸。']
  };
  const CHEM_BOOST_JP = {
    cardinal: ['TA 的推进节奏和你的开创本能咬合：你们是「今天决定、这周上线」的搭档。'],
    fixed: ['TA 的计划感与你的深耕特质合流：你们认定的路，会一直走到尽头。'],
    mutable: ['TA 的结构化能力给你的灵活度装了骨架：转场再快，也有一条主线不丢。']
  };
  const CHEM_DRAIN = {
    T_water: 'TA 习惯「先解决问题」，你先要「被理解」——TA 以为在帮你，你觉得被敷衍。',
    F_earth: 'TA 需要共情，你给出方案；TA 要的是拥抱，你递的是优化清单。',
    JP: '一个要提前三天定计划，一个当天早上才想干嘛——日程表是你们的主战场，也是最大的磨合区。',
    EI: 'TA 恢复电量的方式是找人聊，你的方式是独自待着——周末安排永远需要一次外交谈判。',
    SN_air: 'TA 聊的是可能性，你在意的是可行性——别把「频道不同」误读成「不懂我」。'
  };
  const CHEM_TIP = {
    fire: '给火焰配一个「汇报仪式」：每周固定一次同步，让 TA 的计划感安心，也让你的自由不被误读为失控。',
    earth: '把「变更」写进流程：提前约定「临时改计划」的沟通方式，TA 的秩序感和你的灵活性就能共存。',
    air: '设置「频道切换暗号」：当 TA 开始聊细节而你想聊未来（或反之），用暗号提醒对方切换，避免各说各话。',
    water: '约定「情绪优先级」：TA 先接住情绪再谈解决，你先听完再提方案——顺序对了，武器就变成了工具。'
  };

  function buildChem(entity, code, kind) {
    const elemKey = kind === 'zodiac' ? entity.elementKey : (WUXING_TO_ELEM[entity.wuxing] || 'earth');
    const mode = kind === 'zodiac' ? entity.mode : ({ 金: 'fixed', 木: 'mutable', 水: 'mutable', 火: 'cardinal', 土: 'fixed' }[entity.wuxing] || 'fixed');
    const axes = { EI: code[0], SN: code[1], TF: code[2], JP: code[3] };
    const label = `${CHEM_PRE[(axes.EI === 'I' ? 'I' : 'E') + (axes.TF === 'T' ? 'T' : 'F')]}${kind === 'zodiac' ? CHEM_ELEM_WORD[elemKey] : ((window.UNSURE_SHENGXIAO_WUXING || {})[entity.wuxing] || {}).tone || ''}${MBTI_INFO[code] || code}`;
    const snBoost = CHEM_BOOST_SN[elemKey][axes.SN === 'N' ? 0 : 1];
    const jpBoost = CHEM_BOOST_JP[mode][0];
    const drains = [];
    if (axes.TF === 'T' && elemKey === 'water') drains.push(CHEM_DRAIN.T_water);
    if (axes.TF === 'F' && (elemKey === 'earth')) drains.push(CHEM_DRAIN.F_earth);
    if (axes.EI === 'E') drains.push(CHEM_DRAIN.EI);
    if (kind === 'zodiac' && elemKey === 'air' && axes.SN === 'S') drains.push(CHEM_DRAIN.SN_air);
    if (drains.length < 2) drains.push(CHEM_DRAIN.JP);
    return {
      label,
      boost: [snBoost, jpBoost],
      drain: drains.slice(0, 2),
      tip: CHEM_TIP[elemKey],
      meta: `${MBTI_INFO[code] ? MBTI_INFO[code] + ' ' : ''}${code} × ${entity.name}${kind === 'shengxiao' ? '生肖' : ''} · ${kind === 'zodiac' ? (window.UNSURE_ZODIAC_ELEMENTS || {})[elemKey].name : entity.wuxing + '行'}`
    };
  }

  function detectUserMBTI() {
    const entry = state.history.find(h => /mbti/i.test(h.quizId || ''));
    if (entry) {
      const m = String(entry.resultName || '').toUpperCase().match(/\b([EI][SN][TF][JP])\b/);
      if (m) return m[1];
    }
    return null;
  }

  function renderMBTIChemSection(entity, kind) {
    const userCode = detectUserMBTI();
    const selected = state.chemMbti || userCode || entity.mbtiSpark.popular || 'INTP';
    if (!MBTI_INFO[selected]) state.chemMbti = 'INTP';
    const chem = buildChem(entity, MBTI_INFO[selected] ? selected : 'INTP', kind);
    const isUser = userCode === selected;
    return `
      <section class="report-section mbti-chem-section" style="margin-top:14px">
        <div class="row-between" style="margin-bottom:8px;flex-wrap:wrap;gap:6px">
          <h3 style="margin:0">× MBTI 碰撞实验</h3>
          <span class="muted">${userCode ? `已定位你的 ${userCode}` : '未检测到 MBTI 记录 · 默认高反差组合'}</span>
        </div>
        <div class="mbti-chip-row" role="group" aria-label="选择 MBTI 类型">
          ${Object.keys(MBTI_INFO).map(c => `<button class="mbti-chip ${c === selected ? 'active' : ''} ${c === userCode ? 'mbti-chip-user' : ''}" data-mbti-pick="${c}" aria-pressed="${c === selected}">${c}${c === userCode ? ' ★' : ''}</button>`).join('')}
        </div>
        <div class="chem-result">
          <div class="chem-meta">${esc(chem.meta)}</div>
          <div class="chem-label">「${esc(chem.label)}」</div>
          <div class="chem-block chem-boost">
            <strong>✦ 互补亮点</strong>
            ${chem.boost.map(b => `<p>${esc(b)}</p>`).join('')}
          </div>
          <div class="chem-block chem-drain">
            <strong>⚠ 内耗预警</strong>
            ${chem.drain.map(b => `<p>${esc(b)}</p>`).join('')}
          </div>
          <div class="chem-block chem-tip">
            <strong>→ 相处建议</strong>
            <p>${esc(chem.tip)}</p>
          </div>
          <div class="hero-actions" style="margin-top:12px">
            <button class="btn-primary" id="btnChemPoster">生成 ${esc(selected)} × ${esc(entity.name)} 双徽章海报 →</button>
            ${!userCode ? `<button class="btn-secondary" data-open-quiz="mbti-suite">还没测过 MBTI？去测验馆标定 →</button>` : ''}
          </div>
          ${isUser ? `<p class="muted" style="margin:8px 0 0;font-size:12px">★ ${selected} 来自你的观测记录，已自动定位。</p>` : ''}
        </div>
      </section>`;
  }


  function renderZodiacTab() {
    setTheme('violet');
    window.AudioEngine.setBgmScene('voice');
    const SIGNS = window.UNSURE_ZODIAC_SIGNS || [];
    const ELEMENTS = window.UNSURE_ZODIAC_ELEMENTS || {};
    const els = [
      { key: 'all', name: '全部' },
      { key: 'fire', name: '火象' },
      { key: 'earth', name: '土象' },
      { key: 'air', name: '风象' },
      { key: 'water', name: '水象' }
    ];
    const matched = state.zodiacMatch ? SIGNS.find(s => s.id === state.zodiacMatch.id) : null;
    const list = state.zodiacEl === 'all' ? SIGNS : SIGNS.filter(s => s.elementKey === state.zodiacEl);

    return `
      <div class="sec-head" style="margin-top:2px">
        <h2 class="sec-title">${ICONS.spark || ''} 星座殿堂</h2>
        <span class="sec-sub">十二星座 · 四象徽章 · 生日速配</span>
      </div>

      <section class="report-section">
        <h3>生日星象速配</h3>
        <p class="muted" style="margin:0 0 10px">输入生日，一键定位你的星座徽章。</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px">
          <input id="zodiacMatchMonth" class="input-field" type="number" min="1" max="12" value="${state.astroInput.month}" style="width:88px" aria-label="出生月份" />
          <span class="muted">月</span>
          <input id="zodiacMatchDay" class="input-field" type="number" min="1" max="31" value="${state.astroInput.day}" style="width:88px" aria-label="出生日期" />
          <span class="muted">日</span>
          <button class="btn-primary" id="btnZodiacMatch" style="flex-shrink:0">定位我的星座</button>
          ${matched ? `<button class="btn-secondary" id="btnZodiacMatchClear" style="flex-shrink:0">清除定位</button>` : ''}
        </div>
        ${matched ? `
          <div class="scene-box astro-zodiac-card" style="border-color:${matched.color}">
            <div class="row-between" style="margin-bottom:4px">
              <strong style="font-size:16px;color:${matched.color}">${matched.symbol} ${esc(matched.name)} · ${esc(matched.element)}</strong>
              <span class="micro-badge highlight">${esc(matched.dates)}</span>
            </div>
            <p class="sb" style="margin:4px 0 8px">${esc(matched.desc)}</p>
            <button class="btn-primary" data-open-zodiac="${matched.id}" style="width:100%">查看完整徽章档案 →</button>
          </div>` : `<p class="muted" style="margin:0">输入生日后，这里会亮起你的专属星座卡。</p>`}
      </section>

      <div class="zodiac-filter-row" role="group" aria-label="四象筛选">
        ${els.map(e => `<button class="zodiac-filter-chip ${state.zodiacEl === e.key ? 'active' : ''}" data-zodiac-el="${e.key}" aria-pressed="${state.zodiacEl === e.key}">${e.name}${e.key !== 'all' && ELEMENTS[e.key] ? ` · ${esc(ELEMENTS[e.key].signs)}` : ''}</button>`).join('')}
      </div>

      <div class="zodiac-card-grid">
        ${list.map(s => `
          <button class="zodiac-card ${matched && matched.id === s.id ? 'zodiac-card-matched' : ''}" data-open-zodiac="${s.id}" style="--zc:${s.color}" aria-label="${esc(s.name)}徽章详情">
            <div class="zodiac-card-img-wrap">
              <img src="${s.img}" alt="${esc(s.name)}徽章立绘" loading="lazy" width="270" height="360" />
              <span class="zodiac-card-symbol" aria-hidden="true">${s.symbol}</span>
            </div>
            <div class="zodiac-card-body">
              <div class="row-between">
                <strong style="color:${s.color}">${esc(s.name)}</strong>
                <span class="micro-badge">${esc(s.element)}</span>
              </div>
              <div class="muted" style="font-size:11.5px">${esc(s.dates)} · 守护星 ${esc(s.ruler)}</div>
              <div class="zodiac-traits">${s.traits.slice(0, 2).map(t => `<span>${esc(t)}</span>`).join('')}</div>
            </div>
          </button>`).join('')}
      </div>

      <p class="muted" style="text-align:center;margin:10px 0 4px">星座内容仅为文化趣味与自我觉察参考，不构成专业心理或医疗诊断。</p>`;
  }

  function renderZodiacDetail() {
    const s = state.activeZodiac;
    if (!s) return renderZodiacTab();
    setTheme('violet');
    window.AudioEngine.setBgmScene('voice');
    const claimed = !!state.zodiacClaimed[s.id];
    const compat = (s.compat || []).map(id => (window.UNSURE_ZODIAC_SIGNS || []).find(x => x.id === id)).filter(Boolean);
    return `
      <div class="back-row">
        <button class="back-btn" id="btnBackToTab">← 返回星座殿堂</button>
        <span class="muted">${esc(s.en)} · ${esc(s.dates)}</span>
      </div>
      <div class="zodiac-detail-hero">
        <div class="zodiac-detail-img-wrap" style="--zc:${s.color}">
          <img src="${s.img}" alt="${esc(s.name)}徽章立绘" width="390" height="520" />
          <span class="zodiac-detail-symbol" aria-hidden="true">${s.symbol}</span>
        </div>
        <div class="zodiac-detail-info">
          <div class="zodiac-detail-kicker">${esc(s.element)} · 守护星 ${esc(s.ruler)}</div>
          <h2 style="margin:4px 0 8px;font-size:24px;color:${s.color}">${esc(s.name)} <span class="muted" style="font-size:14px">${esc(s.en)}</span></h2>
          <p class="guide-prose">${esc(s.desc)}</p>
          <div class="zodiac-keywords">${s.keywords.map(k => `<span class="zodiac-keyword">${esc(k)}</span>`).join('')}</div>
          <div class="zodiac-traits">${s.traits.map(t => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="astro-retro-tip"><strong>水逆生存指南：</strong>${esc(s.retroTip)}</div>
          <div class="hero-actions" style="margin-top:14px">
            <button class="btn-primary" id="btnClaimZodiac" ${claimed ? 'disabled' : ''}>${claimed ? '✓ 已领取星座徽章' : '领取我的星座徽章'}</button>
            <button class="btn-secondary" id="btnZodiacPoster">生成星座海报 →</button>
          </div>
        </div>
      </div>

      <section class="report-section" style="margin-top:14px">
        <h3>天生合拍</h3>
        <p class="muted" style="margin:0 0 10px">同象互补与风火相生的四张合拍徽章，点击直达。</p>
        <div class="zodiac-compat-grid">
          ${compat.map(c => `
            <button class="zodiac-compat-card" data-open-zodiac="${c.id}" style="--zc:${c.color}" aria-label="查看${esc(c.name)}">
              <img src="${c.img}" alt="${esc(c.name)}徽章" loading="lazy" width="120" height="160" />
              <div class="zodiac-compat-meta">
                <strong style="color:${c.color}">${c.symbol} ${esc(c.name)}</strong>
                <div class="muted" style="font-size:11.5px">${esc(c.element)} · ${esc(c.dates)}</div>
              </div>
            </button>`).join('')}
        </div>
      </section>

      <section class="report-section" style="margin-top:14px">
        <h3>深层档案 · ${esc(s.archetype || '')}</h3>
        <div class="dim-card-grid">
          <div class="deep-card">
            <div class="deep-kicker">表层人设</div>
            <p>${esc(s.surface)}</p>
          </div>
          <div class="deep-card deep-card-core">
            <div class="deep-kicker">内核真相</div>
            <p>${esc(s.core)}</p>
          </div>
        </div>
        <div class="dim-card-grid" style="margin-top:10px">
          <div class="deep-card">
            <div class="deep-kicker">性格高光</div>
            <p>${esc(s.shine)}</p>
          </div>
          <div class="deep-card deep-card-soft">
            <div class="deep-kicker">隐秘软肋</div>
            <p>${esc(s.softSpot)}</p>
          </div>
        </div>
        <div class="deep-rows" style="margin-top:10px">
          <div class="deep-row"><span class="deep-row-k">爱情模式</span><span>${esc(s.love)}</span></div>
          <div class="deep-row"><span class="deep-row-k">事业搞钱</span><span>${esc(s.career)}</span></div>
          <div class="deep-row"><span class="deep-row-k">社交舒适区</span><span>${esc(s.social)}</span></div>
          <div class="deep-row"><span class="deep-row-k">充电方式</span><span>${esc(s.recharge)}</span></div>
          <div class="deep-row"><span class="deep-row-k">年度提醒</span><span>${esc(s.yearTip)}</span></div>
        </div>
        ${(s.bestMatch || []).length ? `
        <div class="deep-match-block" style="margin-top:12px">
          <div class="deep-kicker">高契合搭配</div>
          ${s.bestMatch.map(m => {
            const ms = (window.UNSURE_ZODIAC_SIGNS || []).find(x => x.id === m.id);
            return ms ? `<button class="zodiac-compat-card" data-open-zodiac="${ms.id}" style="--zc:${ms.color};width:100%;margin-bottom:8px" aria-label="查看${esc(ms.name)}">
                <img src="${ms.img}" alt="${esc(ms.name)}徽章" loading="lazy" width="120" height="160" />
                <div class="zodiac-compat-meta">
                  <strong style="color:${ms.color}">${ms.symbol} ${esc(ms.name)}</strong>
                  <div class="muted" style="font-size:12px;line-height:1.5">${esc(m.note)}</div>
                </div>
              </button>` : '';
          }).join('')}
        </div>` : ''}
        ${(s.sparkMatch || []).length ? `
        <div class="deep-match-block" style="margin-top:10px">
          <div class="deep-kicker">相爱相杀组合</div>
          ${s.sparkMatch.map(m => {
            const ms = (window.UNSURE_ZODIAC_SIGNS || []).find(x => x.id === m.id);
            return ms ? `<button class="zodiac-compat-card zodiac-compat-spark" data-open-zodiac="${ms.id}" style="--zc:${ms.color};width:100%" aria-label="查看${esc(ms.name)}">
                <img src="${ms.img}" alt="${esc(ms.name)}徽章" loading="lazy" width="120" height="160" />
                <div class="zodiac-compat-meta">
                  <strong style="color:${ms.color}">${ms.symbol} ${esc(ms.name)}</strong>
                  <div class="muted" style="font-size:12px;line-height:1.5">${esc(m.note)}</div>
                </div>
              </button>` : '';
          }).join('')}
        </div>` : ''}
      </section>

      ${renderMBTIChemSection(s, 'zodiac')}

      <div id="zodiacPosterWrap"></div>
      <p class="muted" style="text-align:center;margin:10px 0 4px">星座内容仅为文化趣味与自我觉察参考，不构成专业心理或医疗诊断。</p>`;
  }

  function drawZodiacPoster(sign, wrapId, mbtiCode) {
    const wrap = document.getElementById(wrapId);
    if (!wrap || !sign) return;
    const posterMbti = mbtiCode && MBTI_INFO[mbtiCode] ? mbtiCode : null;
    const dark = document.documentElement.getAttribute('data-color-mode') === 'dark';
    const W = 1080, H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    canvas.className = 'poster-canvas';
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    if (dark) {
      bg.addColorStop(0, '#090F1A'); bg.addColorStop(0.55, '#141B2E'); bg.addColorStop(1, '#1B1430');
    } else {
      bg.addColorStop(0, '#FAF8F4'); bg.addColorStop(0.55, '#EEF3FF'); bg.addColorStop(1, '#FFF1F5');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const orb = ctx.createRadialGradient(W - 180, 200, 20, W - 180, 200, 420);
    orb.addColorStop(0, sign.color + '33');
    orb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, W, H);

    // Giant watermark glyph
    ctx.save();
    ctx.globalAlpha = dark ? 0.10 : 0.08;
    ctx.fillStyle = sign.color;
    ctx.font = '520px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sign.symbol, W / 2, 700);
    ctx.restore();

    // Portrait card
    const cardX = 90, cardY = 150, cardW = W - 180, cardH = 940;
    ctx.save();
    ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(24,33,47,0.12)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 18;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 44);
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.05)' : '#FFFFFF';
    ctx.fill();
    ctx.restore();

    const img = new Image();
    img.onload = () => {
      const imgW = cardW - 80, imgH = imgW * (img.height / img.width || 1.333);
      const imgX = cardX + 40, imgY = cardY + 40;
      ctx.save();
      roundRectPath(ctx, imgX, imgY, imgW, imgH, 28);
      ctx.clip();
      ctx.drawImage(img, imgX, imgY, imgW, imgH);
      ctx.restore();
      finishPosterText();
    };
    img.onerror = finishPosterText;
    img.src = sign.img;

    function finishPosterText() {
      const ty = cardY + cardH - 210;
      ctx.textAlign = 'center';
      ctx.fillStyle = sign.color;
      ctx.font = 'bold 84px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(`${sign.symbol} ${sign.name}`, W / 2, ty);
      ctx.fillStyle = dark ? '#94A3B8' : '#64748B';
      ctx.font = '34px sans-serif';
      ctx.fillText(`${sign.en} · ${sign.dates} · ${sign.element} · 守护星 ${sign.ruler}`, W / 2, ty + 56);
      if (posterMbti && MBTI_INFO[posterMbti]) {
        ctx.fillStyle = sign.color;
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText(`${posterMbti} ${MBTI_INFO[posterMbti]} × ${sign.name} · 双身份徽章`, W / 2, ty + 106);
        ctx.fillStyle = dark ? '#E2E8F0' : '#18212F';
        ctx.font = '28px sans-serif';
        const traits = sign.traits.join(' · ');
        ctx.fillText(traits.length > 38 ? traits.slice(0, 38) + '…' : traits, W / 2, ty + 156);
        ctx.fillStyle = dark ? '#7C8DB0' : '#94A3B8';
        ctx.font = '24px sans-serif';
        ctx.fillText('测不准研究所 · UNSURE LAB · 仅供自我觉察与娱乐参考', W / 2, ty + 208);
      } else {
        ctx.fillStyle = dark ? '#E2E8F0' : '#18212F';
        ctx.font = '30px sans-serif';
        const traits = sign.traits.join(' · ');
        ctx.fillText(traits.length > 34 ? traits.slice(0, 34) + '…' : traits, W / 2, ty + 112);
        ctx.fillStyle = dark ? '#7C8DB0' : '#94A3B8';
        ctx.font = '26px sans-serif';
        ctx.fillText('测不准研究所 · UNSURE LAB · 仅供自我觉察与娱乐参考', W / 2, ty + 170);
      }
      canvas.className = 'poster-canvas allow-save';
      wrap.innerHTML = '';
      wrap.appendChild(canvas);
      attachSaveButton(wrap, canvas, `unsure-lab-zodiac-${sign.id}${posterMbti ? '-' + posterMbti : ''}.png`);
      toast('星座海报已生成，长按或右键可保存');
    }
  }

  /* =========================================================================
     VIEW 9: CHINESE ZODIAC SANCTUARY (生肖图腾馆 · 12 Q-cute 立绘)
     ========================================================================= */
  function shengxiaoIndexForYear(year) {
    return ((Number(year) - 2020) % 12 + 12) % 12;
  }

  function renderShengxiaoTab() {
    setTheme('amber');
    window.AudioEngine.setBgmScene('daylight');
    const ANIMALS = window.UNSURE_SHENGXIAO || [];
    const yearVal = state.shengxiaoYear != null ? Number(state.shengxiaoYear) : '';
    const matchedIdx = yearVal ? shengxiaoIndexForYear(yearVal) : -1;
    const matched = matchedIdx >= 0 ? ANIMALS[matchedIdx] : null;
    const LIUHE = window.UNSURE_SHENGXIAO_LIUHE || {};
    return `
      <div class="sec-head" style="margin-top:2px">
        <h2 class="sec-title">${ICONS.spark || ''} 生肖图腾馆</h2>
        <span class="sec-sub">十二生肖 · 三合六合 · 年份速配</span>
      </div>

      <section class="report-section">
        <h3>属相年份速配</h3>
        <p class="muted" style="margin:0 0 10px">输入出生年份（公历），一键定位你的生肖图腾。</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px">
          <input id="shengxiaoYearInput" class="input-field" type="number" min="1940" max="2035" value="${yearVal || ''}" placeholder="如 1998" style="width:130px" aria-label="出生年份" />
          <button class="btn-primary" id="btnShengxiaoMatch" style="flex-shrink:0">定位我的生肖</button>
          ${matched ? `<button class="btn-secondary" id="btnShengxiaoMatchClear" style="flex-shrink:0">清除定位</button>` : ''}
        </div>
        ${matched ? `
          <div class="scene-box" style="border-color:var(--accent)">
            <div class="row-between" style="margin-bottom:4px">
              <strong style="font-size:16px">${matched.emoji} ${esc(matched.name)}生肖 · ${esc(matched.branch)}支 · ${esc(matched.wuxing)}行</strong>
              <span class="micro-badge highlight">${esc(yearVal)} 年</span>
            </div>
            <p class="sb" style="margin:4px 0 8px">${esc(matched.desc)}</p>
            <div class="row-between" style="flex-wrap:wrap;gap:6px">
              <span class="micro-badge">三合：${(matched.sanhe || []).map(id => `${LIUHE[id] || id}`).join(' · ')}</span>
              <span class="micro-badge">六合：${LIUHE[matched.liuhe] || matched.liuhe}</span>
            </div>
            <button class="btn-primary" data-open-shengxiao="${matched.id}" style="width:100%;margin-top:10px">查看完整图腾档案 →</button>
          </div>` : `<p class="muted" style="margin:0">输入年份后，这里会亮起你的专属生肖卡。</p>`}
      </section>

      <div class="shengxiao-card-grid">
        ${ANIMALS.map((a, i) => `
          <button class="shengxiao-card ${matchedIdx === i ? 'shengxiao-card-matched' : ''}" data-open-shengxiao="${a.id}" aria-label="${esc(a.name)}生肖详情">
            <div class="shengxiao-card-img-wrap">
              <img src="${a.img}" alt="${esc(a.name)}生肖立绘" loading="lazy" width="270" height="360" />
              <span class="shengxiao-card-branch" aria-hidden="true">${a.branch}</span>
            </div>
            <div class="shengxiao-card-body">
              <div class="row-between">
                <strong>${a.emoji} ${esc(a.name)}</strong>
                <span class="micro-badge">${esc(a.wuxing)}行</span>
              </div>
              <div class="muted" style="font-size:11.5px">${esc(a.en)} · ${esc(a.branch)}支</div>
              <div class="zodiac-traits">${a.traits.slice(0, 2).map(t => `<span>${esc(t)}</span>`).join('')}</div>
            </div>
          </button>`).join('')}
      </div>

      <p class="muted" style="text-align:center;margin:10px 0 4px">生肖内容仅为传统文化趣味与自我觉察参考，不构成专业心理或医疗诊断。</p>`;
  }

  function renderShengxiaoDetail() {
    const a = state.activeShengxiao;
    if (!a) return renderShengxiaoTab();
    setTheme('amber');
    window.AudioEngine.setBgmScene('daylight');
    const claimed = !!state.shengxiaoClaimed[a.id];
    const ANIMALS = window.UNSURE_SHENGXIAO || [];
    const LIUHE = window.UNSURE_SHENGXIAO_LIUHE || {};
    const SANHE_LIST = [a, ...(a.sanhe || []).map(id => ANIMALS.find(x => x.id === id))].filter(Boolean);
    const liuheAnimal = ANIMALS.find(x => x.id === a.liuhe);
    return `
      <div class="back-row">
        <button class="back-btn" id="btnBackToTab">← 返回生肖图腾馆</button>
        <span class="muted">${esc(a.en)} · ${esc(a.branch)}支 · ${esc(a.wuxing)}行</span>
      </div>
      <div class="zodiac-detail-hero">
        <div class="zodiac-detail-img-wrap" style="--zc:#D97706">
          <img src="${a.img}" alt="${esc(a.name)}生肖立绘" width="390" height="520" />
          <span class="zodiac-detail-symbol" aria-hidden="true">${a.branch}</span>
        </div>
        <div class="zodiac-detail-info">
          <div class="zodiac-detail-kicker">${a.emoji} ${esc(a.name)}生肖 · ${esc(a.wuxing)}行属${esc(a.branch)}</div>
          <h2 style="margin:4px 0 8px;font-size:24px;color:#D97706">${esc(a.name)}生肖</h2>
          <p class="guide-prose">${esc(a.desc)}</p>
          <div class="zodiac-keywords">${a.lucky.map(k => `<span class="zodiac-keyword">${esc(k)}</span>`).join('')}</div>
          <div class="zodiac-traits">${a.traits.map(t => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="hero-actions" style="margin-top:14px">
            <button class="btn-primary" id="btnClaimShengxiao" ${claimed ? 'disabled' : ''}>${claimed ? '✓ 已领取生肖徽章' : '领取我的生肖徽章'}</button>
            <button class="btn-secondary" id="btnShengxiaoPoster">生成生肖海报 →</button>
          </div>
        </div>
      </div>

      <section class="report-section" style="margin-top:14px">
        <div class="dim-card-grid">
          <div class="report-section" style="margin-bottom:0">
            <h3>三合贵人</h3>
            <p class="muted" style="margin:0 0 12px">三合局与你天然同频，相处起来省力又开心。</p>
            <div class="zodiac-compat-grid">
              ${SANHE_LIST.map(s => `
                <button class="zodiac-compat-card" data-open-shengxiao="${s.id}" style="--zc:#D97706" aria-label="查看${esc(s.name)}生肖">
                  <img src="${s.img}" alt="${esc(s.name)}生肖" loading="lazy" width="120" height="160" />
                  <div class="zodiac-compat-meta">
                    <strong>${s.emoji} ${esc(s.name)}</strong>
                    <div class="muted" style="font-size:11.5px">${esc(s.branch)}支 · ${esc(s.wuxing)}行</div>
                  </div>
                </button>`).join('')}
            </div>
          </div>
          <div class="report-section" style="margin-bottom:0">
            <h3>六合天选</h3>
            <p class="muted" style="margin:0 0 12px">六合是你命中注定的默契搭子。</p>
            ${liuheAnimal ? `
              <button class="zodiac-compat-card" data-open-shengxiao="${liuheAnimal.id}" style="--zc:#D97706;width:100%" aria-label="查看${esc(liuheAnimal.name)}生肖">
                <img src="${liuheAnimal.img}" alt="${esc(liuheAnimal.name)}生肖" loading="lazy" width="120" height="160" />
                <div class="zodiac-compat-meta">
                  <strong>${liuheAnimal.emoji} ${esc(liuheAnimal.name)}生肖</strong>
                  <div class="muted" style="font-size:11.5px">${esc(liuheAnimal.branch)}支 · ${esc(liuheAnimal.wuxing)}行</div>
                </div>
              </button>` : `<p class="muted" style="margin:0">暂无六合数据。</p>`}
          </div>
        </div>
      </section>

      <section class="report-section" style="margin-top:14px">
        <h3>深层档案 · ${esc(a.archetype || '')}</h3>
        <div class="dim-card-grid">
          <div class="deep-card">
            <div class="deep-kicker">表层人设</div>
            <p>${esc(a.surface)}</p>
          </div>
          <div class="deep-card deep-card-core">
            <div class="deep-kicker">内核真相</div>
            <p>${esc(a.core)}</p>
          </div>
        </div>
        <div class="dim-card-grid" style="margin-top:10px">
          <div class="deep-card">
            <div class="deep-kicker">性格高光</div>
            <p>${esc(a.shine)}</p>
          </div>
          <div class="deep-card deep-card-soft">
            <div class="deep-kicker">隐秘软肋</div>
            <p>${esc(a.softSpot)}</p>
          </div>
        </div>
        <div class="deep-rows" style="margin-top:10px">
          <div class="deep-row"><span class="deep-row-k">爱情模式</span><span>${esc(a.love)}</span></div>
          <div class="deep-row"><span class="deep-row-k">事业搞钱</span><span>${esc(a.career)}</span></div>
          <div class="deep-row"><span class="deep-row-k">社交舒适区</span><span>${esc(a.social)}</span></div>
          <div class="deep-row"><span class="deep-row-k">充电方式</span><span>${esc(a.recharge)}</span></div>
          <div class="deep-row"><span class="deep-row-k">年度提醒</span><span>${esc(a.yearTip)}</span></div>
        </div>
        ${(a.bestMatch || []).length ? `
        <div class="deep-match-block" style="margin-top:12px">
          <div class="deep-kicker">高契合搭配</div>
          ${a.bestMatch.map(m => {
            const ma = ANIMALS.find(x => x.id === m.id);
            return ma ? `<button class="zodiac-compat-card" data-open-shengxiao="${ma.id}" style="--zc:#D97706;width:100%;margin-bottom:8px" aria-label="查看${esc(ma.name)}生肖">
                <img src="${ma.img}" alt="${esc(ma.name)}生肖" loading="lazy" width="120" height="160" />
                <div class="zodiac-compat-meta">
                  <strong>${ma.emoji} ${esc(ma.name)}生肖</strong>
                  <div class="muted" style="font-size:12px;line-height:1.5">${esc(m.note)}</div>
                </div>
              </button>` : '';
          }).join('')}
        </div>` : ''}
        ${(a.sparkMatch || []).length ? `
        <div class="deep-match-block" style="margin-top:10px">
          <div class="deep-kicker">相爱相杀组合</div>
          ${a.sparkMatch.map(m => {
            const ma = ANIMALS.find(x => x.id === m.id);
            return ma ? `<button class="zodiac-compat-card zodiac-compat-spark" data-open-shengxiao="${ma.id}" style="--zc:#D97706;width:100%" aria-label="查看${esc(ma.name)}生肖">
                <img src="${ma.img}" alt="${esc(ma.name)}生肖" loading="lazy" width="120" height="160" />
                <div class="zodiac-compat-meta">
                  <strong>${ma.emoji} ${esc(ma.name)}生肖</strong>
                  <div class="muted" style="font-size:12px;line-height:1.5">${esc(m.note)}</div>
                </div>
              </button>` : '';
          }).join('')}
        </div>` : ''}
      </section>

      ${renderMBTIChemSection(a, 'shengxiao')}

      <div id="shengxiaoPosterWrap"></div>
      <p class="muted" style="text-align:center;margin:10px 0 4px">生肖内容仅为传统文化趣味与自我觉察参考，不构成专业心理或医疗诊断。</p>`;
  }

  function drawShengxiaoPoster(animal, wrapId, mbtiCode) {
    const wrap = document.getElementById(wrapId);
    if (!wrap || !animal) return;
    const posterMbti = mbtiCode && MBTI_INFO[mbtiCode] ? mbtiCode : null;
    const dark = document.documentElement.getAttribute('data-color-mode') === 'dark';
    const W = 1080, H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    canvas.className = 'poster-canvas';
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    if (dark) {
      bg.addColorStop(0, '#120D05'); bg.addColorStop(0.55, '#1C150A'); bg.addColorStop(1, '#241505');
    } else {
      bg.addColorStop(0, '#FFF9F0'); bg.addColorStop(0.55, '#FFF3E2'); bg.addColorStop(1, '#FDE8D0');
    }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const orb = ctx.createRadialGradient(180, 1080, 20, 180, 1080, 460);
    orb.addColorStop(0, 'rgba(217,119,6,0.22)');
    orb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalAlpha = dark ? 0.10 : 0.08;
    ctx.fillStyle = '#D97706';
    ctx.font = '420px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(animal.branch, W / 2, 660);
    ctx.restore();

    const cardX = 90, cardY = 150, cardW = W - 180, cardH = 940;
    ctx.save();
    ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(24,33,47,0.12)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetY = 18;
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 44);
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.05)' : '#FFFFFF';
    ctx.fill();
    ctx.restore();

    const img = new Image();
    img.onload = () => {
      const imgW = cardW - 80, imgH = imgW * (img.height / img.width || 1.333);
      const imgX = cardX + 40, imgY = cardY + 40;
      ctx.save();
      roundRectPath(ctx, imgX, imgY, imgW, imgH, 28);
      ctx.clip();
      ctx.drawImage(img, imgX, imgY, imgW, imgH);
      ctx.restore();
      finishPosterText();
    };
    img.onerror = finishPosterText;
    img.src = animal.img;

    function finishPosterText() {
      const ty = cardY + cardH - 210;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#D97706';
      ctx.font = 'bold 84px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(`${animal.emoji} ${animal.name}生肖`, W / 2, ty);
      ctx.fillStyle = dark ? '#B9A98F' : '#8A6D3B';
      ctx.font = '34px sans-serif';
      ctx.fillText(`${animal.en} · ${animal.branch}支 · ${animal.wuxing}行`, W / 2, ty + 56);
      if (posterMbti && MBTI_INFO[posterMbti]) {
        ctx.fillStyle = '#D97706';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText(`${posterMbti} ${MBTI_INFO[posterMbti]} × ${animal.name}生肖 · 双身份徽章`, W / 2, ty + 106);
        ctx.fillStyle = dark ? '#EFE6D8' : '#18212F';
        ctx.font = '28px sans-serif';
        const traits = animal.traits.join(' · ');
        ctx.fillText(traits.length > 38 ? traits.slice(0, 38) + '…' : traits, W / 2, ty + 156);
        ctx.fillStyle = dark ? '#A08F74' : '#94A3B8';
        ctx.font = '24px sans-serif';
        ctx.fillText('测不准研究所 · UNSURE LAB · 仅供自我觉察与娱乐参考', W / 2, ty + 208);
      } else {
        ctx.fillStyle = dark ? '#EFE6D8' : '#18212F';
        ctx.font = '30px sans-serif';
        const traits = animal.traits.join(' · ');
        ctx.fillText(traits.length > 34 ? traits.slice(0, 34) + '…' : traits, W / 2, ty + 112);
        ctx.fillStyle = dark ? '#A08F74' : '#94A3B8';
        ctx.font = '26px sans-serif';
        ctx.fillText('测不准研究所 · UNSURE LAB · 仅供自我觉察与娱乐参考', W / 2, ty + 170);
      }
      canvas.className = 'poster-canvas allow-save';
      wrap.innerHTML = '';
      wrap.appendChild(canvas);
      attachSaveButton(wrap, canvas, `unsure-lab-shengxiao-${animal.id}${posterMbti ? '-' + posterMbti : ''}.png`);
      toast('生肖海报已生成，长按或右键可保存');
    }
  }

  /* =========================================================================
     v8.2 · 特质拼图 / 双人配对码 / 相处说明书
     ========================================================================= */
  function getMyDims() {
    const mbti = detectUserMBTI() || 'INTP';
    const MBTI_KEYS = Object.keys(MBTI_INFO);
    const mbtiIdx = Math.max(0, MBTI_KEYS.indexOf(mbti));
    let signIdx = 0;
    if (typeof ASTRO !== 'undefined' && ASTRO.getZodiac) {
      const z = ASTRO.getZodiac(state.astroInput.month, state.astroInput.day);
      const arr = window.UNSURE_ZODIAC_SIGNS || [];
      const fi = arr.findIndex(s => s.id === z.id);
      if (fi >= 0) signIdx = fi;
    }
    const sxIdx = shengxiaoIndexForYear(state.astroInput.year);
    const fourthEntry = state.history.find(h => /love-brain|twelve-love|attachment/.test(h.quizId || ''));
    let hash = 0;
    const key = fourthEntry ? String(fourthEntry.resultName || '') : '';
    for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) % 99991;
    return { mbti, mbtiIdx, signIdx, sxIdx, fourth: fourthEntry ? hash % 4 : 3 };
  }

  function buildTraitPuzzle() {
    const h = (re) => state.history.some(x => re.test(x.quizId || ''));
    return [
      { icon: '🧠', label: '核心人格', lit: h(/mbti/), quiz: 'mbti-deep' },
      { icon: '💞', label: '依恋模式', lit: h(/attachment/), quiz: 'attachment' },
      { icon: '💘', label: '爱情观', lit: h(/love-brain|twelve-love|possessive|cheating-line/), quiz: 'love-brain' },
      { icon: '🌊', label: '情绪节律', lit: h(/scale-meq|emotion|mood/), quiz: 'scale-meq' },
      { icon: '🧩', label: '认知风格', lit: h(/iq-logic|big5|disc|riasec/), quiz: 'iq-logic-style' },
      { icon: '✨', label: '星座本命', lit: Object.keys(state.zodiacClaimed).length > 0, tab: 'zodiac' },
      { icon: '🐲', label: '生肖图腾', lit: Object.keys(state.shengxiaoClaimed).length > 0, tab: 'shengxiao' },
      { icon: '🌙', label: '塔罗指引', lit: state.divTarotDrawn, tab: 'divination' }
    ];
  }

  function generatePairCode() {
    const d = getMyDims();
    const pack = (d.mbtiIdx & 15) | ((d.signIdx & 15) << 4) | ((d.sxIdx & 15) << 8) | ((d.fourth & 3) << 12);
    const checksum = pack % 36;
    return pack.toString(36).toUpperCase().padStart(4, '0') + checksum.toString(36).toUpperCase().padStart(1, '0') + 'LAB';
  }

  function decodePairCode(input) {
    const raw = String(input || '').trim().toUpperCase();
    if (!/^[0-9A-Z]{8}$/.test(raw)) return null;
    if (raw.slice(5) !== 'LAB') return null;
    const pack = parseInt(raw.slice(0, 4), 36);
    const checksum = parseInt(raw.slice(4, 5), 36);
    if (!Number.isFinite(pack) || !Number.isFinite(checksum) || checksum !== pack % 36) return null;
    return {
      mbtiIdx: pack & 15,
      signIdx: (pack >> 4) & 15,
      sxIdx: (pack >> 8) & 15,
      fourth: (pack >> 12) & 3
    };
  }

  function computePairScore(a, b) {
    const MBTI_KEYS = Object.keys(MBTI_INFO);
    const mbtiB = MBTI_KEYS[b.mbtiIdx] || 'INTP';
    const SIGNS = window.UNSURE_ZODIAC_SIGNS || [];
    const ANIMALS = window.UNSURE_SHENGXIAO || [];
    const LIUHE = window.UNSURE_SHENGXIAO_LIUHE || {};
    const signA = SIGNS[a.signIdx % (SIGNS.length || 1)];
    const signB = SIGNS[b.signIdx % (SIGNS.length || 1)];
    const animalB = ANIMALS[b.sxIdx % (ANIMALS.length || 1)];
    const animalMe = ANIMALS[a.sxIdx % (ANIMALS.length || 1)];
    let score = 50;
    const lines = [];
    if (a.mbti[0] === mbtiB[0]) { score += 6; lines.push('能量同频：你们恢复电量的方式一致，安静或热闹都能同步切换。'); }
    else { score += 4; lines.push('能量互补：一个外放一个内敛，刚好互为对方的充电桩与静音舱。'); }
    if (a.mbti[2] === mbtiB[2]) { score += 6; lines.push('决策同路：做重要决定时你们的优先级天然对齐，减少拉扯。'); }
    else { score += 5; lines.push('脑心互补：一个讲逻辑一个讲感受，吵完架反而比谁都懂对方。'); }
    const elPair = new Set([signA.elementKey, signB.elementKey]);
    if (signA.elementKey === signB.elementKey) { score += 6; lines.push(`${signA.element}同源：价值观底色相似，很多事不用解释就能对上频道。`); }
    else if (elPair.has('fire') && elPair.has('air') || elPair.has('earth') && elPair.has('water')) { score += 10; lines.push(`${signA.element}×${signB.element}经典搭子：传统命理里的天然助燃与滋养组合。`); }
    else { score += 3; lines.push(`${signA.element}×${signB.element}反差组合：互补大于相似，磨合之后火花更大。`); }
    if (animalB && LIUHE[animalMe.id] === animalB.id) { score += 12; lines.push(`六合天选：你的本命生肖与 TA 的${animalB.name}生肖构成传统六合局。`); }
    else if (animalB && (window.UNSURE_SHENGXIAO || []).find(x => x.id === animalMe.id && (x.sanhe || []).includes(animalB.id))) { score += 8; lines.push(`三合同频：${animalMe.name}与${animalB.name}生肖构成三合局，天生默契搭档。`); }
    else { score += 3; lines.push(`生肖${animalMe.name}×${animalB.name}：没有既定剧本，全靠你们自己写。`); }
    if (a.fourth === b.fourth) { score += 4; }
    score = Math.max(40, Math.min(98, Math.round(score)));
    const level = score >= 85 ? '灵魂共振级' : score >= 72 ? '高契合搭档' : score >= 58 ? '值得磨合期' : '互补修炼系';
    return { score, level, lines: lines.slice(0, 3), mbtiB, signA, signB, animalB, animalMe };
  }

  function renderPairReport(res) {
    if (!res) return '';
    return `
      <div class="pair-report">
        <div class="pair-report-head">
          <span class="micro-badge highlight">双人契合度报告 · 纯本地生成</span>
          <strong class="pair-score">${res.score}% · ${esc(res.level)}</strong>
        </div>
        <div class="pair-dims">
          <div class="pair-dim">我：${esc(res.dimsA.mbti)} · ${esc(res.dimsA.signName)} · ${res.dimsA.sxName}生肖</div>
          <div class="pair-dim">TA：${esc(res.mbtiB)} · ${esc(res.signB ? res.signB.name : '')} · ${res.animalB ? esc(res.animalB.name) : ''}生肖</div>
        </div>
        ${res.lines.map(l => `<p class="pair-line">✦ ${esc(l)}</p>`).join('')}
        <button class="btn-primary" id="btnPairPoster" style="width:100%;margin-top:10px">生成双人配对海报（1080×1440）→</button>
        <div id="pairPosterWrap"></div>
      </div>`;
  }

  function drawPairPoster(dimsA, dimsB, res, wrapId) {
    const wrap = document.getElementById(wrapId);
    if (!wrap) return;
    const dark = document.documentElement.getAttribute('data-color-mode') === 'dark';
    const W = 1080, H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    canvas.className = 'poster-canvas allow-save';
    const ctx = canvas.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, W, H);
    if (dark) { bg.addColorStop(0, '#0B1020'); bg.addColorStop(0.5, '#131A32'); bg.addColorStop(1, '#1D1430'); }
    else { bg.addColorStop(0, '#F6F9FF'); bg.addColorStop(0.5, '#EEF3FF'); bg.addColorStop(1, '#FFF1F6'); }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    const orb = ctx.createRadialGradient(W / 2, 420, 30, W / 2, 420, 460);
    orb.addColorStop(0, 'rgba(99,102,241,0.20)');
    orb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.fillStyle = dark ? '#94A3B8' : '#64748B';
    ctx.font = '600 32px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('测不准研究所 · 双人契合度报告', W / 2, 140);
    ctx.fillStyle = '#6366F1';
    ctx.font = '900 150px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(`${res.score}%`, W / 2, 420);
    ctx.fillStyle = dark ? '#C7D2FE' : '#4338CA';
    ctx.font = '800 44px sans-serif';
    ctx.fillText(res.level, W / 2, 500);
    const drawCol = (cx, title, sub1, sub2, color) => {
      ctx.fillStyle = dark ? 'rgba(255,255,255,0.05)' : '#FFFFFF';
      ctx.save();
      ctx.shadowColor = dark ? 'rgba(0,0,0,0.5)' : 'rgba(24,33,47,0.10)';
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 12;
      roundRectPath(ctx, cx - 190, 600, 380, 300, 34);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = color;
      ctx.font = '900 46px sans-serif';
      ctx.fillText(title, cx, 690);
      ctx.fillStyle = dark ? '#CBD5E1' : '#334155';
      ctx.font = '600 30px sans-serif';
      ctx.fillText(sub1, cx, 760);
      ctx.fillText(sub2, cx, 810);
    };
    drawCol(300, '我', dimsA.mbti, dimsA.signName, '#6366F1');
    drawCol(W - 300, 'TA', res.mbtiB, res.signB ? res.signB.name : '', '#E11D48');
    ctx.fillStyle = dark ? '#E2E8F0' : '#18212F';
    ctx.font = '600 30px sans-serif';
    res.lines.forEach((l, i) => {
      const t = l.length > 24 ? l.slice(0, 24) + '…' : l;
      ctx.fillText(t, W / 2, 1010 + i * 56);
    });
    ctx.fillStyle = dark ? '#7C8DB0' : '#94A3B8';
    ctx.font = '26px sans-serif';
    ctx.fillText('配对码：' + decodeBack(dimsB) + ' · UNSURE LAB · 仅供娱乐与自我觉察', W / 2, H - 90);
    wrap.innerHTML = '';
    wrap.appendChild(canvas);
    attachSaveButton(wrap, canvas, 'unsure-lab-pair-poster.png');
    toast('双人配对海报已生成');
  }

  function decodeBack(dims) {
    const pack = (dims.mbtiIdx & 15) | ((dims.signIdx & 15) << 4) | ((dims.sxIdx & 15) << 8) | ((dims.fourth & 3) << 12);
    return pack.toString(36).toUpperCase().padStart(4, '0') + (pack % 36).toString(36).toUpperCase() + 'LAB';
  }

  function buildMyManual(dims) {
    const SIGNS = window.UNSURE_ZODIAC_SIGNS || [];
    const ANIMALS = window.UNSURE_SHENGXIAO || [];
    const sign = SIGNS[dims.signIdx % (SIGNS.length || 1)] || SIGNS[0];
    const animal = ANIMALS[dims.sxIdx % (ANIMALS.length || 1)] || ANIMALS[0];
    const eChar = dims.mbti[0];
    const tChar = dims.mbti[2];
    const rules = [
      `认可我的节奏：${sign.name}的「${sign.traits[0]}」是出厂设置，不是缺点——顺着我的节奏推，比催我改变有用一百倍。`,
      `把话直说：${tChar === 'T' ? '我天生先处理事实再处理情绪，有话请直说，绕弯子反而让我紧张。' : '我需要先被理解再被纠正，开口前先接住我的感受，后面都好商量。'}`,
      eChar === 'E' ? '约我出门：我的电量来自人和事，哪怕我嘴上说累，出门后你会看到一个满血的我。' : '给我留空间：我的电量来自独处，消失几小时不是疏远，是在充电——回来时状态更好。',
      `守约与护短：${animal.name}生肖的我在乎「被当回事」，答应我的事请做到，我会加倍还你。`
    ];
    return {
      sign, animal,
      rules,
      minefield: sign.softSpot,
      recharge: sign.recharge,
      mbtiLine: `${dims.mbti} ${MBTI_INFO[dims.mbti] || ''} · ${sign.name} · ${animal.name}生肖`
    };
  }

  function drawManualPoster(manual, wrapId) {
    const wrap = document.getElementById(wrapId);
    if (!wrap) return;
    const dark = document.documentElement.getAttribute('data-color-mode') === 'dark';
    const W = 1080, H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    canvas.className = 'poster-canvas allow-save';
    const ctx = canvas.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, W, H);
    if (dark) { bg.addColorStop(0, '#12100A'); bg.addColorStop(0.5, '#1B180E'); bg.addColorStop(1, '#241B08'); }
    else { bg.addColorStop(0, '#FFFBF2'); bg.addColorStop(0.5, '#FFF6E8'); bg.addColorStop(1, '#FDEBD2'); }
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    const orb = ctx.createRadialGradient(180, 240, 20, 180, 240, 420);
    orb.addColorStop(0, 'rgba(217,119,6,0.18)');
    orb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, W, H);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#D97706';
    ctx.font = '900 64px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('我的相处说明书', W / 2, 170);
    ctx.fillStyle = dark ? '#B9A98F' : '#8A6D3B';
    ctx.font = '600 32px sans-serif';
    ctx.fillText(manual.mbtiLine, W / 2, 240);
    ctx.fillStyle = dark ? '#F5E9D6' : '#18212F';
    ctx.font = '800 40px sans-serif';
    ctx.fillText('四条黄金法则', W / 2, 340);
    ctx.font = '600 29px "PingFang SC", "Microsoft YaHei", sans-serif';
    manual.rules.forEach((r, i) => {
      const lines = [];
      let cur = '';
      for (const ch of r) {
        if (cur.length >= 22) { lines.push(cur); cur = ''; }
        cur += ch;
      }
      if (cur) lines.push(cur);
      ctx.textAlign = 'left';
      ctx.fillStyle = dark ? '#F0E4CE' : '#2B2416';
      let y = 400 + i * 150;
      ctx.fillText(`${i + 1}. ${lines[0]}`, 120, y);
      lines.slice(1, 2).forEach((l, j) => ctx.fillText(l, 156, y + 44));
      ctx.textAlign = 'center';
    });
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E11D48';
    ctx.font = '800 40px sans-serif';
    ctx.fillText('隐秘雷区', W / 2, 1040);
    ctx.fillStyle = dark ? '#F0E4CE' : '#2B2416';
    ctx.font = '600 29px "PingFang SC", "Microsoft YaHei", sans-serif';
    const mf = manual.minefield.length > 44 ? manual.minefield.slice(0, 44) + '…' : manual.minefield;
    ctx.fillText(mf.length > 22 ? mf.slice(0, 22) : mf, W / 2, 1096);
    if (mf.length > 22) ctx.fillText(mf.slice(22), W / 2, 1140);
    ctx.fillStyle = '#059669';
    ctx.font = '800 40px sans-serif';
    ctx.fillText('最佳充电方式', W / 2, 1220);
    ctx.fillStyle = dark ? '#F0E4CE' : '#2B2416';
    ctx.font = '600 29px "PingFang SC", "Microsoft YaHei", sans-serif';
    const rc = manual.recharge.length > 44 ? manual.recharge.slice(0, 44) + '…' : manual.recharge;
    ctx.fillText(rc.length > 22 ? rc.slice(0, 22) : rc, W / 2, 1276);
    if (rc.length > 22) ctx.fillText(rc.slice(22), W / 2, 1320);
    ctx.fillStyle = dark ? '#A08F74' : '#94A3B8';
    ctx.font = '24px sans-serif';
    ctx.fillText('测不准研究所 · UNSURE LAB · 仅供自我觉察与娱乐参考', W / 2, H - 70);
    wrap.innerHTML = '';
    wrap.appendChild(canvas);
    attachSaveButton(wrap, canvas, 'unsure-lab-manual-poster.png');
    toast('相处说明书海报已生成');
  }


  function renderDivinationTab() {
    setTheme('violet');
    window.AudioEngine.setBgmScene('quiet');
    const D = window.UNSURE_DIVINATION || { tarot: [], answers: [], answerCats: [] };
    const TAROT = D.tarot || [];
    const POSITIONS = [
      { key: 'past', label: '过去', hint: '影响你此刻的旧事' },
      { key: 'present', label: '现在', hint: '此刻最该看清的卡点' },
      { key: 'future', label: '未来', hint: '接下来三个月的风向' }
    ];
    const drawn = state.divTarotDrawn ? state.divTarot : [];
    const coins = state.divCoins || null;
    const hex = state.divHex || null;
    const cats = D.answerCats || [];
    const catName = (cid) => { const c = cats.find(x => x.id === cid); return c ? c.name : cid; };
    const catEmoji = (cid) => { const c = cats.find(x => x.id === cid); return c ? c.emoji : '✦'; };
    const answerList = state.divAnswerCat === 'all' ? D.answers : D.answers.filter(x => x.cat === state.divAnswerCat);
    const drawnAnswer = state.divAnswer || null;

    return `
      <div class="sec-head" style="margin-top:2px">
        <h2 class="sec-title">${ICONS.spark || ''} 占卜仪式馆</h2>
        <span class="sec-sub">塔罗三张 · 六爻起卦 · 灵签答书</span>
      </div>

      <section class="report-section">
        <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap;gap:6px">
          <h3 style="margin:0">大阿卡纳 · 三张占卜</h3>
          <button class="btn-primary" id="btnDrawTarot" ${state.divTarotDrawn ? 'disabled' : ''}>${state.divTarotDrawn ? '✓ 已抽三张' : '抽三张塔罗'}</button>
        </div>
        <p class="muted" style="margin:0 0 12px">默念你拿不准的事，点击抽取过去 / 现在 / 未来三张牌。</p>
        <div class="tarot-spread art-protect">
          ${POSITIONS.map((p, i) => {
            const d = drawn[i];
            const card = d ? TAROT.find(t => t.id === d.card) : null;
            return `
              <div class="tarot-slot">
                <div class="tarot-slot-label">${esc(p.label)}<span class="muted" style="font-size:11px;display:block">${esc(p.hint)}</span></div>
                <button class="tarot-card ${card ? 'flipped' : ''}" data-tarot-slot="${i}" ${card ? 'disabled' : ''} aria-label="${esc(p.label)}塔罗牌">
                  <div class="tarot-inner">
                    <div class="tarot-face tarot-back" aria-hidden="true">
                      <img src="${D.tarotBack || './assets/tarot/tarot-back.webp'}" alt="" draggable="false" class="tarot-back-img" width="480" height="720" />
                    </div>
                    ${card ? `
                      <div class="tarot-face tarot-front" style="--tc:${d.reversed ? '#94A3B8' : '#7C3AED'}" aria-hidden="true">
                        <img src="${card.img}" alt="${esc(card.name)}大阿卡纳立绘" draggable="false" class="tarot-front-img ${d.reversed ? 'tarot-reversed' : ''}" width="480" height="720" />
                        <span class="tarot-overlay">
                          <span class="tarot-badge ${d.reversed ? 'tarot-badge-rev' : ''}">${d.reversed ? '逆位 REVERSED' : '正位 UPRIGHT'}</span>
                          <strong class="tarot-name-over">${card.num} · ${esc(card.name)}</strong>
                        </span>
                      </div>` : `<div class="tarot-face tarot-front tarot-empty" aria-hidden="true"><span>?</span></div>`}
                  </div>
                </button>
                ${card ? `<p class="tarot-meaning"><strong>${esc(card.name)} · ${d.reversed ? '逆位' : '正位'}</strong><br>${esc(d.reversed ? card.reversed : card.upright)}</p>` : ''}
              </div>`;
          }).join('')}
        </div>
        ${drawn.length === 3 ? `<button class="btn-secondary" id="btnRedrawTarot" style="width:100%">重新洗牌再抽一次</button>` : ''}
      </section>

      <section class="report-section">
        <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap;gap:6px">
          <h3 style="margin:0">赛博六爻 · 六枚铜钱起卦</h3>
          <button class="btn-primary" id="btnCastCoins" ${coins ? 'disabled' : ''}>${coins ? '✓ 已起卦' : '掷六爻起卦'}</button>
        </div>
        <p class="muted" style="margin:0 0 12px">默念一件拿不准的事，六枚铜钱定阴阳，自动成卦。</p>
        <div class="coin-row">
          ${(coins || new Array(6).fill(null)).map((c, i) => `
            <div class="coin ${c === 1 ? 'coin-heads' : c === 0 ? 'coin-tails' : ''}" aria-hidden="true">
              ${c === null ? '' : (c === 1 ? '正' : '反')}
            </div>`).join('')}
        </div>
        ${hex ? `
          <div class="hexagram-box" style="margin-top:14px">
            <div style="font-size:11px;letter-spacing:1.2px;color:#94A3B8">I-CHING · 六爻灵感签</div>
            <div class="hex-lines">
              ${hex.lines.map(l => l === 1 ? `<div class="hex-line"></div>` : `<div class="hex-line yin"><span></span><span></span><span></span></div>`).join('')}
            </div>
            <div style="font-size:21px;font-weight:900;margin-bottom:3px">${esc(hex.name)}</div>
            <div style="font-size:12px;color:#38BDF8;font-weight:750;margin-bottom:8px">${esc(hex.tag)}</div>
            <p style="margin:0 0 10px;font-size:12.8px;color:#E2E8F0;line-height:1.55;text-align:left">${esc(hex.modern)}</p>
            <div style="padding:8px 10px;border-radius:10px;background:rgba(255,255,255,0.08);font-size:12px;color:#FDE68A;text-align:left">
              <strong>今日行动签：</strong>${esc(hex.advice)}
            </div>
          </div>` : `<p class="muted" style="margin:8px 0 0">六爻未定，点击上方按钮掷钱成卦。</p>`}
      </section>

      <section class="report-section">
        <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap;gap:6px">
          <h3 style="margin:0">灵签答书</h3>
          <button class="btn-primary" id="btnDrawAnswer">${drawnAnswer ? '✓ 已抽灵签' : '抽一支灵签'}</button>
        </div>
        <div class="zodiac-filter-row" role="group" aria-label="灵签分类">
          <button class="zodiac-filter-chip ${state.divAnswerCat === 'all' ? 'active' : ''}" data-div-cat="all" aria-pressed="${state.divAnswerCat === 'all'}">全部</button>
          ${cats.map(c => `<button class="zodiac-filter-chip ${state.divAnswerCat === c.id ? 'active' : ''}" data-div-cat="${c.id}" aria-pressed="${state.divAnswerCat === c.id}">${c.emoji} ${esc(c.name)}</button>`).join('')}
        </div>
        ${drawnAnswer ? `
          <div class="answer-draw-card">
            <div class="answer-draw-head">
              <span class="micro-badge highlight">${catEmoji(drawnAnswer.cat)} ${esc(catName(drawnAnswer.cat))} · 灵签</span>
              <strong>${esc(drawnAnswer.title)}</strong>
            </div>
            <p class="answer-verse">「${esc(drawnAnswer.verse)}」</p>
            <p class="answer-advice">${esc(drawnAnswer.advice)}</p>
          </div>` : ''}
        <div class="answer-grid">
          ${answerList.map((a, i) => `
            <button class="answer-item ${drawnAnswer && drawnAnswer.title === a.title ? 'answer-item-drawn' : ''}" data-answer-idx="${i}">
              <span class="answer-cat">${catEmoji(a.cat)} ${esc(catName(a.cat))}</span>
              <strong>${esc(a.title)}</strong>
              <span class="muted answer-verse-mini">「${esc(a.verse)}」</span>
            </button>`).join('')}
        </div>
      </section>

      <p class="wiki-disclaimer" style="text-align:center;margin:10px 0 4px">占卜结果仅供娱乐与自我觉察参考，理性决策由你掌舵，不构成专业心理或医疗诊断。</p>`;
  }

  function castIChingCoins() {
    const coins = [];
    for (let i = 0; i < 6; i++) coins.push(Math.random() < 0.5 ? 1 : 0);
    const lines = coins.slice().reverse(); // bottom line first
    const HEX = (typeof ASTRO !== 'undefined' && ASTRO.HEXAGRAMS) || [];
    const hex = HEX.find(h => Array.isArray(h.lines) && h.lines.length === 6 && h.lines.every((l, idx) => l === lines[idx]))
      || HEX[Math.abs(coins.join('') | 0) % HEX.length] || HEX[0];
    state.divCoins = coins;
    state.divHex = hex;
  }

  /* =========================================================================
     MASTER RENDER & EVENT BINDING
     ========================================================================= */
  function render() {
    const stage = document.getElementById('mainStage');
    if (!stage) return;

    if (state.view === 'guide') stage.innerHTML = renderGuidePage();
    else if (state.view === 'quiz') stage.innerHTML = renderQuizStage();
    else if (state.view === 'report') stage.innerHTML = renderReportView();
    else if (state.view === 'sim_run') stage.innerHTML = renderSimRunner();
    else if (state.view === 'social_editor') stage.innerHTML = renderSocialEditor();
    else if (state.view === 'social_play') stage.innerHTML = renderSocialPlay();
    else if (state.view === 'persona_detail') stage.innerHTML = renderPersonaDetailView();
    else if (state.view === 'zodiac_detail') stage.innerHTML = renderZodiacDetail();
    else if (state.view === 'shengxiao_detail') stage.innerHTML = renderShengxiaoDetail();
    else {
      if (state.tab === 'home') stage.innerHTML = renderHome();
      else if (state.tab === 'zodiac') stage.innerHTML = renderZodiacTab();
      else if (state.tab === 'shengxiao') stage.innerHTML = renderShengxiaoTab();
      else if (state.tab === 'divination') stage.innerHTML = renderDivinationTab();
      else if (state.tab === 'lab') stage.innerHTML = renderLabTab();
      else if (state.tab === 'wiki') stage.innerHTML = renderWikiTab();
      else if (state.tab === 'room') stage.innerHTML = renderRoomTab();
    }

    if (state.blindBoxQuiz) {
      stage.insertAdjacentHTML('beforeend', renderBlindBoxModal());
    }
    syncNavUI();
    syncHashAndTitle();
    bindViewEvents();
    if (state.view === 'report' && state.reportTab === 'ticket' && state.activeReport) {
      renderPosterAsync(state.activeReport, state.activeQuiz);
    }
    if (!state.blindBoxQuiz) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  let _advanceTimer = null;
  function clearAdvanceTimer() {
    if (_advanceTimer) {
      clearTimeout(_advanceTimer);
      _advanceTimer = null;
    }
  }

  function advanceOrStay() {
    clearAdvanceTimer();
    if (!state.activeQuiz || !Array.isArray(state.activeQuiz.questions)) return;
    saveQuizDraft();
    const total = state.activeQuiz.questions.length;
    const currentIdx = Math.max(0, Math.min(total - 1, Number(state.qIndex) || 0));
    state.qIndex = currentIdx;
    if (currentIdx < total - 1) {
      const activeId = state.activeQuiz.id;
      _advanceTimer = setTimeout(() => {
        _advanceTimer = null;
        if (state.view !== 'quiz' || !state.activeQuiz || state.activeQuiz.id !== activeId) return;
        const maxIdx = state.activeQuiz.questions.length - 1;
        if (state.qIndex < maxIdx) {
          state.qIndex = Math.min(maxIdx, state.qIndex + 1);
          saveQuizDraft();
          render();
        }
      }, 210);
    } else {
      render();
    }
  }

  function finishQuizAndShowReport() {
    clearAdvanceTimer();
    const q = state.activeQuiz;
    const scores = window.ScoringEngine.computeScores(q, state.answers);
    const report = window.ScoringEngine.buildReport(q, scores);
    clearQuizDraft();
    state.activeReport = report;
    state.reportTab = 'charts';
    recordResult(report);
    state.view = 'report';
    render();
  }

  async function renderPosterAsync(report, quiz) {
    const slot = document.getElementById('ticketSlot');
    if (!slot || !window.PosterEngine) return;
    const url = await window.PosterEngine.generateTicket(report, quiz, state.nick);
    slot.innerHTML = `<img src="${url}" alt="测不准研究所光影票根" />`;
    attachSaveButton(slot, null, `unsure-lab-ticket-${(report.quizId || 'ticket')}.png`, url);
  }

  // v8.2 P1-1 · 分享产物保存按钮（canvas 直存；dataURL 图片兜底）
  function attachSaveButton(wrap, canvas, filename, dataUrl) {
    if (!wrap || wrap.querySelector('.poster-save-btn')) return;
    const btn = document.createElement('button');
    btn.className = 'btn-secondary poster-save-btn allow-save';
    btn.type = 'button';
    btn.textContent = '保存图片到本地 ↓';
    btn.setAttribute('aria-label', '保存分享图片到本地');
    btn.onclick = () => {
      try {
        const href = canvas ? canvas.toDataURL('image/png') : dataUrl;
        if (!href) throw new Error('no data');
        const a = document.createElement('a');
        a.href = href;
        a.download = filename || 'unsure-lab-poster.png';
        a.click();
        toast('海报已保存到本地');
      } catch (_) {
        toast('该图片请长按或右键选择「保存图片」');
      }
    };
    wrap.appendChild(btn);
  }

  function bindLockSimButton() {
    const lockSim = document.getElementById('btnLockSimReport');
    if (!lockSim) return;
    lockSim.onclick = () => {
      window.AudioEngine.reveal();
      const sim = state.activeSim;
      const res = sim.evaluate(state.simVals);
      let minIdx = 0;
      res.scores.forEach((sc, i) => { if (sc < res.scores[minIdx]) minIdx = i; });
      const dragDim = res.dims[minIdx] ? res.dims[minIdx].name : '核心变量';

      const rep = {
        reportKind: 'sim',
        simScore: res.score,
        simUnit: res.unit,
        quizId: sim.id,
        quizTitle: sim.title,
        avatarKey: sim.avatarKey,
        kicker: `现实推演诊断 · ${sim.shortTitle}`,
        name: res.tier,
        quote: res.quote,
        tags: res.metrics.map(m => `${m.k} ${m.v}`),
        dims: res.dims,
        scores: res.scores,
        tension: `综合推演得分 ${res.score}${res.unit}。当前最明显的拖累杠杆是「${dragDim}」（仅 ${res.scores[minIdx]}%），只需针对性优化这一项，整体体感就会明显回升。`,
        scenes: [
          { title: '现实坐标定位', body: `综合推演处于「${res.tier}」区间，${res.metrics.map(m => `${m.k}为${m.v}`).join('，')}。` },
          { title: '第一优先杠杆', body: `当前「${dragDim}」权重得分最低（${res.scores[minIdx]}%），是眼下投入产出比最高的改善切口。` },
          { title: '同频对照玩法', body: '切换到「光影票根」标签页长按存图，发给朋友或同事比比大家的真实水位。' }
        ],
        gift: '你愿意用透明参数直面现实，而不是靠模糊焦虑内耗。',
        friction: '单一指标过高时容易掩盖隐性情绪成本，建议每季度回来复测一次。',
        advice: `本周先盯住「${dragDim}」这一条滑块，设定一个可量化改善 10% 的小动作。`,
        artifactName: sim.artifactName,
        artifactEmoji: sim.artifactEmoji,
        dimBreakdown: res.dims.map((d, i) => ({
          name: d.name,
          short: d.short,
          score: res.scores[i],
          text: i === minIdx ? `当前主要短板项（${res.scores[i]}%），优先改善此项收益最高。` : `当前分项表现 ${res.scores[i]}%。`
        }))
      };
      state.activeQuiz = null;
      state.activeReport = rep;
      state.reportTab = 'charts';
      state.compareFriend = null;
      recordResult(rep);
      state.view = 'report';
      render();
    };
  }


  let heroTimer = null;
  function setupHeroCarousel() {
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
    const box = document.getElementById('heroCarousel');
    if (!box) return;
    function setSlide(nextIdx) {
      state.heroSlideIdx = ((nextIdx % 3) + 3) % 3;
      box.querySelectorAll('.hero-slide').forEach(el => {
        el.classList.toggle('active', Number(el.getAttribute('data-slide-idx')) === state.heroSlideIdx);
      });
      box.querySelectorAll('.hero-dot').forEach(dot => {
        const active = Number(dot.getAttribute('data-hero-dot')) === state.heroSlideIdx;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }
    box.querySelectorAll('[data-hero-dot]').forEach(dot => {
      dot.onclick = () => {
        setSlide(Number(dot.getAttribute('data-hero-dot')));
        if (window.AudioEngine) window.AudioEngine.tap();
      };
    });
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');
    if (prevBtn) prevBtn.onclick = () => { setSlide(state.heroSlideIdx - 1); if (window.AudioEngine) window.AudioEngine.tap(); };
    if (nextBtn) nextBtn.onclick = () => { setSlide(state.heroSlideIdx + 1); if (window.AudioEngine) window.AudioEngine.tap(); };

    document.querySelectorAll('[data-quick-search]').forEach(btn => {
      btn.onclick = () => {
        state.search = btn.getAttribute('data-quick-search') || '';
        if (window.AudioEngine) window.AudioEngine.tap();
        render();
      };
    });

    // v8.2 · 全端手势：触控/鼠标拖拽切图 + 方向键 + 交互期暂停自动轮播
    let interacted = false;
    const pauseAuto = () => { interacted = true; };
    const resumeAuto = () => { interacted = false; };

    // 键盘方向键（轮播可聚焦）
    if (!box.hasAttribute('tabindex')) box.setAttribute('tabindex', '0');
    box.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { setSlide(state.heroSlideIdx - 1); pauseAuto(); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { setSlide(state.heroSlideIdx + 1); pauseAuto(); e.preventDefault(); }
    });

    // Pointer Events 统一触控滑动与鼠标拖拽（跟手阻尼反馈）
    let pDown = false, pStartX = 0, pStartY = 0, pDx = 0, pMoved = false;
    const activeSlide = () => box.querySelector('.hero-slide.active');
    box.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pDown = true; pMoved = false; pDx = 0;
      pStartX = e.clientX; pStartY = e.clientY;
      pauseAuto();
      try { box.setPointerCapture(e.pointerId); } catch (_) {}
    });
    box.addEventListener('pointermove', (e) => {
      if (!pDown) return;
      const dx = e.clientX - pStartX;
      const dy = e.clientY - pStartY;
      pDx = dx;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        pMoved = true;
        const sl = activeSlide();
        if (sl) sl.style.transform = `translateX(${dx * 0.16}px)`; // 跟手阻尼微位移
      }
    });
    const finishPointer = (e) => {
      if (!pDown) return;
      pDown = false;
      const sl = activeSlide();
      if (sl) { sl.style.transform = ''; }
      const dx = pDx;
      const dy = e.clientY - pStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        setSlide(state.heroSlideIdx + (dx < 0 ? 1 : -1));
        if (window.AudioEngine) window.AudioEngine.tap();
        // 拖动切图后拦截可能误触发的内部点击（CTA/立绘）
        const killer = (ev) => { ev.preventDefault(); ev.stopPropagation(); box.removeEventListener('click', killer, true); };
        box.addEventListener('click', killer, true);
        setTimeout(() => box.removeEventListener('click', killer, true), 120);
      }
      pMoved = false; pDx = 0;
      setTimeout(resumeAuto, 400); // 松手后恢复自动轮播
    };
    box.addEventListener('pointerup', finishPointer);
    box.addEventListener('pointercancel', finishPointer);

    // 触控端原生 touch 兜底（部分安卓 WebView Pointer Events 不连续）
    let tStartX = 0, tStartY = 0, tValid = false;
    box.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      tStartX = e.touches[0].clientX; tStartY = e.touches[0].clientY; tValid = true;
      pauseAuto();
    }, { passive: true });
    box.addEventListener('touchmove', (e) => {
      if (!tValid || !e.touches || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - tStartX;
      const dy = e.touches[0].clientY - tStartY;
      // 横向意图明确时阻止页面纵向滚动干扰
      if (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.2 && e.cancelable) e.preventDefault();
    }, { passive: false });
    box.addEventListener('touchend', (e) => {
      if (!tValid) return;
      tValid = false;
      const t = e.changedTouches && e.changedTouches[0];
      if (!t) return;
      const dx = t.clientX - tStartX;
      const dy = t.clientY - tStartY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        setSlide(state.heroSlideIdx + (dx < 0 ? 1 : -1));
        if (window.AudioEngine) window.AudioEngine.tap();
      }
      setTimeout(resumeAuto, 400);
    });

    const reduced = document.documentElement.getAttribute('data-motion') === 'reduced' ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (!reduced) {
      let paused = false;
      box.addEventListener('mouseenter', () => { paused = true; });
      box.addEventListener('mouseleave', () => { paused = false; });
      box.addEventListener('focusin', () => { paused = true; });
      box.addEventListener('focusout', () => { paused = false; });
      heroTimer = setInterval(() => {
        if (!paused && !interacted && document.getElementById('heroCarousel')) {
          setSlide(state.heroSlideIdx + 1);
        }
      }, 7000);
    }
  }

  // v8.2 · 桌面端横滑容器 drag-to-scroll（含分类条/立绘横排/筛选行）
  function setupDragToScroll() {
    const selectors = ['.mood-strip', '.home-persona-strip', '.lab-subtabs', '.zodiac-filter-row', '.mbti-chip-row'];
    selectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        if (el.__dragScrollBound) return;
        el.__dragScrollBound = true;
        el.setAttribute('data-hscroll', '');
        let down = false, startX = 0, startLeft = 0, moved = false;
        el.addEventListener('pointerdown', (e) => {
          if (e.pointerType !== 'mouse' || e.button !== 0) return;
          down = true; moved = false;
          startX = e.clientX; startLeft = el.scrollLeft;
        });
        el.addEventListener('pointermove', (e) => {
          if (!down) return;
          const dx = e.clientX - startX;
          if (Math.abs(dx) > 4) { moved = true; el.classList.add('hscroll-dragging'); }
          el.scrollLeft = startLeft - dx;
        });
        const up = () => { down = false; el.classList.remove('hscroll-dragging'); };
        el.addEventListener('pointerup', up);
        el.addEventListener('pointerleave', up);
        el.addEventListener('click', (e) => {
          if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
        }, true);
      });
    });
  }

  function bindViewEvents() {
    // Search input
    setupHeroCarousel();
    setupDragToScroll();
    const searchEl = document.getElementById('searchInput');
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        state.search = e.target.value;
        render();
        const fresh = document.getElementById('searchInput');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }
    const clearBtn = document.getElementById('btnClearSearch');
    if (clearBtn) clearBtn.onclick = () => { state.search = ''; render(); };

    // Mood / Category tabs
    document.querySelectorAll('[data-mood]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.search = '';
        state.mood = btn.getAttribute('data-mood');
        render();
      };
    });

    // Report 3-tab switcher
    document.querySelectorAll('[data-rtab]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.reportTab = btn.getAttribute('data-rtab');
        render();
      };
    });

    // Draft resume / discard bindings
    const btnResume = document.getElementById('btnResumeDraft');
    if (btnResume) {
      btnResume.onclick = () => {
        const d = loadQuizDraft();
        const q = d && QUIZZES.find(x => x.id === d.quizId);
        if (!q) { clearQuizDraft(); render(); return; }
        window.AudioEngine.tap();
        state.activeQuiz = q;
        state.answers = d.answers.slice();
        state.qIndex = Math.max(0, Math.min(q.questions.length - 1, d.qIndex || 0));
        state.view = 'quiz';
        render();
      };
    }
    const btnDiscard = document.getElementById('btnDiscardDraft');
    if (btnDiscard) {
      btnDiscard.onclick = () => {
        clearQuizDraft();
        toast('已清除未完成的答题进度');
        render();
      };
    }

    // Astro & I-Ching bindings with strict date clamping (P2-8)
    ['astroYear', 'astroMonth', 'astroDay', 'astroShichen'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.onchange = () => {
        const rawY = Number(document.getElementById('astroYear').value);
        const rawM = Number(document.getElementById('astroMonth').value);
        const rawD = Number(document.getElementById('astroDay').value);
        const rawS = Number(document.getElementById('astroShichen').value);
        const y = Math.max(1940, Math.min(2035, Number.isFinite(rawY) ? Math.round(rawY) : 1998));
        const m = Math.max(1, Math.min(12, Number.isFinite(rawM) ? Math.round(rawM) : 6));
        const maxDay = new Date(y, m, 0).getDate();
        const d = Math.max(1, Math.min(maxDay, Number.isFinite(rawD) ? Math.round(rawD) : 18));
        const s = Math.max(0, Math.min(11, Number.isFinite(rawS) ? Math.round(rawS) : 6));
        if (y !== rawY || m !== rawM || d !== rawD) {
          toast(`出生日期已自动校准为 ${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
        }
        state.astroInput = { year: y, month: m, day: d, shichen: s };
        window.AudioEngine.tap();
        render();
      };
    });
    const hexInp = document.getElementById('hexQuestionInput');
    if (hexInp) hexInp.oninput = (e) => { state.hexQuestion = e.target.value; };
    const drawHex = document.getElementById('btnDrawHex');
    if (drawHex) {
      drawHex.onclick = () => {
        window.AudioEngine.reveal();
        state.activeHex = ASTRO.drawHexagram(state.hexQuestion + Math.random());
        render();
      };
    }

    // Wiki bindings
    const wikiSearchEl = document.getElementById('wikiSearchInput');
    if (wikiSearchEl) {
      wikiSearchEl.addEventListener('input', (e) => {
        state.wikiSearch = e.target.value;
        render();
        const fresh = document.getElementById('wikiSearchInput');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }
    const clearWikiBtn = document.getElementById('btnClearWikiSearch');
    if (clearWikiBtn) clearWikiBtn.onclick = () => { state.wikiSearch = ''; render(); };
    document.querySelectorAll('[data-wikicat]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.wikiSearch = '';
        state.wikiCat = btn.getAttribute('data-wikicat');
        render();
      };
    });
    document.querySelectorAll('[data-wiki-jump]').forEach(btn => {
      btn.onclick = () => {
        state.wikiOpenId = btn.getAttribute('data-wiki-jump');
        if (window.AudioEngine) window.AudioEngine.tap();
        render();
        setTimeout(() => {
          const openCard = document.querySelector('.wiki-card.is-open');
          if (openCard) openCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      };
    });
    document.querySelectorAll('[data-wiki-copy]').forEach(btn => {
      btn.onclick = () => {
        const wid = btn.getAttribute('data-wiki-copy');
        const entry = WIKI.items.find(x => x.id === wid);
        if (!entry) return;
        const acts = (entry.actions || []).map((a, i) => `${i + 1}. ${a}`).join('\n');
        const note = `【${entry.title}】\n${entry.summary}\n\n反制心法：\n${acts}\n—— 测不准研究所 · 深度心理科普大典 (ce.libiubiu.com)`;
        copyText(note, '已复制本篇深度笔记');
      };
    });
    if (typeof window._updateReadingBar === 'function') window._updateReadingBar();
    document.querySelectorAll('[data-wiki-toggle]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        const id = btn.getAttribute('data-wiki-toggle');
        state.wikiOpenId = state.wikiOpenId === id ? null : id;
        render();
      };
    });

    // Blind Box Triggers (Home + Room + Category)
    const openBlindBox = (catId) => {
      window.AudioEngine.tap();
      state.blindBoxCat = catId || null;
      state.blindBoxQuiz = pickBlindBoxQuiz(catId || null, null);
      render();
      announceA11y(state.blindBoxQuiz ? `已为你抽取灵魂盲盒：${state.blindBoxQuiz.title}` : '盲盒抽取完成');
    };
    const btnBlindBox = document.getElementById('btnBlindBox');
    if (btnBlindBox) btnBlindBox.onclick = () => openBlindBox(null);
    const btnRoomBlindBox = document.getElementById('btnRoomBlindBox');
    if (btnRoomBlindBox) btnRoomBlindBox.onclick = () => openBlindBox(null);
    document.querySelectorAll('[data-blindbox-cat]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        openBlindBox(btn.getAttribute('data-blindbox-cat'));
      };
    });
    const btnBlindBoxReroll = document.getElementById('btnBlindBoxReroll');
    if (btnBlindBoxReroll) {
      btnBlindBoxReroll.onclick = () => {
        window.AudioEngine.tap();
        const prevId = state.blindBoxQuiz ? state.blindBoxQuiz.id : null;
        state.blindBoxQuiz = pickBlindBoxQuiz(state.blindBoxCat, prevId);
        render();
        announceA11y(state.blindBoxQuiz ? `已换一题：${state.blindBoxQuiz.title}` : '已重新抽取');
      };
    }
    const closeBlindBox = () => {
      window.AudioEngine.back();
      state.blindBoxQuiz = null;
      state.blindBoxCat = null;
      render();
    };
    const btnBlindBoxClose = document.getElementById('btnBlindBoxClose');
    if (btnBlindBoxClose) btnBlindBoxClose.onclick = closeBlindBox;
    const blindBoxBackdrop = document.getElementById('blindBoxBackdrop');
    if (blindBoxBackdrop) {
      blindBoxBackdrop.onclick = (e) => {
        if (e.target === blindBoxBackdrop) closeBlindBox();
      };
    }

    // Collection Wall Category Jump
    document.querySelectorAll('[data-jump-cat]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.tab = 'home';
        state.view = 'tab';
        state.search = '';
        state.mood = btn.getAttribute('data-jump-cat') || 'all';
        render();
      };
    });

    // v8.2 · 分类分区展开/收起
    document.querySelectorAll('[data-expand-mood]').forEach(btn => {
      btn.onclick = () => {
        const mood = btn.getAttribute('data-expand-mood');
        window.AudioEngine.tap();
        if (state.expandedMoods.has(mood)) state.expandedMoods.delete(mood);
        else state.expandedMoods.add(mood);
        render();
      };
    });

    // v8.2 · 8 宫格「双人配对」直达实验室·双人互考舱
    document.querySelectorAll('[data-lab-go]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.tab = 'lab';
        state.labSub = btn.getAttribute('data-lab-go') || 'social';
        state.view = 'tab';
        render();
      };
    });

    // Open Quiz Guide
    document.querySelectorAll('[data-open-quiz]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        const id = btn.getAttribute('data-open-quiz');
        const found = QUIZZES.find(x => x.id === id);
        if (!found) return;
        state.blindBoxQuiz = null;
        state.blindBoxCat = null;
        state.activeQuiz = found;
        state.answers = [];
        state.qIndex = 0;
        state.compareFriend = null;
        state.view = 'guide';
        render();
      };
    });

    // 16-Persona Gallery filter & detail bindings
    document.querySelectorAll('[data-pguild]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.personaGuild = btn.getAttribute('data-pguild');
        render();
      };
    });
    document.querySelectorAll('[data-open-persona]').forEach(btn => {
      btn.onclick = () => {
        const ps = resolvePersona(btn.getAttribute('data-open-persona'));
        if (!ps) return;
        window.AudioEngine.tap();
        state.activePersona = ps;
        state.view = 'persona_detail';
        render();
      };
    });

    // Switch tab buttons inside content
    document.querySelectorAll('[data-go-tab]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.tab = btn.getAttribute('data-go-tab');
        state.view = 'tab';
        render();
      };
    });

    // v8.0 · 实验室子舱切换
    document.querySelectorAll('[data-lab-sub]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.labSub = btn.getAttribute('data-lab-sub');
        render();
      };
    });

    // v8.1 · MBTI 碰撞联动
    document.querySelectorAll('[data-mbti-pick]').forEach(btn => {
      btn.onclick = () => {
        const code = btn.getAttribute('data-mbti-pick');
        if (!MBTI_INFO[code]) return;
        window.AudioEngine.tap();
        state.chemMbti = code;
        render();
      };
    });
    const chemPosterBtn = document.getElementById('btnChemPoster');
    if (chemPosterBtn) {
      chemPosterBtn.onclick = () => {
        const selected = state.chemMbti || detectUserMBTI();
        if (state.view === 'zodiac_detail' && state.activeZodiac) {
          drawZodiacPoster(state.activeZodiac, 'zodiacPosterWrap', selected);
        } else if (state.view === 'shengxiao_detail' && state.activeShengxiao) {
          drawShengxiaoPoster(state.activeShengxiao, 'shengxiaoPosterWrap', selected);
        }
      };
    }

    // v8.0 · 星座殿堂交互
    document.querySelectorAll('[data-open-zodiac]').forEach(btn => {
      btn.onclick = () => {
        const sign = (window.UNSURE_ZODIAC_SIGNS || []).find(x => x.id === btn.getAttribute('data-open-zodiac'));
        if (!sign) return;
        window.AudioEngine.tap();
        state.activeZodiac = sign;
        state.chemMbti = null;
        state.view = 'zodiac_detail';
        render();
      };
    });
    document.querySelectorAll('[data-zodiac-el]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.zodiacEl = btn.getAttribute('data-zodiac-el');
        render();
      };
    });
    const zodiacMatchBtn = document.getElementById('btnZodiacMatch');
    if (zodiacMatchBtn) {
      // v8.2 P2-4 · 生日严格校验（月份 1-12，按各月真实天数，含 2 月最多 29 天）
      const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      zodiacMatchBtn.onclick = () => {
        const mInput = document.getElementById('zodiacMatchMonth');
        const dInput = document.getElementById('zodiacMatchDay');
        const mVal = Number(mInput && mInput.value);
        const dVal = Number(dInput && dInput.value);
        if (!mInput || mInput.value === '' || !Number.isFinite(mVal) || mVal < 1 || mVal > 12) {
          toast('月份须为 1–12 的整数，请检查后重试');
          if (mInput) { mInput.focus(); mInput.style.borderColor = 'var(--coral)'; setTimeout(() => { mInput.style.borderColor = ''; }, 1600); }
          return;
        }
        const maxDay = DAYS_IN_MONTH[mVal - 1];
        if (!dInput || dInput.value === '' || !Number.isFinite(dVal) || dVal < 1 || dVal > maxDay || !Number.isInteger(dVal)) {
          toast(`${mVal} 月最多只有 ${maxDay} 天，请输入 1–${maxDay} 之间的日期`);
          if (dInput) { dInput.focus(); dInput.style.borderColor = 'var(--coral)'; setTimeout(() => { dInput.style.borderColor = ''; }, 1600); }
          return;
        }
        const found = (typeof ASTRO !== 'undefined' && ASTRO.getZodiac) ? ASTRO.getZodiac(mVal, dVal) : null;
        if (found) {
          state.zodiacMatch = { id: found.id };
          state.astroInput.month = mVal;
          state.astroInput.day = dVal;
          window.AudioEngine.tap();
          toast(`定位到 ${found.name} · ${found.dates}`);
          render();
        } else {
          toast('日期没看懂，请重新输入～');
        }
      };
    }
    const zodiacMatchClear = document.getElementById('btnZodiacMatchClear');
    if (zodiacMatchClear) {
      zodiacMatchClear.onclick = () => { state.zodiacMatch = null; render(); };
    }
    const claimZodiacBtn = document.getElementById('btnClaimZodiac');
    if (claimZodiacBtn && state.activeZodiac && !state.zodiacClaimed[state.activeZodiac.id]) {
      claimZodiacBtn.onclick = () => {
        state.zodiacClaimed[state.activeZodiac.id] = true;
        window.AudioEngine.select(5);
        toast(`已领取「${state.activeZodiac.name}」星座徽章 ✓`);
        render();
      };
    }
    const zodiacPosterBtn = document.getElementById('btnZodiacPoster');
    if (zodiacPosterBtn) {
      zodiacPosterBtn.onclick = () => drawZodiacPoster(state.activeZodiac, 'zodiacPosterWrap', state.chemMbti || detectUserMBTI());
    }

    // v8.0 · 生肖图腾馆交互
    document.querySelectorAll('[data-open-shengxiao]').forEach(btn => {
      btn.onclick = () => {
        const animal = (window.UNSURE_SHENGXIAO || []).find(x => x.id === btn.getAttribute('data-open-shengxiao'));
        if (!animal) return;
        window.AudioEngine.tap();
        state.activeShengxiao = animal;
        state.chemMbti = null;
        state.view = 'shengxiao_detail';
        render();
      };
    });
    const shengxiaoMatchBtn = document.getElementById('btnShengxiaoMatch');
    if (shengxiaoMatchBtn) {
      shengxiaoMatchBtn.onclick = () => {
        const yInput = document.getElementById('shengxiaoYearInput');
        const y = Number(yInput && yInput.value);
        if (!y || y < 1940 || y > 2035) { toast('请输入 1940–2035 之间的年份'); return; }
        state.shengxiaoYear = y;
        window.AudioEngine.tap();
        const idx = shengxiaoIndexForYear(y);
        const animal = (window.UNSURE_SHENGXIAO || [])[idx];
        toast(`定位到 ${animal.name}生肖（${y} 年）`);
        render();
      };
    }
    const shengxiaoMatchClear = document.getElementById('btnShengxiaoMatchClear');
    if (shengxiaoMatchClear) {
      shengxiaoMatchClear.onclick = () => { state.shengxiaoYear = null; render(); };
    }
    const claimShengxiaoBtn = document.getElementById('btnClaimShengxiao');
    if (claimShengxiaoBtn && state.activeShengxiao && !state.shengxiaoClaimed[state.activeShengxiao.id]) {
      claimShengxiaoBtn.onclick = () => {
        state.shengxiaoClaimed[state.activeShengxiao.id] = true;
        window.AudioEngine.select(5);
        toast(`已领取「${state.activeShengxiao.name}」生肖徽章 ✓`);
        render();
      };
    }
    const shengxiaoPosterBtn = document.getElementById('btnShengxiaoPoster');
    if (shengxiaoPosterBtn) {
      shengxiaoPosterBtn.onclick = () => drawShengxiaoPoster(state.activeShengxiao, 'shengxiaoPosterWrap', state.chemMbti || detectUserMBTI());
    }

    // v8.0 · 占卜仪式馆交互
    const drawTarotBtn = document.getElementById('btnDrawTarot');
    if (drawTarotBtn && !state.divTarotDrawn) {
      drawTarotBtn.onclick = () => {
        const TAROT = (window.UNSURE_DIVINATION || {}).tarot || [];
        if (!TAROT.length) return;
        const pick = () => TAROT[Math.floor(Math.random() * TAROT.length)];
        const a = pick(), b = pick(), c = pick();
        state.divTarot = [
          { card: a.id, reversed: Math.random() < 0.35 },
          { card: b.id, reversed: Math.random() < 0.35 },
          { card: c.id, reversed: Math.random() < 0.35 }
        ];
        state.divTarotDrawn = true;
        window.AudioEngine.swipe('right');
        toast('三张塔罗已就位，看看它们想说什么');
        render();
        // Reveal flip animation after paint
        setTimeout(() => {
          document.querySelectorAll('.tarot-card').forEach(el => el.classList.add('flipped'));
        }, 60);
      };
    }
    const redrawTarotBtn = document.getElementById('btnRedrawTarot');
    if (redrawTarotBtn) {
      redrawTarotBtn.onclick = () => {
        state.divTarot = [];
        state.divTarotDrawn = false;
        render();
      };
    }
    document.querySelectorAll('[data-tarot-slot]').forEach(btn => {
      btn.onclick = () => {
        if (state.divTarotDrawn) return;
        const TAROT = (window.UNSURE_DIVINATION || {}).tarot || [];
        if (!TAROT.length) return;
        const slot = Number(btn.getAttribute('data-tarot-slot')) || 0;
        const card = TAROT[Math.floor(Math.random() * TAROT.length)];
        state.divTarot[slot] = { card: card.id, reversed: Math.random() < 0.35 };
        window.AudioEngine.swipe('right');
        render();
        setTimeout(() => {
          const el = document.querySelector(`[data-tarot-slot="${slot}"]`);
          if (el) el.classList.add('flipped');
        }, 60);
      };
    });
    const castCoinsBtn = document.getElementById('btnCastCoins');
    if (castCoinsBtn && !state.divCoins) {
      castCoinsBtn.onclick = () => {
        castIChingCoins();
        window.AudioEngine.tap();
        toast(`六爻成卦：${state.divHex.name}`);
        render();
      };
    }
    document.querySelectorAll('[data-div-cat]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        state.divAnswerCat = btn.getAttribute('data-div-cat');
        render();
      };
    });
    const drawAnswerBtn = document.getElementById('btnDrawAnswer');
    if (drawAnswerBtn && !state.divAnswer) {
      drawAnswerBtn.onclick = () => {
        const D = window.UNSURE_DIVINATION || {};
        const pool = (D.answers || []).filter(x => state.divAnswerCat === 'all' || x.cat === state.divAnswerCat);
        if (!pool.length) { toast('该分类暂无灵签'); return; }
        state.divAnswer = pool[Math.floor(Math.random() * pool.length)];
        window.AudioEngine.swipe('right');
        toast(`灵签抽出：「${state.divAnswer.title}」`);
        render();
      };
    }
    document.querySelectorAll('[data-answer-idx]').forEach(btn => {
      btn.onclick = () => {
        const D = window.UNSURE_DIVINATION || {};
        const list = state.divAnswerCat === 'all' ? (D.answers || []) : (D.answers || []).filter(x => x.cat === state.divAnswerCat);
        const item = list[Number(btn.getAttribute('data-answer-idx'))];
        if (item) {
          state.divAnswer = item;
          window.AudioEngine.tap();
          render();
        }
      };
    });

    // v8.2 · 特质拼图 / 双人配对码 / 相处说明书
    document.querySelectorAll('[data-puzzle-quiz]').forEach(btn => {
      btn.onclick = () => {
        const qid = btn.getAttribute('data-puzzle-quiz');
        const tab = btn.getAttribute('data-puzzle-tab');
        window.AudioEngine.tap();
        if (qid) {
          const q = QUIZZES.find(x => x.id === qid);
          if (!q) { toast('该测验暂未上线，敬请期待'); return; }
          state.blindBoxQuiz = null;
          state.activeQuiz = q;
          state.answers = [];
          state.qIndex = 0;
          state.compareFriend = null;
          state.view = 'guide';
          render();
        } else if (tab) {
          state.tab = tab;
          state.view = 'tab';
          render();
        }
      };
    });
    const copyPairBtn = document.getElementById('btnCopyPairCode');
    if (copyPairBtn) {
      copyPairBtn.onclick = () => copyText(generatePairCode(), '配对码已复制，发给 TA 吧');
    }
    const decodePairBtn = document.getElementById('btnDecodePair');
    if (decodePairBtn) {
      decodePairBtn.onclick = () => {
        const input = document.getElementById('pairCodeInput');
        const val = input ? input.value : '';
        const dimsB = decodePairCode(val);
        if (!dimsB) {
          toast('配对码格式不对：应为 8 位大写字母/数字，以 LAB 结尾');
          if (input) { input.style.borderColor = 'var(--coral)'; setTimeout(() => { input.style.borderColor = ''; }, 1600); }
          return;
        }
        window.AudioEngine.reveal();
        const dimsA = getMyDims();
        const SIGNS = window.UNSURE_ZODIAC_SIGNS || [];
        const ANIMALS = window.UNSURE_SHENGXIAO || [];
        dimsA.signName = SIGNS[dimsA.signIdx % (SIGNS.length || 1)].name;
        const res = computePairScore(dimsA, dimsB);
        res.dimsA = { mbti: dimsA.mbti, signName: dimsA.signName, sxName: ANIMALS[dimsA.sxIdx % (ANIMALS.length || 1)].name };
        res.dimsB = dimsB;
        state.pairResult = res;
        toast(`契合度 ${res.score}% · ${res.level}`);
        render();
      };
    }
    const pairPosterBtn = document.getElementById('btnPairPoster');
    if (pairPosterBtn && state.pairResult) {
      pairPosterBtn.onclick = () => {
        const dimsA = getMyDims();
        drawPairPoster(dimsA, state.pairResult.dimsB, state.pairResult, 'pairPosterWrap');
      };
    }
    const genManualBtn = document.getElementById('btnGenManual');
    if (genManualBtn) {
      genManualBtn.onclick = () => {
        window.AudioEngine.reveal();
        const dims = getMyDims();
        drawManualPoster(buildMyManual(dims), 'manualPosterWrap');
      };
    }

    // v8.1 · 「我的」三联身份卡
    document.querySelectorAll('[data-tri-claim]').forEach(btn => {
      btn.onclick = () => {
        const key = btn.getAttribute('data-tri-claim');
        if (state.triClaims[key]) return;
        state.triClaims[key] = true;
        window.AudioEngine.select(5);
        const all = state.triClaims.mbti && state.triClaims.zodiac && state.triClaims.shengxiao;
        toast(all ? '✦ 三枚徽章集齐，跨维度融合彩蛋已解锁！' : '徽章已收入微光缸 ✓');
        render();
      };
    });

    // Interactive LUMI poke
    const heroLumi = document.getElementById('heroLumiBtn');
    if (heroLumi) {
      heroLumi.onclick = () => {
        window.AudioEngine.lumiPoke();
        state.lumiMsgIdx++;
        const line = document.getElementById('heroLumiLine');
        if (line) line.textContent = CAT.lumiLines[state.lumiMsgIdx % CAT.lumiLines.length];
      };
    }
    const roomLumi = document.getElementById('roomLumiBtn');
    if (roomLumi) {
      roomLumi.onclick = () => {
        window.AudioEngine.lumiPoke();
        state.lumiMsgIdx++;
        const line = document.getElementById('roomLumiLine');
        if (line) line.textContent = CAT.lumiLines[state.lumiMsgIdx % CAT.lumiLines.length];
      };
    }

    // Back button
    const backTab = document.getElementById('btnBackToTab');
    if (backTab) backTab.onclick = () => { window.AudioEngine.back(); state.view = 'tab'; render(); };

    // Start quiz from guide
    const startBtn = document.getElementById('btnStartQuiz');
    if (startBtn) {
      startBtn.onclick = () => {
        window.AudioEngine.unlock();
        window.AudioEngine.tap();
        state.view = 'quiz';
        render();
      };
    }

    // Prev question
    const prevQ = document.getElementById('btnPrevQ');
    if (prevQ) {
      prevQ.onclick = () => {
        window.AudioEngine.back();
        if (state.qIndex > 0) { state.qIndex--; render(); }
        else { state.view = 'guide'; render(); }
      };
    }

    // Engine 1: Likert slide + click fallback
    const likertTrack = document.getElementById('likertTrack');
    if (likertTrack) {
      window.GestureEngine.bindLikertSlide(
        likertTrack,
        (val) => {
          likertTrack.querySelectorAll('.likert-node').forEach(n => {
            n.classList.toggle('active', Number(n.getAttribute('data-lv')) === val);
          });
        },
        (val) => {
          state.answers[state.qIndex] = val;
          advanceOrStay();
        }
      );
    }

    // Engine 2: Swipe dual cards
    const swipeStage = document.getElementById('swipeStage');
    if (swipeStage) {
      window.GestureEngine.bindSwipeDual(swipeStage, (dir) => {
        state.answers[state.qIndex] = dir;
        advanceOrStay();
      });
      swipeStage.querySelectorAll('[data-swipe-pick]').forEach(btn => {
        btn.onclick = () => {
          const dir = btn.getAttribute('data-swipe-pick');
          window.AudioEngine.swipe(dir === 'L' ? 'left' : 'right');
          state.answers[state.qIndex] = dir;
          advanceOrStay();
        };
      });
    }

    // Engine 3 & Scale: Option cards
    document.querySelectorAll('[data-opt-pick]').forEach(btn => {
      btn.onclick = () => {
        const oi = Number(btn.getAttribute('data-opt-pick'));
        window.AudioEngine.select(oi + 1);
        state.answers[state.qIndex] = oi;
        advanceOrStay();
      };
    });

    // 750ms Ritual Reveal
    const ritualBtn = document.getElementById('ritualBtn');
    if (ritualBtn) {
      window.GestureEngine.bindLongPressRitual(ritualBtn, document.getElementById('ritualFill'), finishQuizAndShowReport);
    }
    const instantBtn = document.getElementById('btnInstantReveal');
    if (instantBtn) instantBtn.onclick = () => { window.AudioEngine.reveal(); finishQuizAndShowReport(); };

    // Voice Studio bindings
    const nextScript = document.getElementById('btnNextScript');
    if (nextScript) nextScript.onclick = () => { window.AudioEngine.tap(); state.voiceScriptIdx++; render(); };
    const toggleVoiceMode = document.getElementById('btnToggleVoiceMode');
    if (toggleVoiceMode) toggleVoiceMode.onclick = () => { window.AudioEngine.tap(); state.voiceSilentMode = !state.voiceSilentMode; render(); };

    document.querySelectorAll('.voice-silent-range').forEach(inp => {
      inp.oninput = (e) => {
        const k = Number(inp.getAttribute('data-vk'));
        state.voiceSilentAns[k] = Number(e.target.value);
        inp.previousElementSibling.lastElementChild.textContent = e.target.value;
      };
    });
    const finishVoiceSilent = document.getElementById('btnFinishVoiceSilent');
    if (finishVoiceSilent) {
      finishVoiceSilent.onclick = () => {
        window.AudioEngine.reveal();
        const [pitch, brightness, cadence, warmth] = state.voiceSilentAns;
        const rep = window.VoiceEngine.buildVoiceReport({ pitch, brightness, cadence, warmth }, '听觉直觉标定');
        state.activeQuiz = null;
        state.activeReport = rep;
        state.reportTab = 'charts';
        state.compareFriend = null;
        recordResult(rep);
        state.view = 'report';
        render();
      };
    }

    const micBtn = document.getElementById('btnStartVoice');
    if (micBtn) {
      micBtn.onclick = async () => {
        window.AudioEngine.unlock();
        if (micBtn.classList.contains('recording')) return;
        micBtn.classList.add('recording');
        micBtn.innerHTML = '采集中<br>5.0s';
        const statusEl = document.getElementById('voiceStatus');
        const canvasEl = document.getElementById('voiceCanvas');
        const telHz = document.getElementById('telHz');
        const telCent = document.getElementById('telCent');
        const telCad = document.getElementById('telCad');
        const telWarm = document.getElementById('telWarm');

        await window.VoiceEngine.startRecording(
          canvasEl,
          (pct, tel) => {
            const left = Math.max(0, (5 * (1 - pct))).toFixed(1);
            micBtn.innerHTML = `采集中<br>${left}s`;
            if (statusEl) statusEl.textContent = '实时提取基频与泛音谱中...';
            if (tel && telHz && tel.liveHz) telHz.textContent = `${tel.liveHz} Hz`;
            if (tel && telCent && tel.liveCentroidHz) telCent.textContent = `${tel.liveCentroidHz} Hz`;
            if (tel && telCad) telCad.textContent = `${tel.speechPct}%`;
            if (tel && telWarm) telWarm.textContent = `${tel.warmthPct}%`;
          },
          (metrics) => {
            micBtn.classList.remove('recording');
            window.AudioEngine.reveal();
            const rep = window.VoiceEngine.buildVoiceReport(metrics, '实时 Web Audio 采样');
            state.activeQuiz = null;
            state.activeReport = rep;
            state.reportTab = 'charts';
            state.compareFriend = null;
            recordResult(rep);
            state.view = 'report';
            render();
          },
          (errMsg) => {
            micBtn.classList.remove('recording');
            micBtn.innerHTML = '开始<br>采样 5s';
            if (statusEl) statusEl.textContent = errMsg;
            toast('可切换下方听觉直觉模式继续体验');
          }
        );
      };
    }

    // Simulator bindings
    document.querySelectorAll('[data-open-sim]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        const sim = SIMS.find(x => x.id === btn.getAttribute('data-open-sim'));
        if (!sim) return;
        state.activeSim = sim;
        state.simVals = {};
        sim.sliders.forEach(s => { state.simVals[s.key] = s.val; });
        state.view = 'sim_run';
        render();
      };
    });
    document.querySelectorAll('.sim-live-input').forEach(inp => {
      inp.oninput = (e) => {
        const k = inp.getAttribute('data-skey');
        const unit = inp.getAttribute('data-unit') || '';
        state.simVals[k] = Number(e.target.value);
        const valPill = document.getElementById('simVal_' + k);
        if (valPill) valPill.textContent = `${state.simVals[k]}${unit}`;
        const panel = document.getElementById('simGaugePanel');
        if (panel && state.activeSim) {
          const res = state.activeSim.evaluate(state.simVals);
          panel.innerHTML = renderSimGaugeInner(state.activeSim, res);
          bindLockSimButton();
        }
        window.AudioEngine.slideTick(3);
      };
    });
    bindLockSimButton();

    // Social Lab bindings
    document.querySelectorAll('[data-open-social-tpl]').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.tap();
        const tpl = SOCIAL_TPLS.find(t => t.id === btn.getAttribute('data-open-social-tpl'));
        if (!tpl) return;
        state.socialDraft = {
          title: tpl.title,
          author: state.nick,
          questions: JSON.parse(JSON.stringify(tpl.questions))
        };
        state.view = 'social_editor';
        render();
      };
    });
    const socTitle = document.getElementById('socTitleInput');
    if (socTitle) socTitle.oninput = (e) => { state.socialDraft.title = e.target.value; };
    const socAuthor = document.getElementById('socAuthorInput');
    if (socAuthor) socAuthor.oninput = (e) => { state.socialDraft.author = e.target.value; };
    document.querySelectorAll('.soc-q-input').forEach(inp => {
      inp.oninput = (e) => { state.socialDraft.questions[Number(inp.getAttribute('data-qi'))].q = e.target.value; };
    });
    document.querySelectorAll('.soc-ans-btn').forEach(btn => {
      btn.onclick = () => {
        window.AudioEngine.select(4);
        state.socialDraft.questions[Number(btn.getAttribute('data-qi'))].ans = Number(btn.getAttribute('data-oi'));
        render();
      };
    });
    const genChal = document.getElementById('btnGenChallengeLink');
    if (genChal) {
      genChal.onclick = () => {
        window.AudioEngine.reveal();
        const url = window.SocialEngine.buildChallengeUrl(state.socialDraft);
        copyText(url, '互考问卷链接已复制！发给 TA 即可直接答题');
      };
    }
    document.querySelectorAll('.soc-play-opt').forEach(btn => {
      btn.onclick = () => {
        if (state.socialPlay.finished) return;
        window.AudioEngine.select(3);
        state.socialPlayAns[Number(btn.getAttribute('data-qi'))] = Number(btn.getAttribute('data-oi'));
        render();
      };
    });
    const submitPlay = document.getElementById('btnSubmitSocialPlay');
    if (submitPlay) {
      submitPlay.onclick = () => {
        window.AudioEngine.reveal();
        state.socialPlay.finished = true;
        render();
      };
    }

    const copyBlind = document.getElementById('btnCopyBlindLink');
    if (copyBlind) {
      copyBlind.onclick = () => {
        window.AudioEngine.tap();
        const latestMbti = state.history.find(h => h.quizId === 'mbti-deep' || h.quizId === 'mbti-quick');
        const url = window.SocialEngine.buildBlindMbtiUrl(state.nick, latestMbti ? latestMbti.scores : CFG.defaultProfile.scores);
        copyText(url, '好友盲评链接已复制！丢进微信群试试');
      };
    }
    const demoCompare = document.getElementById('btnDemoCompare');
    if (demoCompare) {
      demoCompare.onclick = () => {
        window.AudioEngine.reveal();
        const mbti = QUIZZES.find(x => x.id === 'mbti-deep');
        const selfScores = [42, 74, 62, 68, 58];
        state.activeQuiz = mbti;
        state.activeReport = window.ScoringEngine.buildReport(mbti, selfScores);
        state.reportTab = 'charts';
        state.compareFriend = { nick: CFG.defaultProfile.nick, scores: CFG.defaultProfile.scores };
        state.view = 'report';
        render();
      };
    }

    // Report Share & Compare
    const copyCmp = document.getElementById('btnCopyShareCompare');
    if (copyCmp) {
      copyCmp.onclick = () => {
        window.AudioEngine.tap();
        const url = window.SocialEngine.buildCompareUrl(state.activeReport.quizId, state.activeReport.scores, state.nick);
        copyText(url, '双人合盘链接已复制，发给好友测完即刻叠图！');
      };
    }
    const cmpDemo = document.getElementById('btnCompareDemo');
    if (cmpDemo) {
      cmpDemo.onclick = () => {
        window.AudioEngine.tap();
        const len = (state.activeReport.scores || []).length;
        const demoScores = Array.from({ length: len }, (_, i) => CFG.defaultProfile.scores[i % CFG.defaultProfile.scores.length]);
        state.compareFriend = { nick: CFG.defaultProfile.nick, scores: demoScores };
        state.reportTab = 'charts';
        render();
      };
    }

    // Terrarium Room bindings
    const saveNick = document.getElementById('btnSaveNick');
    if (saveNick) {
      saveNick.onclick = () => {
        const rawVal = (document.getElementById('nickInput').value || '').trim();
        const val = sanitizeNick(rawVal);
        if (!rawVal) return;
        state.nick = val;
        saveStorage();
        window.AudioEngine.tap();
        toast(val !== rawVal ? `已自动过滤特殊字符，昵称更新为「${val}」` : `昵称已更新为「${val}」`);
        render();
      };
    }
    const genPassport = document.getElementById('btnGenPassport');
    if (genPassport) {
      genPassport.onclick = async () => {
        window.AudioEngine.reveal();
        const wrap = document.getElementById('passportPreviewWrap');
        if (!wrap) return;
        wrap.innerHTML = `<div class="muted" style="text-align:center;padding:16px">正在绘制 1080×1440 全维人格护照...</div>`;
        const synth = window.ScoringEngine.synthesizeCrossTests(state.history);
        const url = await window.PosterEngine.generatePassportPoster(state.history, state.nick, synth);
        wrap.innerHTML = `<div class="poster-frame allow-save" style="margin-top:12px"><img src="${url}" alt="全维人格护照" /></div><div class="poster-tip">长按上方护照即可保存分享</div>`;
        attachSaveButton(wrap, null, `unsure-lab-passport-${state.nick || 'me'}.png`, url);
      };
    }
    const expBtn = document.getElementById('btnExportJson');
    if (expBtn) {
      expBtn.onclick = () => {
        const blob = new Blob([JSON.stringify({ nick: state.nick, history: state.history, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        const d = new Date();
        const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
        a.download = `unsure-lab-backup-${ymd}-${state.nick || 'observer'}.json`;
        a.click();
        toast('已导出 JSON 本地备份');
      };
    }
    // v8.2 P2-5 · 导入恢复档案（结构校验 + 按 id 去重安全合并）
    const impBtn = document.getElementById('btnImportJson');
    const impFile = document.getElementById('importJsonFile');
    if (impBtn && impFile) {
      impBtn.onclick = () => impFile.click();
      impFile.onchange = () => {
        const file = impFile.files && impFile.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(String(reader.result));
            if (!data || typeof data !== 'object' || !Array.isArray(data.history)) {
              toast('档案结构不合法：缺少 history 数组，已取消导入');
              return;
            }
            const valid = data.history.filter(h => h && typeof h === 'object' && h.quizId && h.resultName);
            const existing = new Set(state.history.map(h => h.id));
            let merged = 0;
            valid.forEach(h => {
              if (!h.id || existing.has(h.id)) {
                if (h.id && existing.has(h.id)) return;
              }
              const entry = {
                id: h.id || ('rec_' + Date.now() + '_' + Math.floor(Math.random() * 1e6)),
                quizId: h.quizId,
                quizTitle: h.quizTitle || h.quizId,
                resultName: h.resultName,
                avatarKey: h.avatarKey || 'INTP',
                artifactName: h.artifactName || '微光标本',
                artifactEmoji: h.artifactEmoji || '✦',
                scores: Array.isArray(h.scores) ? h.scores : [],
                date: h.date || ''
              };
              if (!existing.has(entry.id)) { state.history.push(entry); existing.add(entry.id); merged++; }
            });
            if (typeof data.nick === 'string' && data.nick.trim()) state.nick = data.nick.trim().slice(0, 20);
            saveStorage();
            render();
            toast(`导入完成：新增 ${merged} 条记录（重复已自动跳过）`);
          } catch (err) {
            toast('导入失败：文件不是合法的 JSON 档案');
          }
          impFile.value = '';
        };
        reader.readAsText(file);
      };
    }
    const clrBtn = document.getElementById('btnClearHistory');
    if (clrBtn) {
      clrBtn.onclick = () => {
        if (!confirm('确定清空本地所有观测记录与微光物件吗？')) return;
        state.history = [];
        saveStorage();
        toast('已重置我的观测缸');
        render();
      };
    }
  }

  function initGlobalShell() {
    // v8.2 · 全站防复制与防存图（事件委托 + .allow-save 分享产物白名单）
    let _protectToastAt = 0;
    const isEditableTarget = (t) => !!(t && t.closest && t.closest('input, textarea, select, [contenteditable="true"], [contenteditable=""]'));
    const isSaveAllowed = (t) => !!(t && t.closest && t.closest('.allow-save, .poster-frame'));
    document.addEventListener('contextmenu', (e) => {
      if (isEditableTarget(e.target)) return;
      if (isSaveAllowed(e.target)) return; // P1-1 · 自家海报/票根保存白名单
      e.preventDefault();
      const now = Date.now();
      if (now - _protectToastAt > 3000) { _protectToastAt = now; toast('欢迎截图或生成海报分享，原创内容与立绘请勿搬运'); }
    });
    document.addEventListener('dragstart', (e) => {
      if (isSaveAllowed(e.target)) return;
      const t = e.target;
      if ((t && t.tagName === 'IMG') || (t && t.closest && t.closest('.art-protect'))) e.preventDefault();
    });
    const blockCopy = (e) => {
      if (isEditableTarget(e.target)) return;
      if (isSaveAllowed(e.target)) return;
      e.preventDefault();
      const now = Date.now();
      if (now - _protectToastAt > 3000) { _protectToastAt = now; toast('内容受保护，欢迎截图或分享链接 · 笔记可用科普馆「复制本篇」'); }
    };
    document.addEventListener('copy', blockCopy);
    document.addEventListener('cut', blockCopy);

    document.querySelectorAll('.nav-tab, .d-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioEngine.unlock();
        window.AudioEngine.tap();
        state.tab = btn.getAttribute('data-tab');
        state.view = 'tab';
        render();
      });
    });

    const brandBtn = document.getElementById('brandHomeBtn');
    if (brandBtn) {
      brandBtn.addEventListener('click', () => {
        window.AudioEngine.tap();
        state.tab = 'home';
        state.view = 'tab';
        render();
      });
    }

    const sfxBtn = document.getElementById('btnSfx');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', () => {
        const on = window.AudioEngine.toggleSfx();
        syncNavUI();
        toast(on ? '交互音效已开启' : '交互音效已静音');
      });
    }
    const bgmBtn = document.getElementById('btnBgm');
    if (bgmBtn) {
      bgmBtn.addEventListener('click', () => {
        const on = window.AudioEngine.toggleBgm();
        syncNavUI();
        toast(on ? '微光氛围 BGM 已开启' : '氛围 BGM 已关闭');
      });
    }

    const intent = window.SocialEngine.parseUrlIntent();
    if (intent) {
      if (intent.type === 'challenge') {
        state.socialPlay = { ...intent.payload, finished: false };
        state.socialPlayAns = [];
        state.view = 'social_play';
      } else if (intent.type === 'challenge_invalid') {
        state.tab = 'lab';
        state.labSub = 'social';
        state.view = 'tab';
        toast('该双人互考链接已失效或格式损坏，已为你回到实验室·双人互考舱');
        try { history.replaceState(null, '', location.pathname + '#tab/lab'); } catch (_) {}
      } else if (intent.type === 'blind_mbti') {
        const q = QUIZZES.find(x => x.id === 'mbti-blind');
        if (q) {
          state.activeQuiz = q;
          state.compareFriend = { nick: intent.nick, scores: intent.selfScores };
          state.view = 'guide';
          toast(`正在为「${intent.nick}」进行好友盲评观测`);
        }
      } else if (intent.type === 'compare') {
        const q = QUIZZES.find(x => x.id === intent.quizId);
        if (q) {
          state.activeQuiz = q;
          state.compareFriend = { nick: intent.friendNick, scores: intent.friendScores };
          state.view = 'guide';
          toast(`测完后将自动与「${intent.friendNick}」生成双人合盘`);
        } else {
          toast('该双人合盘链接已过期或对应测验不存在');
          try { history.replaceState(null, '', location.pathname + '#tab/home'); } catch (_) {}
        }
      }
    } else if (typeof location !== 'undefined' && location.hash) {
      applyHashRoute(location.hash);
    }

    // Browser Back/Forward Hash Routing (P1-2)
    window.addEventListener('hashchange', () => {
      _suppressHashSync = true;
      applyHashRoute(location.hash);
      render();
      _suppressHashSync = false;
    });

    // Keyboard shortcuts during active quiz (P2-6)
    document.addEventListener('keydown', (e) => {
      if (state.view !== 'quiz' || !state.activeQuiz) return;
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toUpperCase() : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const q = state.activeQuiz;
      const item = q.questions[state.qIndex];
      if (!item) return;

      if (q.engine === 'likert' && /^[1-5]$/.test(e.key)) {
        const val = Number(e.key);
        window.AudioEngine.select(val);
        state.answers[state.qIndex] = val;
        advanceOrStay();
      } else if (q.engine === 'swipe' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        const dir = e.key === 'ArrowLeft' ? 'L' : 'R';
        window.AudioEngine.swipe(dir === 'L' ? 'left' : 'right');
        state.answers[state.qIndex] = dir;
        advanceOrStay();
      } else if ((q.engine === 'visual' || q.engine === 'scale') && /^[1-6]$/.test(e.key)) {
        const oi = Number(e.key) - 1;
        if (item.options && oi < item.options.length) {
          window.AudioEngine.select(oi + 1);
          state.answers[state.qIndex] = oi;
          advanceOrStay();
        }
      } else if (e.key === 'Backspace' || e.key === 'Escape') {
        window.AudioEngine.back();
        if (state.qIndex > 0) { state.qIndex--; render(); }
        else { state.view = 'guide'; render(); }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadStorage();
    initGlobalShell();
    render();
  });
})();
