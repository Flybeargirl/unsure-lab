(function () {
  try {
    var root = document.documentElement;
    var savedTheme = localStorage.getItem('unsure_reading_theme');
    var savedMode = localStorage.getItem('unsure_color_mode');
    var dark = savedMode ? savedMode === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (savedTheme === 'porcelain' || savedTheme === 'parchment' || savedTheme === 'forest' || savedTheme === 'obsidian') {
      root.setAttribute('data-reading-theme', savedTheme);
      dark = (savedTheme === 'forest' || savedTheme === 'obsidian');
    } else {
      root.setAttribute('data-reading-theme', dark ? 'obsidian' : 'porcelain');
    }
    root.setAttribute('data-color-mode', dark ? 'dark' : 'light');

    var savedFamily = localStorage.getItem('unsure_font_family');
    root.setAttribute('data-font-family', savedFamily === 'serif' ? 'serif' : 'sans');

    var savedScale = localStorage.getItem('unsure_font_scale');
    if (savedScale === '112' || savedScale === '125') {
      root.setAttribute('data-font-scale', savedScale);
    } else {
      root.setAttribute('data-font-scale', '100');
    }

    var savedContrast = localStorage.getItem('unsure_contrast');
    var highContrast = savedContrast
      ? savedContrast === 'high'
      : (window.matchMedia && window.matchMedia('(prefers-contrast: more)').matches);
    if (highContrast) root.setAttribute('data-contrast', 'high');

    var savedMotion = localStorage.getItem('unsure_motion');
    var reducedMotion = savedMotion
      ? savedMotion === 'reduced'
      : (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reducedMotion) root.setAttribute('data-motion', 'reduced');

    var meta = document.querySelector('meta[name="theme-color"]');
    var themeColorMap = { porcelain: '#FAF8F4', parchment: '#F3EAD7', forest: '#0B1512', obsidian: '#0B1018' };
    var curTheme = root.getAttribute('data-reading-theme') || (dark ? 'obsidian' : 'porcelain');
    if (meta) meta.setAttribute('content', themeColorMap[curTheme] || (dark ? '#0B1018' : '#FAF8F4'));
  } catch (e) {}
})();

/**
 * UNSURE LAB 7.2.1 · Global Configuration
 */
window.UNSURE_CONFIG = {
  appName: '测不准研究所',
  appSub: 'UNSURE LAB · 7.2.1',
  enableRemoteApi: false,
  apiBase: '',
  storageKey: 'unsure_lab_v4_store',
  draftKey: 'unsure_lab_v5_draft',
  defaultProfile: {
    nick: 'Biubiu',
    avatarKey: 'INTP',
    scores: [46, 78, 66, 62, 72]
  }
};
