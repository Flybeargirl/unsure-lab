/**
 * UNSURE LAB 7.0 · Crisp Inline SVG Icon Library (Theme-Native Semantic Badges)
 * Eliminates all OS-dependent emoji tofu boxes and hardcoded light-mode circles.
 */
window.LabIcons = {
  logoMark: `<svg viewBox="0 0 40 40" width="28" height="28" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="lm_g" x1="6" y1="4" x2="34" y2="34" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38BDF8"/><stop offset="55%" stop-color="#6366F1"/><stop offset="100%" stop-color="#F472B6"/>
      </linearGradient>
    </defs>
    <path d="M8 21C8 12.6 13.4 7 20 7C26.6 7 32 12.6 32 21C32 24 29.4 25.2 26.5 24.5C24.2 23.9 22.3 25.2 20 25.2C17.7 25.2 15.8 23.9 13.5 24.5C10.6 25.2 8 24 8 21Z" fill="url(#lm_g)"/>
    <path d="M12.5 18C12.8 13.5 16 10.2 20 9.8" stroke="#FFF" stroke-width="2" stroke-linecap="round" opacity="0.75"/>
    <circle cx="16.5" cy="18.2" r="1.4" fill="#18212F"/><circle cx="23.5" cy="18.2" r="1.4" fill="#18212F"/>
    <path d="M14 26.5C13.3 30 15 32 14.3 34.5" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M20 26.8C21.3 29.8 18.7 31.8 20 34" stroke="#6366F1" stroke-width="2" stroke-linecap="round"/>
    <circle cx="20" cy="37" r="1.3" fill="#F472B6"/>
    <path d="M26 26.5C26.7 30 25 32 25.7 34.5" stroke="#F472B6" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,

  lumiDot: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
    <path d="M5 13C5 8.5 8 5.5 12 5.5C16 5.5 19 8.5 19 13C19 14.8 17.4 15.5 15.8 15C14.5 14.6 13.3 15.4 12 15.4C10.7 15.4 9.5 14.6 8.2 15C6.6 15.5 5 14.8 5 13Z" fill="#2B7FFF"/>
    <path d="M9 16.5V19.5M12 16.5V20.5M15 16.5V19.5" stroke="#6366F1" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,

  search: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"/><line x1="12" y1="22" x2="12" y2="12"/><line x1="21" y1="7" x2="12" y2="12"/><line x1="3" y1="7" x2="12" y2="12"/></svg>`,
  ticket: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><line x1="9" y1="5" x2="9" y2="19" stroke-dasharray="2 2"/></svg>`,
  book: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  users: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,

  catBadge(cat) {
    const map = {
      mbti:    '<circle cx="12" cy="12" r="9"/><polygon points="16 8 14 14 8 16 10 10 16 8"/>',
      iqeq:    '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
      social:  '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
      persona: '<path d="M3 18h18l-2-10-4 4-3-6-3 6-4-4-2 10z"/>',
      depth:   '<polygon points="12 2 21 8.5 17.5 19.5 6.5 19.5 3 8.5"/>',
      love:    '<path d="M12 20.5S4 15.2 4 9.5A4.5 4.5 0 0 1 12 6.8 4.5 4.5 0 0 1 20 9.5c0 5.7-8 11-8 11z"/>',
      anchor:  '<path d="M12 3l2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4z"/>',
      scale:   '<path d="M4 19h16M7 15v-5M12 15V7M17 15v-3"/>'
    };
    const key = map[cat] ? cat : 'mbti';
    return `<span class="cat-svg-chip cat-${key}" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${map[key]}</svg></span>`;
  }
};
