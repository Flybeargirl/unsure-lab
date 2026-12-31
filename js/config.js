(function () {
  try {
    var saved = localStorage.getItem('unsure_color_mode');
    var dark = saved ? saved === 'dark' : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-color-mode', dark ? 'dark' : 'light');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0E131B' : '#FAF8F4');
  } catch (e) {}
})();

/**
 * UNSURE LAB 6.2 · Global Configuration
 */
window.UNSURE_CONFIG = {
  appName: '测不准研究所',
  appSub: 'UNSURE LAB · 6.2',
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
