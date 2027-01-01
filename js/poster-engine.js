/**
 * UNSURE LAB 7.2.1 · 1080x1440 Luminous Ticket & Full Persona Passport Poster Engine
 * Dual-Theme Native Rendering:
 *   - Day Mode: Warm Porcelain & Sunlit Tideglass Collector Ticket
 *   - Midnight Mode: Deep Obsidian Velvet & Bioluminescent Aurora Collector Ticket
 * Outputs crisp DataURL <img> for WeChat built-in browser long-press save.
 */
(function () {
  function isDark() {
    return document.documentElement.getAttribute('data-color-mode') === 'dark';
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
    const chars = Array.from(String(text || ''));
    let line = '';
    let row = 0;
    for (let i = 0; i < chars.length; i++) {
      const test = line + chars[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, x, y + row * lineH);
        row++;
        if (maxLines && row >= maxLines) return;
        line = chars[i];
      } else {
        line = test;
      }
    }
    if (line && (!maxLines || row < maxLines)) {
      ctx.fillText(line, x, y + row * lineH);
    }
  }

  function drawMiniRadar(ctx, cx, cy, r, dims, scores, accent, dark) {
    const n = Math.max(3, Math.min(9, (dims || []).length));
    ctx.strokeStyle = dark ? 'rgba(148,163,184,0.28)' : 'rgba(24,33,47,0.12)';
    ctx.lineWidth = 2;
    [0.33, 0.66, 1].forEach(lv => {
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
        const px = cx + r * lv * Math.cos(a);
        const py = cy + r * lv * Math.sin(a);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    });

    // Radial spokes
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
      ctx.stroke();
    }

    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      const v = Math.max(0.12, Math.min(1, (scores[i] || 50) / 100));
      const px = cx + r * v * Math.cos(a);
      const py = cy + r * v * Math.sin(a);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = dark ? 'rgba(96, 165, 250, 0.28)' : 'rgba(43, 127, 255, 0.2)';
    ctx.fill();
    ctx.strokeStyle = accent || (dark ? '#60A5FA' : '#2B7FFF');
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = dark ? '#CBD5E1' : '#334155';
    ctx.font = '700 22px "PingFang SC", "Noto Sans SC", sans-serif';
    ctx.textAlign = 'center';
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      const lx = cx + (r + 36) * Math.cos(a);
      const ly = cy + (r + 32) * Math.sin(a) + 7;
      ctx.fillText((dims[i] && (dims[i].short || dims[i].name)) || '', lx, ly);
    }
  }

  window.PosterEngine = {
    async generateTicket(report, quiz, nick) {
      const dark = isDark();
      const W = 1080, H = 1440;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Backdrop Gradient (Midnight Obsidian Velvet vs Warm Porcelain)
      const bg = ctx.createLinearGradient(0, 0, W, H);
      if (dark) {
        bg.addColorStop(0, '#090F1A');
        bg.addColorStop(0.52, '#111A2E');
        bg.addColorStop(1, '#1A152C');
      } else {
        bg.addColorStop(0, '#FAF8F4');
        bg.addColorStop(0.55, '#EFF5FF');
        bg.addColorStop(1, '#FFF1F5');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Soft bioluminescent aurora orbs
      const orb1 = ctx.createRadialGradient(180, 220, 20, 180, 220, 360);
      orb1.addColorStop(0, dark ? 'rgba(56,189,248,0.20)' : 'rgba(56,189,248,0.22)');
      orb1.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, W, H);

      if (dark) {
        const orb2 = ctx.createRadialGradient(W - 160, H - 260, 20, W - 160, H - 260, 380);
        orb2.addColorStop(0, 'rgba(167,139,250,0.18)');
        orb2.addColorStop(1, 'rgba(167,139,250,0)');
        ctx.fillStyle = orb2;
        ctx.fillRect(0, 0, W, H);
      }

      // Main Collector Ticket Card
      ctx.save();
      ctx.shadowColor = dark ? 'rgba(0,0,0,0.55)' : 'rgba(24,33,47,0.10)';
      ctx.shadowBlur = 46;
      ctx.shadowOffsetY = 20;
      roundRect(ctx, 64, 68, W - 128, H - 136, 48);
      ctx.fillStyle = dark ? '#131C2D' : '#FFFFFF';
      ctx.fill();
      ctx.restore();

      if (dark) {
        ctx.save();
        roundRect(ctx, 64, 68, W - 128, H - 136, 48);
        ctx.strokeStyle = 'rgba(148,163,184,0.24)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }

      // Header Row
      ctx.fillStyle = dark ? '#60A5FA' : '#2563EB';
      ctx.font = '800 28px "PingFang SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('测不准研究所 · UNSURE LAB 7.2.1', 118, 146);

      ctx.fillStyle = dark ? '#94A3B8' : '#64748B';
      ctx.font = '600 24px "PingFang SC", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`观测者：${nick || 'Biubiu'}`, W - 118, 146);

      // Illustrated Persona Portrait (fallback to LUMI SVG)
      const rawKey = String(report.avatarKey || '').toUpperCase().trim();
      const personaInfo = window.UNSURE_PERSONAS && (window.UNSURE_PERSONAS[rawKey] || window.UNSURE_PERSONAS[rawKey.slice(0, 4)]);
      let portraitImg = null;
      if (personaInfo && personaInfo.img) {
        portraitImg = await new Promise((resolve) => {
          const im = new Image();
          im.onload = () => resolve(im);
          im.onerror = () => resolve(null);
          im.src = personaInfo.img;
        });
      }
      if (portraitImg) {
        ctx.save();
        roundRect(ctx, W / 2 - 102, 168, 204, 256, 28);
        ctx.clip();
        ctx.drawImage(portraitImg, W / 2 - 102, 168, 204, 272);
        if (dark) {
          // Subtle warm obsidian vignette so portrait blends harmoniously into dark ticket
          const vig = ctx.createLinearGradient(0, 168, 0, 424);
          vig.addColorStop(0, 'rgba(11,16,24,0.06)');
          vig.addColorStop(1, 'rgba(11,16,24,0.28)');
          ctx.fillStyle = vig;
          ctx.fillRect(W / 2 - 102, 168, 204, 256);
        }
        ctx.restore();
        ctx.save();
        roundRect(ctx, W / 2 - 102, 168, 204, 256, 28);
        ctx.strokeStyle = dark ? 'rgba(148,163,184,0.34)' : 'rgba(24,33,47,0.12)';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.restore();
      } else {
        const lumiImg = window.LumiIP ? await window.LumiIP.loadImage(report.avatarKey || 'INTP') : null;
        if (lumiImg) {
          ctx.drawImage(lumiImg, W / 2 - 118, 178, 236, 236);
        }
      }

      // Kicker & Archetype Title
      ctx.textAlign = 'center';
      ctx.fillStyle = dark ? '#A78BFA' : '#7C5CFF';
      ctx.font = '700 26px "PingFang SC", sans-serif';
      ctx.fillText(report.kicker || (quiz && quiz.title) || '微光观测档案', W / 2, 448);

      ctx.fillStyle = dark ? '#EDF2FA' : '#141D2B';
      ctx.font = '900 58px "PingFang SC", sans-serif';
      ctx.fillText(report.name || '微光探索者', W / 2, 522);

      // Tags
      const tags = (report.tags || []).slice(0, 3);
      ctx.font = '700 24px "PingFang SC", sans-serif';
      let totalTagW = 0;
      const widths = tags.map(t => ctx.measureText(t).width + 44);
      widths.forEach(w => totalTagW += w + 16);
      let tx = W / 2 - (totalTagW - 16) / 2;
      tags.forEach((t, i) => {
        roundRect(ctx, tx, 552, widths[i], 48, 24);
        ctx.fillStyle = dark ? 'rgba(96, 165, 250, 0.16)' : '#EFF5FF';
        ctx.fill();
        if (dark) {
          ctx.strokeStyle = 'rgba(96, 165, 250, 0.34)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.fillStyle = dark ? '#93C5FD' : '#2563EB';
        ctx.fillText(t, tx + widths[i] / 2, 585);
        tx += widths[i] + 16;
      });

      // Quote
      ctx.fillStyle = dark ? '#CBD5E1' : '#3E4C61';
      ctx.font = '600 28px "PingFang SC", sans-serif';
      wrapText(ctx, `“${report.quote || ''}”`, W / 2, 654, W - 240, 42, 2);

      // Mini Radar Chart
      const dims = report.dims || (quiz && quiz.dims) || [];
      if (dims.length >= 3 && report.scores && report.scores.length >= 3) {
        drawMiniRadar(ctx, W / 2, 922, 162, dims, report.scores, dark ? '#60A5FA' : '#2563EB', dark);
      }

      // Ticket Perforation Divider
      ctx.save();
      ctx.setLineDash([12, 12]);
      ctx.strokeStyle = dark ? 'rgba(148,163,184,0.28)' : 'rgba(24,33,47,0.16)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(114, 1174);
      ctx.lineTo(W - 114, 1174);
      ctx.stroke();
      ctx.restore();

      // Bottom Footnote
      ctx.textAlign = 'left';
      ctx.fillStyle = dark ? '#EDF2FA' : '#141D2B';
      ctx.font = '800 28px "PingFang SC", sans-serif';
      ctx.fillText(`${report.artifactEmoji || '✨'} 已点亮生态缸物件：${report.artifactName || '微光标本'}`, 118, 1236);

      ctx.fillStyle = dark ? '#94A3B8' : '#5B687C';
      ctx.font = '600 23px "PingFang SC", sans-serif';
      ctx.fillText('永久免费 · 0广告 · 长按保存票根或发给好友双人合盘', 118, 1284);
      ctx.fillText(`ce.libiubiu.com · ${new Date().toISOString().slice(0, 10)}`, 118, 1324);

      return canvas.toDataURL('image/png');
    },

    async generatePassportPoster(history, nick, synthesis) {
      const dark = isDark();
      const W = 1080, H = 1440;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      const bg = ctx.createLinearGradient(0, 0, W, H);
      if (dark) {
        bg.addColorStop(0, '#090F1A');
        bg.addColorStop(0.5, '#121B2E');
        bg.addColorStop(1, '#1B162B');
      } else {
        bg.addColorStop(0, '#E8F4FF');
        bg.addColorStop(0.5, '#F5F2FF');
        bg.addColorStop(1, '#FFF4EB');
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      roundRect(ctx, 64, 68, W - 128, H - 136, 48);
      ctx.fillStyle = dark ? '#131C2D' : '#FFFFFF';
      ctx.fill();
      if (dark) {
        ctx.strokeStyle = 'rgba(148,163,184,0.24)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      ctx.textAlign = 'center';
      ctx.fillStyle = dark ? '#60A5FA' : '#2563EB';
      ctx.font = '800 28px "PingFang SC", sans-serif';
      ctx.fillText('测不准研究所 · 个人全维人格护照', W / 2, 152);

      const topAvatar = (history[0] && history[0].avatarKey) || 'INTP';
      const lumiImg = window.LumiIP ? await window.LumiIP.loadImage(topAvatar) : null;
      if (lumiImg) ctx.drawImage(lumiImg, W / 2 - 110, 184, 220, 220);

      ctx.fillStyle = dark ? '#EDF2FA' : '#141D2B';
      ctx.font = '900 54px "PingFang SC", sans-serif';
      ctx.fillText(`${nick || 'Biubiu'} 的微光观测缸`, W / 2, 464);

      ctx.fillStyle = dark ? '#94A3B8' : '#5B687C';
      ctx.font = '600 26px "PingFang SC", sans-serif';
      ctx.fillText(`已点亮 ${history.length} 枚自我观测节点`, W / 2, 514);

      // List up to 6 unlocked records
      const items = history.slice(0, 6);
      items.forEach((it, idx) => {
        const y = 576 + idx * 82;
        roundRect(ctx, 118, y, W - 236, 66, 20);
        ctx.fillStyle = dark ? '#1A2438' : '#F8FAFC';
        ctx.fill();
        if (dark) {
          ctx.strokeStyle = 'rgba(148,163,184,0.18)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.textAlign = 'left';
        ctx.fillStyle = dark ? '#EDF2FA' : '#141D2B';
        ctx.font = '800 26px "PingFang SC", sans-serif';
        ctx.fillText(`${it.artifactEmoji || '✨'} ${it.quizTitle}`, 148, y + 42);
        ctx.textAlign = 'right';
        ctx.fillStyle = dark ? '#60A5FA' : '#2563EB';
        ctx.fillText(it.resultName, W - 148, y + 42);
      });

      // Synthesis block
      ctx.textAlign = 'left';
      ctx.fillStyle = dark ? '#A78BFA' : '#7C5CFF';
      ctx.font = '800 26px "PingFang SC", sans-serif';
      ctx.fillText('LUMI 跨维度合批', 118, 1116);
      ctx.fillStyle = dark ? '#CBD5E1' : '#3E4C61';
      ctx.font = '600 25px "PingFang SC", sans-serif';
      wrapText(ctx, synthesis.body, 118, 1162, W - 236, 40, 4);

      ctx.fillStyle = dark ? '#94A3B8' : '#64748B';
      ctx.font = '600 22px "PingFang SC", sans-serif';
      ctx.fillText('UNSURE LAB 7.2.1 · ce.libiubiu.com', 118, 1330);

      return canvas.toDataURL('image/png');
    }
  };
})();
