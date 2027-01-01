(function () {
  try {
    var root = document.documentElement;
    var savedMode = localStorage.getItem('unsure_color_mode');
    var dark = savedMode ? savedMode === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-color-mode', dark ? 'dark' : 'light');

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
    if (meta) meta.setAttribute('content', dark ? '#0B1018' : '#FAF8F4');
  } catch (e) {}
})();

/**
 * UNSURE LAB 6.4 · Global Configuration
 */
window.UNSURE_CONFIG = {
  appName: '测不准研究所',
  appSub: 'UNSURE LAB · 6.4',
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
