/**
 * UNSURE LAB 4.0 · Global Configuration
 */
window.UNSURE_CONFIG = {
  appName: '测不准研究所',
  appSub: 'UNSURE LAB · 4.0',
  domainHint: 'ce.libiubiu.com',
  storageKey: 'unsure_lab_v4_state',
  enableRemoteApi: false,
  apiBase: '', // 部署 Cloudflare Workers 后填入，例如 https://api.ce.libiubiu.com
  defaultProfile: {
    nick: 'Biubiu',
    mbti: 'INTP-A',
    avatarKey: 'INTP',
    scores: [28, 82, 24, 78, 72] // E/I(28->I), S/N(82->N), T/F(24->T), J/P(78->P), A/T(72->A)
  }
};
