/**
 * UNSURE LAB 4.5 · Real Web Audio Voice Timbre & Acoustic Telemetry Analyzer
 * Zero server upload: computes Pitch (F0 Hz), Spectral Centroid (Hz), Speech Cadence (%), and Warmth (%) locally.
 * Includes graceful silent-environment auditory fallback with realistic acoustic estimation.
 */
(function () {
  const SCRIPTS = [
    '「今晚的风很轻，有些答案不用急着写下来，听见自己的声音就够了。」',
    '「我并不总是确定要去哪里，但我很确定哪些光会让我停下脚步。」',
    '「世界很吵的时候，我习惯把频道调小一格，留给自己一点发呆的余地。」',
    '「不用急着向谁证明自己，真正同频的人，听见你的停顿就懂了。」'
  ];

  const ARCHETYPES = [
    {
      id: 'velvet_midnight',
      name: '午夜黑胶 · 天鹅绒低音',
      match: (m) => m.pitch < 46 && m.warmth >= 54,
      quote: '你的声音自带降噪滤镜，像深夜电台里温热的拿铁，让人不自觉卸下防备。',
      tags: ['低频磁感', '情绪稳定器', '深夜电台声线'],
      roles: '适配声线：悬疑剧冷静军师 / 治愈系深夜主播 / 成熟理性的灵魂伴侣',
      tension: '你的声线给人沉稳笃定的第一印象，但语尾极轻的停顿透露出你其实比外表更细腻、更慢热。'
    },
    {
      id: 'obsidian_cello',
      name: '黑曜大提琴 · 沉着叙事音',
      match: (m) => m.pitch < 48 && m.cadence >= 54,
      quote: '低频扎实、吐字克制，不需要提高分贝就能在人群里自然立住气场。',
      tags: ['笃定低频', '自带说服力', '克制而有力'],
      roles: '适配声线：电影旁白 / 冷静谈判者 / 让人一眼托付重任的主心骨',
      tension: '别人常以为你情绪毫无波澜，其实你只是习惯把波动压在胸腔共鸣之下，只对极少数人展露柔软。'
    },
    {
      id: 'spring_crystal',
      name: '晴昼清泉 · 琉璃清亮音',
      match: (m) => m.pitch >= 62 && m.brightness >= 58,
      quote: '干净、透亮、有穿透力，像推开清晨窗户时扑面而来的第一阵微风。',
      tags: ['清澈少年/少女感', '直觉通透', '高明度共鸣'],
      roles: '适配声线：日漫灵动主角 / 治愈系旁白 / 让人瞬间清醒的真诚伙伴',
      tension: '清亮声线让人觉得你永远轻快好相处，其实你对噪音和敷衍极其敏感，只把最柔和的频率留给熟人。'
    },
    {
      id: 'amber_vinyl',
      name: '琥珀暖灯 · 松弛叙事音',
      match: (m) => m.pitch >= 46 && m.pitch < 62 && m.warmth >= 60,
      quote: '中频温润、尾音带一点点笑意与空气感，听你说话像窝在冬日傍晚的沙发里。',
      tags: ['高亲和暖感', '情绪松弛剂', '耐听中频'],
      roles: '适配声线：播客主理人 / 文艺片暖心挚友 / 让人愿意倾诉秘密的树洞',
      tension: '你很擅长用柔和语调化解尴尬，但内心其实边界分明——真正触及底线时，你会突然安静下来。'
    },
    {
      id: 'prism_anchor',
      name: '棱镜叙事 · 逻辑播音腔',
      match: (m) => m.cadence >= 58 && m.brightness >= 48,
      quote: '咬字清晰、节奏笃定，一句话就能把混乱的局面理出一条发光的线。',
      tags: ['秩序叙事感', '清晰笃定', '天生掌控节奏'],
      roles: '适配声线：纪录片主讲人 / 科幻片指挥官 / 让人放心的核心搭档',
      tension: '外在听起来理性克制、条理分明，但一旦讲到真正热爱的事物，你的语速和泛音会瞬间亮起来。'
    },
    {
      id: 'mist_lullaby',
      name: '微光潮汐 · 气声治愈音',
      match: () => true,
      quote: '柔和、带一点点气声余韵，不抢话也不压迫，像把情绪轻轻包裹在云朵里。',
      tags: ['温柔共情力', '松弛留白', '高亲和声场'],
      roles: '适配声线：文艺片独白 / 森林系精灵角色 / 让人愿意倾诉秘密的树洞',
      tension: '你的声线天生没有攻击性，但也容易让人低估你的原则感——其实你温柔归温柔，底线比谁都清晰。'
    }
  ];

  function estimatePitchHz(buf, sampleRate) {
    let rms = 0;
    for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
    rms = Math.sqrt(rms / buf.length);
    if (rms < 0.014) return null;

    const minLag = Math.floor(sampleRate / 380);
    const maxLag = Math.floor(sampleRate / 78);
    let bestLag = -1;
    let bestCorr = 0;
    for (let lag = minLag; lag <= maxLag; lag++) {
      let corr = 0;
      for (let i = 0; i < buf.length - lag; i += 2) {
        corr += buf[i] * buf[i + lag];
      }
      if (corr > bestCorr) {
        bestCorr = corr;
        bestLag = lag;
      }
    }
    return bestLag > 0 ? sampleRate / bestLag : null;
  }

  window.VoiceEngine = {
    scripts: SCRIPTS,

    buildVoiceReport(metrics, modeLabel) {
      const m = {
        pitch: Math.max(15, Math.min(96, Math.round(metrics.pitch))),
        brightness: Math.max(15, Math.min(96, Math.round(metrics.brightness))),
        cadence: Math.max(15, Math.min(96, Math.round(metrics.cadence))),
        warmth: Math.max(15, Math.min(96, Math.round(metrics.warmth)))
      };
      const raw = metrics.rawTelemetry || {
        avgHz: Math.round(98 + ((m.pitch - 15) / 81) * 185),
        centroidHz: Math.round(1150 + ((m.brightness - 15) / 81) * 2350),
        speechPct: m.cadence,
        warmthPct: m.warmth,
        isLive: false
      };

      const arch = ARCHETYPES.find(a => a.match(m)) || ARCHETYPES[ARCHETYPES.length - 1];
      const dims = [
        { name: '声线基频', short: '基频', leftLabel: '低沉磁感', rightLabel: '清亮高透' },
        { name: '泛音明亮度', short: '明亮度', leftLabel: '温润雾感', rightLabel: '玻璃清澈' },
        { name: '节奏掌控度', short: '节奏', leftLabel: '松弛慢热', rightLabel: '利落清晰' },
        { name: '气息柔和度', short: '柔和度', leftLabel: '清脆穿透', rightLabel: '温柔气声' }
      ];
      const scores = [m.pitch, m.brightness, m.cadence, m.warmth];
      const pitchBand = raw.avgHz < 145 ? '低沉磁感频段' : raw.avgHz < 205 ? '黄金中频叙事段' : '清亮高透频段';

      return {
        reportKind: 'voice',
        quizId: 'voice-timbre',
        quizTitle: '声音质感与声线人格',
        avatarKey: 'VOICE',
        kicker: `声纹声学观测 · ${modeLabel || '实时 Web Audio 采样'}`,
        name: arch.name,
        quote: arch.quote,
        tags: arch.tags,
        voiceMetrics: m,
        rawTelemetry: raw,
        voiceQuadCfg: {
          xLeft: '温润雾感',
          xRight: '玻璃清亮',
          yTop: '清透高音',
          yBottom: '低沉磁感',
          qTL: '丝绒清泉',
          qTR: '琉璃清亮',
          qBL: '午夜黑胶',
          qBR: '棱镜叙事'
        },
        voiceXY: { x: m.brightness, y: m.pitch },
        dims,
        scores,
        tension: `${arch.tension}（本次观测主基频落在约 ${raw.avgHz}Hz 的「${pitchBand}」，泛音质心约 ${raw.centroidHz}Hz。）`,
        scenes: [
          { title: '语音条里的第一印象', body: arch.roles },
          { title: '人群对话中的站位', body: m.cadence >= 55 ? '你不靠提高音量抢话，而是靠停顿与重心自然把注意力聚拢过来。' : '你习惯先听完别人说话，再在最关键的空隙里轻轻抛出一句点睛之笔。' },
          { title: '深夜连麦 / 独处状态', body: m.warmth >= 55 ? '放松状态下你的气声比例会自然上升，是让人极有安全感的陪伴型声场。' : '哪怕在疲惫时，你的咬字依然保留着清醒感，给人独立可靠的直觉。' }
        ],
        gift: '你的声音本身就是一张无需解释的社交名片，能在三秒内建立独特的信任氛围。',
        friction: '在嘈杂或需要强行迎合的场合里，被迫改变自己原本的语速和音调会让你格外耗电。',
        advice: '下次发重要语音前，先轻轻吐一口气再开口，你会听到自己最有魅力的自然声线。',
        artifactName: '声纹黑胶机',
        artifactEmoji: '🎙️',
        dimBreakdown: dims.map((d, i) => ({
          name: d.name,
          short: d.short,
          score: scores[i],
          text: scores[i] >= 60 ? `偏向「${d.rightLabel}」，在这一声学维度上辨识度很强。` : `偏向「${d.leftLabel}」，赋予你声线独特的耐听质感。`
        }))
      };
    },

    async startRecording(canvasEl, onTick, onFinish, onError) {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        onError && onError('当前浏览器暂不支持麦克风采样，可直接切换到下方「听觉直觉模式」。');
        return null;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AC = window.AudioContext || window.webkitAudioContext;
        const audioCtx = new AC();
        const source = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 2048;
        source.connect(analyser);

        const timeData = new Float32Array(analyser.fftSize);
        const freqData = new Uint8Array(analyser.frequencyBinCount);
        const binHz = audioCtx.sampleRate / analyser.fftSize;

        const pitches = [];
        const centroidHzList = [];
        const energies = [];
        let activeFrames = 0;
        let totalFrames = 0;

        const DURATION_MS = 5000;
        const startTs = performance.now();
        let stopped = false;

        const ctx2d = canvasEl ? canvasEl.getContext('2d') : null;

        function drawFrame() {
          if (stopped) return;
          const elapsed = performance.now() - startTs;
          const pct = Math.min(1, elapsed / DURATION_MS);

          analyser.getFloatTimeDomainData(timeData);
          analyser.getByteFrequencyData(freqData);

          totalFrames++;
          let rms = 0;
          for (let i = 0; i < timeData.length; i++) rms += timeData[i] * timeData[i];
          rms = Math.sqrt(rms / timeData.length);
          energies.push(rms);
          if (rms > 0.016) activeFrames++;

          const f0 = estimatePitchHz(timeData, audioCtx.sampleRate);
          if (f0) pitches.push(f0);

          let num = 0, den = 0;
          const maxBin = Math.min(freqData.length, Math.floor(6000 / binHz));
          for (let i = 1; i < maxBin; i++) {
            num += (i * binHz) * freqData[i];
            den += freqData[i];
          }
          const liveCentroidHz = den > 20 ? Math.round(num / den) : null;
          if (liveCentroidHz) centroidHzList.push(liveCentroidHz);

          // Render dual FFT spectrum bars + glowing live waveform
          if (ctx2d && canvasEl) {
            const W = canvasEl.width;
            const H = canvasEl.height;
            ctx2d.fillStyle = '#0F172A';
            ctx2d.fillRect(0, 0, W, H);

            // Subtle grid line
            ctx2d.strokeStyle = 'rgba(148,163,184,0.14)';
            ctx2d.lineWidth = 1;
            ctx2d.beginPath();
            ctx2d.moveTo(0, H / 2);
            ctx2d.lineTo(W, H / 2);
            ctx2d.stroke();

            // Background FFT bars
            const barCount = 36;
            const barW = (W - 24) / barCount;
            for (let b = 0; b < barCount; b++) {
              const mag = freqData[2 + b * 3] / 255;
              const bh = Math.max(4, mag * H * 0.62);
              ctx2d.fillStyle = `rgba(99, 102, 241, ${(0.18 + mag * 0.35).toFixed(2)})`;
              ctx2d.fillRect(12 + b * barW + 2, H - bh, barW - 4, bh);
            }

            // Foreground glowing waveform
            ctx2d.lineWidth = 2.4;
            const grad = ctx2d.createLinearGradient(0, 0, W, 0);
            grad.addColorStop(0, '#38BDF8');
            grad.addColorStop(0.5, '#818CF8');
            grad.addColorStop(1, '#F472B6');
            ctx2d.strokeStyle = grad;
            ctx2d.beginPath();
            const slice = W / 88;
            for (let i = 0; i < 88; i++) {
              const sample = timeData[Math.floor((i / 88) * timeData.length)];
              const y = H / 2 + sample * H * 1.55;
              if (i === 0) ctx2d.moveTo(0, y);
              else ctx2d.lineTo(i * slice, y);
            }
            ctx2d.stroke();
          }

          const liveSpeechPct = Math.round((activeFrames / Math.max(1, totalFrames)) * 100);
          const liveWarmthPct = Math.max(20, Math.min(95, Math.round(92 - Math.min(68, rms * 420))));
          onTick && onTick(pct, {
            rms,
            liveHz: f0 ? Math.round(f0) : null,
            liveCentroidHz,
            speechPct: liveSpeechPct,
            warmthPct: liveWarmthPct
          });

          if (elapsed >= DURATION_MS) {
            cleanup(true);
            return;
          }
          requestAnimationFrame(drawFrame);
        }

        function cleanup(emitResult) {
          if (stopped) return;
          stopped = true;
          stream.getTracks().forEach(t => t.stop());
          audioCtx.close().catch(() => {});
          if (emitResult) {
            const avgPitch = pitches.length ? pitches.reduce((a, b) => a + b, 0) / pitches.length : 172;
            const avgCentroidHz = centroidHzList.length ? centroidHzList.reduce((a, b) => a + b, 0) / centroidHzList.length : 1950;
            const speechRatio = totalFrames ? activeFrames / totalFrames : 0.56;
            const avgEnergy = energies.length ? energies.reduce((a, b) => a + b, 0) / energies.length : 0.05;

            const pitchScore = Math.max(15, Math.min(96, Math.round(((avgPitch - 95) / 210) * 80 + 15)));
            const brightScore = Math.max(15, Math.min(96, Math.round(((avgCentroidHz - 900) / 2800) * 78 + 18)));
            const cadenceScore = Math.max(15, Math.min(96, Math.round(speechRatio * 75 + 18)));
            const warmthScore = Math.max(15, Math.min(96, Math.round(92 - Math.min(70, avgEnergy * 420))));

            const metrics = {
              pitch: pitchScore,
              brightness: brightScore,
              cadence: cadenceScore,
              warmth: warmthScore,
              rawTelemetry: {
                avgHz: Math.round(avgPitch),
                centroidHz: Math.round(avgCentroidHz),
                speechPct: Math.round(speechRatio * 100),
                warmthPct: warmthScore,
                isLive: true
              }
            };
            onFinish && onFinish(metrics);
          }
        }

        requestAnimationFrame(drawFrame);
        return { stop: () => cleanup(true), cancel: () => cleanup(false) };
      } catch (err) {
        onError && onError('未获得麦克风权限，你也可以直接用下方的「听觉直觉模式」完成声音人格观测。');
        return null;
      }
    }
  };
})();
