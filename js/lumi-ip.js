/**
 * UNSURE LAB 4.0 · Original IP Engine: LUMI (微光水母观测员)
 * Modular SVG renderer with 20+ personality outfits, terrarium artifacts & Canvas rasterizer
 */
(function () {
  const OUTFITS = {
    INTP:   { c1: '#38BDF8', c2: '#3B82F6', c3: '#818CF8', prop: 'glasses_scope', mood: 'curious', label: '原理望远镜' },
    INTJ:   { c1: '#6366F1', c2: '#4F46E5', c3: '#A855F7', prop: 'chess_star',    mood: 'calm',    label: '棋局星盘' },
    INFP:   { c1: '#A78BFA', c2: '#C084FC', c3: '#F472B6', prop: 'moon_phones',   mood: 'dreamy',  label: '月光耳机' },
    INFJ:   { c1: '#2DD4BF', c2: '#6366F1', c3: '#818CF8', prop: 'lantern',       mood: 'gentle',  label: '深海提灯' },
    ENTP:   { c1: '#F59E0B', c2: '#F97316', c3: '#EC4899', prop: 'spark_hat',     mood: 'wink',    label: '灵感火花' },
    ENFP:   { c1: '#FB7185', c2: '#F59E0B', c3: '#34D399', prop: 'sunhat_map',    mood: 'happy',   label: '星图草帽' },
    ENTJ:   { c1: '#2563EB', c2: '#1D4ED8', c3: '#F59E0B', prop: 'crown',         mood: 'calm',    label: '决策微冠' },
    ENFJ:   { c1: '#F43F5E', c2: '#FB923C', c3: '#FBBF24', prop: 'lantern',       mood: 'happy',   label: '暖阳手灯' },
    ISTJ:   { c1: '#64748B', c2: '#3B82F6', c3: '#0EA5E9', prop: 'glasses_scope', mood: 'calm',    label: '精密目镜' },
    ISFJ:   { c1: '#34D399', c2: '#38BDF8', c3: '#F9A8D4', prop: 'beret_tea',     mood: 'gentle',  label: '暖瓷茶杯' },
    ISTP:   { c1: '#0EA5E9', c2: '#14B8A6', c3: '#64748B', prop: 'sunhat_map',    mood: 'calm',    label: '机械罗盘' },
    ISFP:   { c1: '#F472B6', c2: '#FB923C', c3: '#FDE047', prop: 'beret_tea',     mood: 'dreamy',  label: '陶釉画帽' },
    OCEAN:  { c1: '#06B6D4', c2: '#3B82F6', c3: '#8B5CF6', prop: 'sunhat_map',    mood: 'curious', label: '五维罗盘' },
    ENNEA:  { c1: '#8B5CF6', c2: '#EC4899', c3: '#F59E0B', prop: 'prism',         mood: 'curious', label: '九面棱晶' },
    RIASEC: { c1: '#10B981', c2: '#0EA5E9', c3: '#6366F1', prop: 'glasses_scope', mood: 'happy',   label: '职业星图' },
    DISC:   { c1: '#F59E0B', c2: '#10B981', c3: '#3B82F6', prop: 'chess_star',    mood: 'calm',    label: '协作象限' },
    LOVE:   { c1: '#FB7185', c2: '#F472B6', c3: '#C084FC', prop: 'moon_phones',   mood: 'gentle',  label: '心动贝壳' },
    VOICE:  { c1: '#38BDF8', c2: '#8B5CF6', c3: '#EC4899', prop: 'vinyl',         mood: 'dreamy',  label: '声纹黑胶' },
    DARK:   { c1: '#475569', c2: '#7C3AED', c3: '#E11D48', prop: 'crown',         mood: 'wink',    label: '暗面天平' },
    CITY:   { c1: '#14B8A6', c2: '#38BDF8', c3: '#F59E0B', prop: 'sunhat_map',    mood: 'happy',   label: '城市船票' },
    ANIMAL: { c1: '#34D399', c2: '#F59E0B', c3: '#FB7185', prop: 'beret_tea',     mood: 'happy',   label: '森林微章' },
    SIM:    { c1: '#F97316', c2: '#3B82F6', c3: '#10B981', prop: 'prism',         mood: 'wink',    label: '推演沙漏' },
    QUIET:  { c1: '#64748B', c2: '#60A5FA', c3: '#94A3B8', prop: 'lantern',       mood: 'gentle',  label: '静夜微灯' }
  };

  function propMarkup(prop) {
    switch (prop) {
      case 'glasses_scope':
        return `
          <circle cx="48" cy="54" r="7.5" fill="rgba(255,255,255,0.28)" stroke="#475569" stroke-width="2.2"/>
          <circle cx="72" cy="54" r="7.5" fill="rgba(255,255,255,0.28)" stroke="#475569" stroke-width="2.2"/>
          <line x1="55.5" y1="54" x2="64.5" y2="54" stroke="#475569" stroke-width="2.2"/>
          <g transform="translate(86,58) rotate(-24)">
            <rect x="0" y="0" width="22" height="7" rx="3" fill="#D97706" stroke="#78350F" stroke-width="1.4"/>
            <rect x="19" y="-1.5" width="5" height="10" rx="2" fill="#FDE68A" stroke="#78350F" stroke-width="1.2"/>
          </g>`;
      case 'moon_phones':
        return `
          <path d="M27 50C27 25 93 25 93 50" stroke="#8B5CF6" stroke-width="4.5" fill="none" stroke-linecap="round"/>
          <rect x="21" y="44" width="10" height="18" rx="5" fill="#A78BFA" stroke="#5B21B6" stroke-width="1.6"/>
          <rect x="89" y="44" width="10" height="18" rx="5" fill="#A78BFA" stroke="#5B21B6" stroke-width="1.6"/>
          <path d="M62 72C55 72 52 80 57 84C63 88 70 83 68 78C65 80 61 78 62 72Z" fill="#FEF08A" stroke="#D97706" stroke-width="1.3"/>`;
      case 'sunhat_map':
        return `
          <ellipse cx="60" cy="28" rx="36" ry="8" fill="#FDE68A" stroke="#B45309" stroke-width="1.6"/>
          <path d="M40 27C42 14 78 14 80 27Z" fill="#FCD34D" stroke="#B45309" stroke-width="1.6"/>
          <circle cx="96" cy="70" r="9" fill="#FFFBEB" stroke="#B45309" stroke-width="1.8"/>
          <polygon points="96,63 99,70 96,77 93,70" fill="#EF4444"/>`;
      case 'beret_tea':
        return `
          <path d="M54 22C66 11 88 18 88 30C78 33 62 32 54 22Z" fill="#FB7185" stroke="#9F1239" stroke-width="1.6"/>
          <path d="M72 15L75 11" stroke="#9F1239" stroke-width="2" stroke-linecap="round"/>
          <rect x="49" y="72" width="22" height="14" rx="5" fill="#FFFFFF" stroke="#B45309" stroke-width="1.6"/>
          <path d="M71 75C76 75 76 83 71 83" stroke="#B45309" stroke-width="1.6" fill="none"/>`;
      case 'vinyl':
        return `
          <circle cx="95" cy="68" r="14" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5"/>
          <circle cx="95" cy="68" r="5" fill="#F472B6"/>
          <circle cx="95" cy="68" r="1.6" fill="#FFFFFF"/>
          <path d="M26 30C34 22 44 22 48 26" stroke="#38BDF8" stroke-width="2.4" stroke-linecap="round" fill="none"/>`;
      case 'crown':
        return `
          <path d="M44 24L49 12L60 20L71 12L76 24Z" fill="#FBBF24" stroke="#B45309" stroke-width="1.6" stroke-linejoin="round"/>`;
      case 'lantern':
        return `
          <g transform="translate(88,60)">
            <rect x="0" y="4" width="14" height="18" rx="5" fill="#FEF08A" stroke="#D97706" stroke-width="1.6"/>
            <path d="M3 4C3 -1 11 -1 11 4" stroke="#D97706" stroke-width="1.5" fill="none"/>
          </g>`;
      case 'prism':
        return `
          <polygon points="96,54 108,76 84,76" fill="rgba(255,255,255,0.75)" stroke="#6366F1" stroke-width="1.8"/>`;
      default:
        return `
          <path d="M92 26L94 32L100 34L94 36L92 42L90 36L84 34L90 32Z" fill="#FBBF24"/>`;
    }
  }

  function faceMarkup(mood) {
    if (mood === 'dreamy') {
      return `
        <path d="M44 55C46 58 50 58 52 55" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <path d="M68 55C70 58 74 58 76 55" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        <path d="M56 61C58 63.5 62 63.5 64 61" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/>`;
    }
    if (mood === 'wink') {
      return `
        <circle cx="48" cy="54" r="3" fill="#1E293B"/>
        <path d="M68 54L75 54" stroke="#1E293B" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M55 61C58 65 63 65 66 61" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/>`;
    }
    return `
      <circle cx="48" cy="54" r="3.1" fill="#1E293B"/>
      <circle cx="49" cy="52.8" r="1" fill="#FFFFFF"/>
      <circle cx="72" cy="54" r="3.1" fill="#1E293B"/>
      <circle cx="73" cy="52.8" r="1" fill="#FFFFFF"/>
      <path d="M56 61C58.2 63.6 61.8 63.6 64 61" stroke="#1E293B" stroke-width="2" stroke-linecap="round" fill="none"/>`;
  }

  let uidSeq = 1;

  window.LumiIP = {
    getPreset(key) {
      return OUTFITS[key] || OUTFITS.INTP;
    },
    renderSVG(key, size) {
      const s = size || 96;
      const p = this.getPreset(key);
      const id = 'lg_' + (uidSeq++);
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 120 120" fill="none">
        <defs>
          <radialGradient id="${id}_aura" cx="50%" cy="46%" r="48%">
            <stop offset="0%" stop-color="${p.c1}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${p.c3}" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="${id}_bell" x1="22" y1="22" x2="96" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="${p.c1}"/>
            <stop offset="55%" stop-color="${p.c2}"/>
            <stop offset="100%" stop-color="${p.c3}"/>
          </linearGradient>
        </defs>
        <circle cx="60" cy="58" r="52" fill="url(#${id}_aura)"/>
        <!-- Soft Floating Ribbons / Tentacles -->
        <path d="M40 72C36 86 44 96 39 108" stroke="${p.c1}" stroke-width="4" stroke-linecap="round" opacity="0.82"/>
        <path d="M52 74C50 88 57 98 54 110" stroke="${p.c2}" stroke-width="4.2" stroke-linecap="round" opacity="0.86"/>
        <path d="M68 74C71 88 64 98 67 110" stroke="${p.c3}" stroke-width="4.2" stroke-linecap="round" opacity="0.86"/>
        <path d="M80 72C84 86 76 96 81 108" stroke="${p.c1}" stroke-width="3.8" stroke-linecap="round" opacity="0.78"/>
        <!-- Bioluminescent Bell -->
        <path d="M26 62C26 36 41 22 60 22C79 22 94 36 94 62C94 70 86 74 78 72C72 70.5 66 74 60 74C54 74 48 70.5 42 72C34 74 26 70 26 62Z" fill="url(#${id}_bell)" opacity="0.92"/>
        <!-- Inner translucent glow -->
        <path d="M34 54C35 38 45 29 58 28" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round" opacity="0.62"/>
        <ellipse cx="42" cy="60" rx="5" ry="2.8" fill="#FDA4AF" opacity="0.65"/>
        <ellipse cx="78" cy="60" rx="5" ry="2.8" fill="#FDA4AF" opacity="0.65"/>
        ${faceMarkup(p.mood)}
        ${propMarkup(p.prop)}
      </svg>`;
    },
    loadImage(key) {
      return new Promise((resolve) => {
        const svg = this.renderSVG(key, 240);
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      });
    }
  };
})();
