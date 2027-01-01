/**
 * UNSURE LAB 6.3 · Multi-Chart SVG Visualization Engine (Day / Midnight / High-Contrast Native)
 * 1. Multi-Axis Radar Chart (4-9 axes + dual comparison)
 * 2. Horizontal Bidirectional Spectrum Bars
 * 3. TRUE 2D Cartesian Quadrant Scatter Plot (collision-safe pill label + obsidian dark jewel quadrants)
 * 4. Pro Studio Acoustic Equalizer & Frequency Card (dark-glass LED segments)
 * 5. Semicircular Cockpit Gauge Dial (for Reality Simulators)
 * 6. Five-Element (金木水火土) Balance Pentagon Chart
 * 7. Personal Cross-Test Constellation Star Map
 */
(function () {
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function isDark() {
    return document.documentElement.getAttribute('data-color-mode') === 'dark';
  }

  function isHighContrast() {
    return document.documentElement.getAttribute('data-contrast') === 'high';
  }

  window.ChartEngine = {
    renderRadarSVG(dims, scores, opts) {
      const o = opts || {};
      const dark = isDark();
      const hc = isHighContrast();
      const n = dims.length;
      const size = o.size || 236;
      const padX = n >= 8 ? 164 : 128;
      const vw = size + padX;
      const vh = size + 40;
      const cx = vw / 2;
      const cy = vh / 2;
      const rMax = size * 0.34;
      const accent = o.accent || (dark ? '#60A5FA' : '#2563EB');
      const compareScores = o.compareScores || null;

      const gridStroke = dark
        ? (hc ? 'rgba(226,232,240,0.45)' : 'rgba(148,163,184,0.22)')
        : (hc ? 'rgba(15,23,42,0.38)' : 'rgba(24,33,47,0.11)');
      const labelFill = dark
        ? (hc ? '#FFFFFF' : '#CBD5E1')
        : (hc ? '#000000' : '#334155');
      const dotStroke = dark ? '#0B1018' : '#FFFFFF';

      let grid = '';
      [0.25, 0.5, 0.75, 1].forEach((lv) => {
        const pts = [];
        for (let i = 0; i < n; i++) {
          const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
          pts.push(`${(cx + rMax * lv * Math.cos(ang)).toFixed(1)},${(cy + rMax * lv * Math.sin(ang)).toFixed(1)}`);
        }
        grid += `<polygon points="${pts.join(' ')}" fill="none" stroke="${gridStroke}" stroke-width="1"/>`;
      });

      let axes = '';
      let labels = '';
      const polyPts = [];
      const cmpPts = [];
      const dots = [];

      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
        const cos = Math.cos(ang);
        const sin = Math.sin(ang);
        const x2 = cx + rMax * cos;
        const y2 = cy + rMax * sin;
        axes += `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${gridStroke}" stroke-width="1"/>`;

        const v = Math.max(8, Math.min(100, Number(scores[i] || 50))) / 100;
        const px = cx + rMax * v * cos;
        const py = cy + rMax * v * sin;
        polyPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
        dots.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.2" fill="${accent}" stroke="${dotStroke}" stroke-width="1.8"/>`);

        if (compareScores && compareScores[i] != null) {
          const cv = Math.max(8, Math.min(100, Number(compareScores[i]))) / 100;
          cmpPts.push(`${(cx + rMax * cv * cos).toFixed(1)},${(cy + rMax * cv * sin).toFixed(1)}`);
        }

        const lx = cx + (rMax + 18) * cos;
        const ly = cy + (rMax + 16) * sin;
        const anchor = Math.abs(cos) < 0.2 ? 'middle' : (cos > 0 ? 'start' : 'end');
        const fs = n >= 8 ? 10.5 : 11.5;
        labels += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}" font-size="${fs}" font-weight="700" fill="${labelFill}">${esc(dims[i].short || dims[i].name)}</text>`;
      }

      const cmpPoly = cmpPts.length
        ? `<polygon points="${cmpPts.join(' ')}" fill="rgba(251,113,133,0.18)" stroke="#FB7185" stroke-width="2" stroke-dasharray="4 3"/>`
        : '';

      const ariaDesc = dims.map((d, i) => `${d.short || d.name} ${Math.round(scores[i] || 50)}%`).join('，');
      return `<svg role="img" aria-label="多维雷达图：${esc(ariaDesc)}" viewBox="0 0 ${vw} ${vh}" width="100%" style="max-width:360px;margin:0 auto;display:block">
        ${grid}
        ${axes}
        ${cmpPoly}
        <polygon points="${polyPts.join(' ')}" fill="${accent}" fill-opacity="${dark ? '0.24' : '0.18'}" stroke="${accent}" stroke-width="2.4" stroke-linejoin="round"/>
        ${dots.join('')}
        ${labels}
      </svg>`;
    },

    renderSpectrumBars(dims, scores, compareScores) {
      return dims.map((d, i) => {
        const val = Math.max(0, Math.min(100, Math.round(scores[i] ?? 50)));
        const leftLbl = d.leftLabel || '低倾向';
        const rightLbl = d.rightLabel || '高倾向';
        const cmpHtml = (compareScores && compareScores[i] != null)
          ? `<div style="position:absolute;top:-3px;left:${Math.round(compareScores[i])}%;transform:translateX(-50%);width:10px;height:14px;border-radius:4px;background:var(--coral);border:1.5px solid var(--bg-elevated);box-shadow:0 2px 6px rgba(242,95,115,0.4)" title="好友位置"></div>`
          : '';
        return `
          <div style="margin-bottom:10px">
            <div style="display:flex;justify-content:space-between;align-items:baseline;font-size:12.5px;margin-bottom:4px">
              <span style="font-weight:750;color:var(--ink-primary)">${esc(d.name)}</span>
              <span style="font-weight:800;color:var(--accent);font-family:var(--font-mono)">${val}%</span>
            </div>
            <div role="progressbar" aria-label="${esc(d.name)}" aria-valuenow="${val}" aria-valuemin="0" aria-valuemax="100" style="position:relative;height:8px;border-radius:999px;background:var(--bg-tint);border:1px solid var(--border-subtle)">
              <div style="position:absolute;left:50%;top:0;bottom:0;width:1px;background:var(--border-strong)"></div>
              <div style="height:100%;width:${val}%;border-radius:999px;background:linear-gradient(90deg,var(--accent),#60A5FA)"></div>
              ${cmpHtml}
            </div>
            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--ink-muted);margin-top:3px">
              <span>${esc(leftLbl)}</span>
              <span>${esc(rightLbl)}</span>
            </div>
          </div>`;
      }).join('');
    },

    renderQuadrantSVG(xVal, yVal, cfg, compareXY) {
      const c = cfg || {};
      const dark = isDark();
      const hc = isHighContrast();
      const w = 340, h = 276, pad = 40;
      const plotW = w - pad * 2;
      const plotH = h - pad * 2;
      const cx = pad + plotW / 2;
      const cy = pad + plotH / 2;
      const px = pad + (Math.max(8, Math.min(92, xVal)) / 100) * plotW;
      const py = pad + (1 - Math.max(8, Math.min(92, yVal)) / 100) * plotH;

      // Bespoke Obsidian Jewel-Toned Palette for Midnight Mode vs Warm Soft Pastels for Day Mode
      const qFill = dark
        ? (hc ? ['#0F2440', '#0B2D24', '#331124', '#30230D'] : ['#132238', '#0F2823', '#2B1623', '#292114'])
        : ['#EFF6FF', '#ECFDF5', '#FFF1F2', '#FEFCE8'];
      const qStroke = dark
        ? (hc ? ['#60A5FA', '#34D399', '#FB7185', '#FBBF24'] : ['rgba(96,165,250,0.22)', 'rgba(52,211,153,0.22)', 'rgba(251,113,133,0.22)', 'rgba(251,191,36,0.22)'])
        : ['rgba(37,99,235,0.10)', 'rgba(5,150,105,0.10)', 'rgba(225,29,72,0.10)', 'rgba(217,119,6,0.10)'];
      const qText = dark
        ? ['#7DD3FC', '#6EE7B7', '#FDA4AF', '#FCD34D']
        : ['#1D4ED8', '#047857', '#BE123C', '#B45309'];
      const axisStroke = dark ? 'rgba(148,163,184,0.42)' : '#94A3B8';
      const axisMain = dark ? (hc ? '#FFFFFF' : '#CBD5E1') : (hc ? '#000000' : '#334155');
      const axisSide = dark ? (hc ? '#F1F5F9' : '#94A3B8') : (hc ? '#111827' : '#475569');
      const dotFill = dark ? '#38BDF8' : '#2563EB';
      const dotRing = dark ? '#0B1018' : '#FFFFFF';
      const pillBg = dark ? '#EDF2FA' : 'rgba(20,29,43,0.92)';
      const pillInk = dark ? '#0B1018' : '#FFFFFF';

      const putBelow = (py < pad + 34) || (py > cy - 20 && py < cy + 8);
      const lblY = putBelow ? py + 24 : py - 15;
      const lblX = Math.max(pad + 34, Math.min(w - pad - 34, px));

      let cmpDot = '';
      if (compareXY) {
        const cpx = pad + (Math.max(8, Math.min(92, compareXY.x)) / 100) * plotW;
        const cpy = pad + (1 - Math.max(8, Math.min(92, compareXY.y)) / 100) * plotH;
        cmpDot = `
          <line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${cpx.toFixed(1)}" y2="${cpy.toFixed(1)}" stroke="#FB7185" stroke-width="1.6" stroke-dasharray="4 3"/>
          <circle cx="${cpx.toFixed(1)}" cy="${cpy.toFixed(1)}" r="5.5" fill="#FB7185" stroke="${dotRing}" stroke-width="2"/>`;
      }

      return `<svg role="img" aria-label="二维四象限坐标图：横轴${esc(c.xLeft || '左')}到${esc(c.xRight || '右')}，纵轴${esc(c.yBottom || '低')}到${esc(c.yTop || '高')}" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:340px;margin:0 auto;display:block">
        <rect x="${pad}" y="${pad}" width="${plotW / 2 - 2}" height="${plotH / 2 - 2}" fill="${qFill[0]}" stroke="${qStroke[0]}" stroke-width="1" rx="8"/>
        <rect x="${cx + 2}" y="${pad}" width="${plotW / 2 - 2}" height="${plotH / 2 - 2}" fill="${qFill[1]}" stroke="${qStroke[1]}" stroke-width="1" rx="8"/>
        <rect x="${pad}" y="${cy + 2}" width="${plotW / 2 - 2}" height="${plotH / 2 - 2}" fill="${qFill[2]}" stroke="${qStroke[2]}" stroke-width="1" rx="8"/>
        <rect x="${cx + 2}" y="${cy + 2}" width="${plotW / 2 - 2}" height="${plotH / 2 - 2}" fill="${qFill[3]}" stroke="${qStroke[3]}" stroke-width="1" rx="8"/>
        <line x1="${pad}" y1="${cy}" x2="${w - pad}" y2="${cy}" stroke="${axisStroke}" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="${cx}" y1="${pad}" x2="${cx}" y2="${h - pad}" stroke="${axisStroke}" stroke-width="1.2" stroke-dasharray="3 3"/>
        <text x="${pad + 9}" y="${pad + 17}" font-size="10.5" font-weight="750" fill="${qText[0]}">${esc(c.qTL || '左上象限')}</text>
        <text x="${w - pad - 9}" y="${pad + 17}" text-anchor="end" font-size="10.5" font-weight="750" fill="${qText[1]}">${esc(c.qTR || '右上象限')}</text>
        <text x="${pad + 9}" y="${h - pad - 9}" font-size="10.5" font-weight="750" fill="${qText[2]}">${esc(c.qBL || '左下象限')}</text>
        <text x="${w - pad - 9}" y="${h - pad - 9}" text-anchor="end" font-size="10.5" font-weight="750" fill="${qText[3]}">${esc(c.qBR || '右下象限')}</text>
        <text x="${cx}" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="${axisMain}">↑ ${esc(c.yTop || '高纵轴')}</text>
        <text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="11" font-weight="800" fill="${axisMain}">↓ ${esc(c.yBottom || '低纵轴')}</text>
        <text x="6" y="${cy + 4}" font-size="10" font-weight="700" fill="${axisSide}">${esc(c.xLeft || '左')}</text>
        <text x="${w - 6}" y="${cy + 4}" text-anchor="end" font-size="10" font-weight="700" fill="${axisSide}">${esc(c.xRight || '右')}</text>
        ${cmpDot}
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="13" fill="${dotFill}" opacity="0.26"/>
        <circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="6" fill="${dotFill}" stroke="${dotRing}" stroke-width="2.2"/>
        <rect x="${(lblX - 28).toFixed(1)}" y="${(lblY - 11).toFixed(1)}" width="56" height="17" rx="8.5" fill="${pillBg}"/>
        <text x="${lblX.toFixed(1)}" y="${(lblY + 1).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="${pillInk}">你在这里</text>
      </svg>`;
    },

    /**
     * Pro Studio Acoustic Equalizer Card (Dark Glass + Segmented LED Bars)
     */
    renderVoiceSpectrumSVG(metrics, rawTel) {
      const m = metrics || { pitch: 58, brightness: 64, cadence: 52, warmth: 74 };
      const tel = rawTel || { avgHz: 172, centroidHz: 1950, speechPct: m.cadence, warmthPct: m.warmth };
      const channels = [
        { k: '声线基频', sub: `${tel.avgHz}Hz`, v: m.pitch, c: '#38BDF8' },
        { k: '泛音明亮', sub: `${tel.centroidHz}Hz`, v: m.brightness, c: '#818CF8' },
        { k: '节奏活跃', sub: `${tel.speechPct}%`, v: m.cadence, c: '#34D399' },
        { k: '气声柔和', sub: `${tel.warmthPct}%`, v: m.warmth, c: '#F472B6' }
      ];
      const segs = 10;
      return `<svg role="img" aria-label="四段声学均衡器：基频${m.pitch}，明亮${m.brightness}，节奏${m.cadence}，柔和${m.warmth}" viewBox="0 0 360 220" width="100%" style="max-width:380px;margin:0 auto;display:block">
        <defs>
          <linearGradient id="eqBg" x1="0" y1="0" x2="360" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#0F172A"/>
            <stop offset="100%" stop-color="#1E293B"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="360" height="220" rx="16" fill="url(#eqBg)" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
        <text x="18" y="24" font-size="10" font-weight="700" fill="#94A3B8" letter-spacing="1.2">ACOUSTIC EQ · 4-BAND ANALYZER</text>
        <circle cx="336" cy="20" r="4" fill="#34D399"/>
        ${[52, 92, 132].map(y => `<line x1="16" y1="${y}" x2="344" y2="${y}" stroke="rgba(148,163,184,0.14)" stroke-dasharray="3 3"/>`).join('')}
        ${channels.map((ch, idx) => {
          const x = 28 + idx * 82;
          const lit = Math.max(1, Math.round((ch.v / 100) * segs));
          let blocks = '';
          for (let s = 0; s < segs; s++) {
            const by = 152 - s * 11;
            const on = s < lit;
            blocks += `<rect x="${x}" y="${by}" width="54" height="7.5" rx="3" fill="${on ? ch.c : 'rgba(255,255,255,0.08)'}" opacity="${on ? (0.58 + (s / segs) * 0.42).toFixed(2) : '1'}"/>`;
          }
          return `
            ${blocks}
            <text x="${x + 27}" y="44" text-anchor="middle" font-size="12" font-weight="850" fill="${ch.c}">${ch.v}</text>
            <text x="${x + 27}" y="182" text-anchor="middle" font-size="11" font-weight="750" fill="#F1F5F9">${ch.k}</text>
            <text x="${x + 27}" y="198" text-anchor="middle" font-size="9.5" font-weight="600" fill="#94A3B8">${ch.sub}</text>`;
        }).join('')}
      </svg>`;
    },

    renderFiveElementsSVG(wuxing) {
      const dark = isDark();
      const order = dark
        ? [
            { k: '木', c: '#34D399' },
            { k: '火', c: '#FB7185' },
            { k: '土', c: '#FBBF24' },
            { k: '金', c: '#CBD5E1' },
            { k: '水', c: '#60A5FA' }
          ]
        : [
            { k: '木', c: '#059669' },
            { k: '火', c: '#E11D48' },
            { k: '土', c: '#B45309' },
            { k: '金', c: '#475569' },
            { k: '水', c: '#2563EB' }
          ];
      const cx = 120, cy = 104, rMax = 68;
      const pts = order.map((item, i) => {
        const ang = -Math.PI / 2 + (2 * Math.PI * i) / 5;
        const v = Math.max(15, Math.min(100, (wuxing[item.k] || 20) * 2.2)) / 100;
        return {
          x: cx + rMax * v * Math.cos(ang),
          y: cy + rMax * v * Math.sin(ang),
          lx: cx + (rMax + 20) * Math.cos(ang),
          ly: cy + (rMax + 18) * Math.sin(ang),
          item,
          pct: wuxing[item.k] || 20
        };
      });
      const outer = order.map((_, i) => {
        const ang = -Math.PI / 2 + (2 * Math.PI * i) / 5;
        return `${(cx + rMax * Math.cos(ang)).toFixed(1)},${(cy + rMax * Math.sin(ang)).toFixed(1)}`;
      }).join(' ');
      const inner = order.map((_, i) => {
        const ang = -Math.PI / 2 + (2 * Math.PI * i) / 5;
        return `${(cx + rMax * 0.5 * Math.cos(ang)).toFixed(1)},${(cy + rMax * 0.5 * Math.sin(ang)).toFixed(1)}`;
      }).join(' ');

      const polyBg = dark ? 'rgba(148,163,184,0.06)' : 'rgba(24,33,47,0.03)';
      const polyStroke = dark ? 'rgba(148,163,184,0.28)' : 'rgba(24,33,47,0.14)';
      const dataFill = dark ? 'rgba(129,140,248,0.26)' : 'rgba(99,102,241,0.18)';
      const dataStroke = dark ? '#818CF8' : '#6366F1';
      const dotRing = dark ? '#0B1018' : '#FFFFFF';

      const ariaDesc = pts.map(p => `${p.item.k}${p.pct}%`).join('，');
      return `<svg role="img" aria-label="五行能量平衡五边形图：${esc(ariaDesc)}" viewBox="0 0 240 205" width="100%" style="max-width:230px;margin:0 auto;display:block">
        <polygon points="${outer}" fill="${polyBg}" stroke="${polyStroke}" stroke-width="1"/>
        <polygon points="${inner}" fill="none" stroke="${polyStroke}" stroke-width="0.8" stroke-dasharray="3 3"/>
        <polygon points="${pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" fill="${dataFill}" stroke="${dataStroke}" stroke-width="2.2"/>
        ${pts.map(p => `
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${p.item.c}" stroke="${dotRing}" stroke-width="1.6"/>
          <text x="${p.lx.toFixed(1)}" y="${(p.ly + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="${p.item.c}">${p.item.k} ${p.pct}%</text>
        `).join('')}
      </svg>`;
    },

    renderGaugeSVG(score, max, unit, tier) {
      const safeMax = Math.max(1, Number(max) || 100);
      const ratio = Math.max(0.03, Math.min(1, Number(score) / safeMax));
      const r = 82;
      const cx = 120;
      const cy = 108;
      const arcLen = Math.PI * r;
      const dashOffset = (arcLen * (1 - ratio)).toFixed(1);
      const angle = Math.PI * (1 - ratio);
      const nx = (cx + r * Math.cos(angle)).toFixed(1);
      const ny = (cy - r * Math.sin(angle)).toFixed(1);

      return `<svg role="img" aria-label="推演仪表盘：${esc(score)}${esc(unit || '')}，${esc(tier || '实时推演')}" viewBox="0 0 240 142" width="100%" style="max-width:245px;margin:0 auto;display:block">
        <defs>
          <linearGradient id="gaugeGrad" x1="20" y1="108" x2="220" y2="108" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F25F73"/>
            <stop offset="50%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#34D399"/>
          </linearGradient>
        </defs>
        <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="14" stroke-linecap="round"/>
        <path d="M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}" fill="none" stroke="url(#gaugeGrad)" stroke-width="14" stroke-linecap="round" stroke-dasharray="${arcLen.toFixed(1)}" stroke-dashoffset="${dashOffset}"/>
        <circle cx="${nx}" cy="${ny}" r="7" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/>
        <text x="${cx}" y="${cy - 18}" text-anchor="middle" font-size="31" font-weight="900" fill="#FFFFFF">${esc(score)}<tspan font-size="14" font-weight="700" dx="2">${esc(unit || '')}</tspan></text>
        <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" font-weight="700" fill="#CBD5E1">${esc(tier || '实时推演')}</text>
      </svg>`;
    },

    renderStarMapSVG(records) {
      const dark = isDark();
      const list = (records || []).slice(0, 8);
      if (!list.length) {
        return `<div style="text-align:center;padding:18px 8px;color:var(--ink-muted);font-size:12.5px">完成任意 2 项观测后，这里会自动连结你的专属「微光自我星图」。</div>`;
      }
      const w = 320, h = 190, cx = 160, cy = 95;
      const pts = list.map((r, i) => {
        const ang = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(list.length, 3);
        const rad = list.length === 1 ? 0 : (i % 2 === 0 ? 64 : 50);
        return { x: cx + rad * Math.cos(ang), y: cy + rad * Math.sin(ang), r };
      });
      let lines = '';
      for (let i = 0; i < pts.length; i++) {
        const next = pts[(i + 1) % pts.length];
        if (pts.length > 1) {
          lines += `<line x1="${pts[i].x.toFixed(1)}" y1="${pts[i].y.toFixed(1)}" x2="${next.x.toFixed(1)}" y2="${next.y.toFixed(1)}" stroke="${dark ? 'rgba(96,165,250,0.42)' : 'rgba(43,127,255,0.28)'}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
        }
        lines += `<line x1="${cx}" y1="${cy}" x2="${pts[i].x.toFixed(1)}" y2="${pts[i].y.toFixed(1)}" stroke="${dark ? 'rgba(167,139,250,0.28)' : 'rgba(124,92,255,0.16)'}" stroke-width="1"/>`;
      }
      const dotFill = dark ? '#60A5FA' : '#2B7FFF';
      const dotRing = dark ? '#0B1018' : '#FFFFFF';
      const labelFill = dark ? '#E2E8F0' : '#334155';
      const ringStroke = dark ? 'rgba(148,163,184,0.16)' : 'rgba(24,33,47,0.08)';
      const nodes = pts.map(p => `
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="10" fill="${dark ? 'rgba(96,165,250,0.22)' : 'rgba(43,127,255,0.14)'}"/>
        <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${dotFill}" stroke="${dotRing}" stroke-width="1.5"/>
        <text x="${p.x.toFixed(1)}" y="${(p.y + 18).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${labelFill}">${esc((p.r.resultName || '').slice(0, 7))}</text>
      `).join('');

      return `<svg role="img" aria-label="个人微光自我星图，共${list.length}个观测节点" viewBox="0 0 ${w} ${h}" width="100%" style="max-width:340px;margin:0 auto;display:block">
        <circle cx="${cx}" cy="${cy}" r="76" fill="none" stroke="${ringStroke}" stroke-dasharray="4 4"/>
        ${lines}
        <circle cx="${cx}" cy="${cy}" r="6" fill="#A78BFA" opacity="0.35"/>
        ${nodes}
      </svg>`;
    }
  };
})();
