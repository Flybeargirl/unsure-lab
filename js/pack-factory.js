/**
 * UNSURE LAB 7.0 · Rich Quiz Pack Factory
 * Converts deeply authored quiz definitions into full UNSURE_QUIZZES objects
 * with calibrated reverse-keyed scoring, 2D quadrants or multi-axis radars,
 * nuanced archetype matching, custom life scenes, and Terrarium artifacts.
 */
(function () {
  window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];

  function pickArchetype(scores, archetypes) {
    if (!archetypes || !archetypes.length) {
      return {
        name: '微光探索者',
        quote: '你身上的复杂层次，本来就不该被单一标签简化。',
        tags: ['独立思考', '层次丰富', '自洽型'],
        avatarKey: 'INTP'
      };
    }
    // Each archetype can specify a `match(scores)` predicate or a `target` vector [d0, d1, d2, ...]
    for (let i = 0; i < archetypes.length; i++) {
      if (typeof archetypes[i].match === 'function' && archetypes[i].match(scores)) {
        return archetypes[i];
      }
    }
    let best = archetypes[0];
    let bestDist = Infinity;
    archetypes.forEach(a => {
      if (!Array.isArray(a.target)) return;
      let dist = 0;
      for (let i = 0; i < a.target.length; i++) {
        const diff = (scores[i] ?? 50) - a.target[i];
        dist += diff * diff;
      }
      if (dist < bestDist) {
        bestDist = dist;
        best = a;
      }
    });
    return best;
  }

  window.registerQuizPack = function (defs) {
    if (!Array.isArray(defs)) return;
    const existingIds = new Set(window.UNSURE_QUIZZES.map(q => q.id));

    defs.forEach(def => {
      if (!def || !def.id || existingIds.has(def.id)) return;
      existingIds.add(def.id);

      const dims = (def.dims || []).map(d => ({
        name: d.name,
        short: d.short || d.name.slice(0, 4),
        leftLabel: d.left || '偏低',
        rightLabel: d.right || '偏高',
        bands: d.bands || [
          `你在「${d.name}」上极度克制，几乎不被这类冲动左右`,
          `你在「${d.name}」上偏向低位，更看重自身节奏与边界`,
          `你在「${d.name}」上处于弹性中间带，会随具体场景灵活切换`,
          `你在「${d.name}」上有鲜明倾向，是旁人一眼能感知到的特征`,
          `你在「${d.name}」上能量极强，构成了你最具辨识度的核心底色`
        ]
      }));

      const questions = (def.questions || []).map(q => ({
        dim: q[0],
        text: q[1],
        reverse: !!q[2]
      }));

      const quizObj = {
        id: def.id,
        title: def.title,
        shortTitle: def.shortTitle || def.title,
        category: def.category || 'depth',
        categoryLabel: def.categoryLabel || '深度观测',
        engine: def.engine || 'likert',
        theme: def.theme || 'blue',
        avatarKey: def.avatarKey || 'INTP',
        featured: !!def.featured,
        badge: def.badge || `${questions.length}题 · ${def.categoryLabel || '深测'}`,
        duration: def.duration || `约 ${Math.max(2, Math.round(questions.length * 0.2))} 分钟`,
        artifactName: def.artifactName || '微光标本',
        artifactEmoji: def.artifactEmoji || '✨',
        guideIntro: def.guideIntro,
        guideTip: def.guideTip || '按你真实生活中最常发生的第一反应作答，不必选“听起来更正确”的选项。',
        chartType: def.quadrantCfg ? 'quadrant_spectrum' : 'radar_spectrum',
        quadrantCfg: def.quadrantCfg || null,
        dims,
        questions,
        buildReport(scores) {
          const arch = pickArchetype(scores, def.archetypes);
          let hiIdx = 0, loIdx = 0;
          scores.forEach((s, i) => {
            if (s > scores[hiIdx]) hiIdx = i;
            if (s < scores[loIdx]) loIdx = i;
          });
          const hiDim = dims[hiIdx] || { name: '核心维' };
          const loDim = dims[loIdx] || { name: '平衡维' };

          const out = {
            avatarKey: arch.avatarKey || def.avatarKey || 'INTP',
            kicker: `${def.categoryLabel || '深度观测'} · ${def.shortTitle || def.title}`,
            name: arch.name,
            quote: arch.quote,
            tags: arch.tags || [hiDim.short, '真实画像', '高辨识度'],
            tension: arch.tension || `你的「${hiDim.name}」（${scores[hiIdx]}%）最为突出，与「${loDim.name}」（${scores[loIdx]}%）形成了极具辨识度的个人张力。外人常只看到你表面的反应，却未必看懂你背后的底层逻辑。`,
            scenes: arch.scenes || [
              { title: '最容易被说中的瞬间', body: arch.hitScene || `当你面对压力或陌生人试探时，高「${hiDim.name}」会立刻接管你的第一反应，让你做出旁人意料之外却极其符合你本性的选择。` },
              { title: '关系与协作中的盲区', body: arch.blindScene || `在「${loDim.name}」（${scores[loIdx]}%）偏低的场景里，你容易低估对方的情绪期待或潜台词，偶尔造成“我明明很真诚，对方却觉得有距离”的错位。` },
              { title: '你的隐藏优势位', body: arch.edgeScene || `只要把你的「${hiDim.name}」放在对的舞台，你不需要刻意迎合主流模板，也能建立极高辨识度的个人不可替代性。` }
            ],
            tips: arch.tips || [
              `允许自己在「${hiDim.name}」上继续锋利，不必为了合群而磨平最真实的判断力。`,
              `遇到关键分歧时，先给自己留 30 秒缓冲，补看一眼「${loDim.name}」视角下的另一种可能。`,
              `把这份画像当作自我觉察的镜子而非死标签——知道自己的默认程序，你就拥有了随时改写它的自由。`
            ]
          };

          if (def.quadrantCfg) {
            out.quadrantXY = { x: scores[0] ?? 50, y: scores[1] ?? 50 };
          }
          // v8.2 · 量表类 footer 提示（如非医疗诊断声明）
          if (def.footerNote) out.footerNote = def.footerNote;
          return out;
        }
      };

      window.UNSURE_QUIZZES.push(quizObj);
    });
  };
})();
