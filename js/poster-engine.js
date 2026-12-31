/**
 * UNSURE LAB 6.0 · 1080x1440 Luminous Ticket & Full Persona Passport Poster Engine
 * Outputs crisp DataURL <img> for WeChat built-in browser long-press save.
 */
(function () {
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

  function drawMiniRadar(ctx, cx, cy, r, dims, scores, accent) {
    const n = Math.max(3, Math.min(9, (dims || []).length));
    ctx.strokeStyle = 'rgba(24,33,47,0.12)';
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
    ctx.fillStyle = 'rgba(43, 127, 255, 0.2)';
    ctx.fill();
    ctx.strokeStyle = accent || '#2B7FFF';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#334155';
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
      const W = 1080, H = 1440;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Warm Porcelain Sunlit Gradient Backdrop
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#FAF8F4');
      bg.addColorStop(0.55, '#EFF5FF');
      bg.addColorStop(1, '#FFF1F5');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Soft bioluminescent orbs
      const orb1 = ctx.createRadialGradient(180, 220, 20, 180, 220, 320);
      orb1.addColorStop(0, 'rgba(56,189,248,0.22)');
      orb1.addColorStop(1, 'rgba(56,189,248,0)');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, W, H);

      // Main Porcelain Ticket Card
      ctx.save();
      ctx.shadowColor = 'rgba(24,33,47,0.10)';
      ctx.shadowBlur = 42;
      ctx.shadowOffsetY = 18;
      roundRect(ctx, 64, 68, W - 128, H - 136, 48);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
      ctx.restore();

      // Header Row
      ctx.fillStyle = '#2B7FFF';
      ctx.font = '800 28px "PingFang SC", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('测不准研究所 · UNSURE LAB 6.2', 118, 146);

      ctx.fillStyle = '#7C8798';
      ctx.font = '600 24px "PingFang SC", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(`观测者：${nick || 'Biubiu'}`, W - 118, 146);

      // Illustrated 16-Persona Portrait (fallback to LUMI SVG)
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
        ctx.restore();
        ctx.save();
        roundRect(ctx, W / 2 - 102, 168, 204, 256, 28);
        ctx.strokeStyle = 'rgba(24,33,47,0.12)';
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
      ctx.fillStyle = '#7C5CFF';
      ctx.font = '700 26px "PingFang SC", sans-serif';
      ctx.fillText(report.kicker || (quiz && quiz.title) || '微光观测档案', W / 2, 448);

      ctx.fillStyle = '#18212F';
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
        ctx.fillStyle = '#F1F5FF';
        ctx.fill();
        ctx.fillStyle = '#2B7FFF';
        ctx.fillText(t, tx + widths[i] / 2, 585);
        tx += widths[i] + 16;
      });

      // Quote
      ctx.fillStyle = '#475569';
      ctx.font = '600 28px "PingFang SC", sans-serif';
      wrapText(ctx, `“${report.quote || ''}”`, W / 2, 654, W - 240, 42, 2);

      // Mini Radar Chart
      const dims = report.dims || (quiz && quiz.dims) || [];
      if (dims.length >= 3 && report.scores && report.scores.length >= 3) {
        drawMiniRadar(ctx, W / 2, 922, 162, dims, report.scores, '#2B7FFF');
      }

      // Ticket Perforation Divider
      ctx.save();
      ctx.setLineDash([12, 12]);
      ctx.strokeStyle = 'rgba(24,33,47,0.16)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(114, 1174);
      ctx.lineTo(W - 114, 1174);
      ctx.stroke();
      ctx.restore();

      // Bottom Footnote
      ctx.textAlign = 'left';
      ctx.fillStyle = '#18212F';
      ctx.font = '800 28px "PingFang SC", sans-serif';
      ctx.fillText(`${report.artifactEmoji || '✨'} 已点亮生态缸物件：${report.artifactName || '微光标本'}`, 118, 1236);

      ctx.fillStyle = '#64748B';
      ctx.font = '600 23px "PingFang SC", sans-serif';
      ctx.fillText('永久免费 · 0广告 · 长按保存票根或发给好友双人合盘', 118, 1284);
      ctx.fillText(`ce.libiubiu.com · ${new Date().toISOString().slice(0, 10)}`, 118, 1324);

      return canvas.toDataURL('image/png');
    },

    async generatePassportPoster(history, nick, synthesis) {
      const W = 1080, H = 1440;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#E8F4FF');
      bg.addColorStop(0.5, '#F5F2FF');
      bg.addColorStop(1, '#FFF4EB');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      roundRect(ctx, 64, 68, W - 128, H - 136, 48);
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#2B7FFF';
      ctx.font = '800 28px "PingFang SC", sans-serif';
      ctx.fillText('测不准研究所 · 个人全维人格护照', W / 2, 152);

      const topAvatar = (history[0] && history[0].avatarKey) || 'INTP';
      const lumiImg = window.LumiIP ? await window.LumiIP.loadImage(topAvatar) : null;
      if (lumiImg) ctx.drawImage(lumiImg, W / 2 - 110, 184, 220, 220);

      ctx.fillStyle = '#18212F';
      ctx.font = '900 54px "PingFang SC", sans-serif';
      ctx.fillText(`${nick || 'Biubiu'} 的微光观测缸`, W / 2, 464);

      ctx.fillStyle = '#64748B';
      ctx.font = '600 26px "PingFang SC", sans-serif';
      ctx.fillText(`已点亮 ${history.length} 枚自我观测节点`, W / 2, 514);

      // List up to 6 unlocked records
      const items = history.slice(0, 6);
      items.forEach((it, idx) => {
        const y = 576 + idx * 82;
        roundRect(ctx, 118, y, W - 236, 66, 20);
        ctx.fillStyle = '#F8FAFC';
        ctx.fill();
        ctx.textAlign = 'left';
        ctx.fillStyle = '#18212F';
        ctx.font = '800 26px "PingFang SC", sans-serif';
        ctx.fillText(`${it.artifactEmoji || '✨'} ${it.quizTitle}`, 148, y + 42);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#2B7FFF';
        ctx.fillText(it.resultName, W - 148, y + 42);
      });

      // Synthesis block
      ctx.textAlign = 'left';
      ctx.fillStyle = '#7C5CFF';
      ctx.font = '800 26px "PingFang SC", sans-serif';
      ctx.fillText('LUMI 跨维度合批', 118, 1116);
      ctx.fillStyle = '#475569';
      ctx.font = '600 25px "PingFang SC", sans-serif';
      wrapText(ctx, synthesis.body, 118, 1162, W - 236, 40, 4);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '600 22px "PingFang SC", sans-serif';
      ctx.fillText(`UNSURE LAB 6.0 · ce.libiubiu.com`, 118, 1330);

      return canvas.toDataURL('image/png');
    }
  };
})();
