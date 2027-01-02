/**
 * UNSURE LAB 5.1 · Universal Scoring, Dynamic Synthesis & Cross-Test Insight Engine
 * - Supports Likert (with reverse-keyed calibration), Swipe, Visual, and Clinical Scale engines
 * - Detects 48–52% midline dimensions for nuanced ambivert / dual-pole interpretation
 */
(function () {
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function pickBand(dim, score) {
    if (score >= 48 && score <= 52) {
      return '处于 48%–52% 维度中线区间，具备灵活的双栖平衡特质，会随情境与对象自然切换。';
    }
    const bands = dim.bands || [
      '处于较低水平，更倾向保留余地与独立节奏',
      '偏向温和保守一侧，在熟悉环境才慢慢展开',
      '处于弹性均衡带，会随对象与场景自然切换',
      '具有清晰的偏向特征，是你的重要行为底色',
      '这一维度能量极强，构成了你最具辨识度的个人标签'
    ];
    const idx = score < 22 ? 0 : score < 42 ? 1 : score < 60 ? 2 : score < 80 ? 3 : 4;
    return bands[idx] || bands[2];
  }

  window.ScoringEngine = {
    /**
     * Compute normalized 0-100 dimension scores from answers across Likert, Swipe, Visual, and Scale engines
     */
    computeScores(quiz, answers) {
      const dims = quiz.dims || [];
      const sums = dims.map(() => 0);
      const maxs = dims.map(() => 0);

      (quiz.questions || []).forEach((q, idx) => {
        const ans = answers[idx];
        if (ans == null) return;

        if (quiz.engine === 'likert') {
          const di = q.dim;
          const raw = q.reverse ? (6 - Number(ans)) : Number(ans); // 1..5
          sums[di] += (raw - 1); // 0..4
          maxs[di] += 4;
        } else if (quiz.engine === 'swipe') {
          // ans is 'L' or 'R'
          const choice = ans === 'L' ? q.left : q.right;
          if (choice && choice.weights) {
            Object.entries(choice.weights).forEach(([di, w]) => {
              const i = Number(di);
              sums[i] += Number(w);
              maxs[i] += 2;
            });
          } else if (q.dim != null) {
            sums[q.dim] += (ans === 'R' ? 4 : 0);
            maxs[q.dim] += 4;
          }
        } else if (quiz.engine === 'visual' || quiz.engine === 'scale') {
          const opt = (q.options || [])[Number(ans)];
          if (opt && opt.weights) {
            Object.entries(opt.weights).forEach(([di, w]) => {
              const i = Number(di);
              sums[i] += Number(w);
              maxs[i] += 3;
            });
          } else if (opt && opt.score != null && q.dim != null) {
            sums[q.dim] += Number(opt.score);
            maxs[q.dim] += (q.maxScore || 3);
          }
        }
      });

      return dims.map((_, i) => {
        if (!maxs[i]) return 50;
        return clamp(Math.round((sums[i] / maxs[i]) * 100), 5, 98);
      });
    },

    buildReport(quiz, scores) {
      const dims = quiz.dims || [];
      const custom = typeof quiz.buildReport === 'function' ? quiz.buildReport(scores, dims) : {};

      // Auto-calculate highest & lowest dimensions for dynamic tension
      let hiIdx = 0, loIdx = 0;
      scores.forEach((s, i) => {
        if (s > scores[hiIdx]) hiIdx = i;
        if (s < scores[loIdx]) loIdx = i;
      });
      const hiDim = dims[hiIdx] || { name: '主维' };
      const loDim = dims[loIdx] || { name: '低维' };

      const autoTension = `你的「${hiDim.name}」（${scores[hiIdx]}%）与「${loDim.name}」（${scores[loIdx]}%）拉开明显张力——这让你在面对同一件事时，常出现外在表现与内心真实节奏的反差，而这恰恰是你最有层次感的魅力来源。`;

      const dimBreakdown = dims.map((d, i) => {
        const sc = scores[i];
        const isMidline = sc >= 48 && sc <= 52;
        return {
          name: d.name,
          short: d.short || d.name,
          score: sc,
          midline: isMidline,
          text: pickBand(d, sc)
        };
      });

      const midlineDims = dimBreakdown.filter(d => d.midline).map(d => d.name);

      return {
        quizId: quiz.id,
        quizTitle: quiz.title,
        avatarKey: custom.avatarKey || quiz.avatarKey || 'INTP',
        kicker: custom.kicker || quiz.categoryLabel || 'UNSURE LAB 观测档案',
        name: custom.name || '微光探索者',
        quote: custom.quote || '你不是被标签定义的样本，而是正在流动的星光。',
        tags: custom.tags || [hiDim.short || hiDim.name, '独立清醒', '自洽型'],
        stack: custom.stack || null,
        keywords: custom.keywords || null,
        quadrantXY: custom.quadrantXY || null,
        tension: custom.tension || autoTension,
        scenes: custom.scenes || [
          { title: '深夜独处时', body: `高「${hiDim.name}」会让你在安静下来后迅速进入自己的精神频道，反复咀嚼白天的细节。` },
          { title: '亲密关系里', body: `你渴望被真正理解，而不是被廉价敷衍；当边界被尊重时，你会给出极高浓度的真诚。` },
          { title: '高压节点上', body: `别急着逼自己立刻变成全能选手，先守住你在「${hiDim.name}」上的天然优势。` }
        ],
        gift: custom.gift || `在「${hiDim.name}」上拥有天然敏锐度，能轻易看见别人忽略的结构与情绪细节。`,
        friction: custom.friction || `当环境强迫你长期违背自身节奏去迎合「${loDim.name}」时，容易出现隐蔽的电量耗尽。`,
        advice: custom.advice || `今天给自己留出 20 分钟不被打扰的微光时间，只做一件顺应你「${hiDim.name}」天性的小事。`,
        artifactName: custom.artifactName || quiz.artifactName || '微光标本瓶',
        artifactEmoji: custom.artifactEmoji || quiz.artifactEmoji || '✨',
        scores,
        dimBreakdown,
        midlineDims
      };
    },

    computeCompatibility(scoresA, scoresB) {
      if (!scoresA || !scoresB || !scoresA.length) return { pct: 78, label: '同频共振', note: '你们在核心底色上有自然默契，又保留了互补的新鲜感。' };
      const len = Math.min(scoresA.length, scoresB.length);
      let diffSum = 0;
      for (let i = 0; i < len; i++) diffSum += Math.abs(scoresA[i] - scoresB[i]);
      const avgDiff = diffSum / len;
      const pct = clamp(Math.round(98 - avgDiff * 0.78), 42, 98);
      const label = pct >= 85 ? '镜像灵魂共振' : pct >= 70 ? '黄金互补搭档' : pct >= 56 ? '反差引力场' : '奇妙平行宇宙';
      const note = pct >= 85
        ? '你们对世界的底层编码高度接近，很多话不用说满对方就已经懂了。'
        : pct >= 70
          ? '既有足够相似的价值观底盘，又在行动节奏上刚好能彼此补位。'
          : '你们看世界的角度截然不同，只要不试图改造对方，反而最能拓宽彼此的视野。';
      return { pct, label, note };
    },

    /**
     * Cross-Test Synthesis for LUMI's Terrarium (心理锚定合批)
     */
    synthesizeCrossTests(history) {
      if (!history || history.length < 2) {
        return {
          unlocked: false,
          headline: '微光拼图正在蓄能中',
          body: '再完成任意 1 项不同领域的观测，LUMI 就会为你把孤立的测验结果连成「跨维度自我星图」与专属合批洞察。'
        };
      }
      const unique = [];
      const seen = new Set();
      history.forEach(h => {
        if (!seen.has(h.quizId)) { seen.add(h.quizId); unique.push(h); }
      });
      const first = unique[0];
      const second = unique[1];
      const third = unique[2];
      const comboNames = unique.slice(0, 3).map(u => `「${u.resultName}」`).join(' × ');
      const body = third
        ? `你身上同时流动着 ${comboNames} 三重光谱：外在以「${first.resultName}」为观察世界的镜头，内在由「${second.resultName}」决定情感温度，而「${third.resultName}」则构成了你独特的能量底色。这种复合结构让你很难被单一标签框死——越了解自己，你越会发现那些看似矛盾的侧面其实正在互相保护。`
        : second
          ? `当「${first.resultName}」遇上「${second.resultName}」，说明你既有一套清醒的自我判断体系，又在关系或感官维度保留了细腻的流动感。继续点亮第 3 枚星图节点，LUMI 会解锁更深层的三角联动解读。`
          : `你的第一枚星图节点「${first.resultName}」已经点亮。每多完成一次观测，LUMI 就能为你解锁更深一层的跨维度解读。`;
      return {
        unlocked: true,
        headline: `已连结 ${unique.length} 枚自我光谱节点`,
        comboNames,
        body
      };
    }
  };
})();
