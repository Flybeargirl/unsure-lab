/**
 * UNSURE LAB 6.0 · Cross-Test Correlation Graph Engine (A ↔ B ↔ C 深度关联与综合人格画像)
 * Connects isolated quizzes into an evolving psychological constellation so users discover
 * how Trait A + Pattern B combine to produce real-life Reaction C.
 */
(function () {
  const DOMAIN_META = {
    core:   { label: '人格底盘', color: '#6366F1', bg: '#EEF2FF' },
    love:   { label: '亲密关系', color: '#F43F5E', bg: '#FFF1F2' },
    work:   { label: '现实职场', color: '#0284C7', bg: '#F0F9FF' },
    inner:  { label: '潜意识层', color: '#10B981', bg: '#ECFDF5' },
    social: { label: '社交面具', color: '#F59E0B', bg: '#FFFBEB' }
  };

  function getDomain(quizId) {
    if (['mbti-deep', 'mbti-quick', 'mbti-blind', 'bigfive', 'enneagram', 'animal-archetype', 'ancient-alter'].includes(quizId)) return 'core';
    if (['attachment', 'twelve-love', 'love-spectrum', 'possessive', 'family-script'].includes(quizId)) return 'love';
    if (['work-battery', 'riasec', 'disc', 'money-script', 'values-spectrum'].includes(quizId)) return 'work';
    if (['hsp-sensory', 'inner-child', 'people-pleaser', 'psqi-sleep', 'meq-chrono', 'mental-age'].includes(quizId)) return 'inner';
    return 'social';
  }

  /**
   * Explicit A ↔ B ↔ C psychological correlation rules
   * Each edge defines why Quiz A connects to Quiz B and what C chemistry unlocks when both are completed.
   */
  const EDGES = [
    {
      a: 'mbti-deep', b: 'enneagram',
      linkTag: '核心驱动力校验',
      hook: 'MBTI 看认知回路，九型看深层恐惧与渴望——合看才懂「为什么同类型却完全不同」',
      cTitle: '认知回路 × 核心驱动力',
      cExplain: (ra, rb) => `外在以「${ra.resultName}」的认知习惯处理信息，底层却由「${rb.resultName}」驱动你的情绪开关——这解释了为什么你在熟悉领域极度自信，却会在特定触发点突然敏感或较真。`
    },
    {
      a: 'mbti-deep', b: 'attachment',
      linkTag: '亲密关系折射',
      hook: '看看你的性格底盘在进入亲密关系后，会怎样改写安全感与距离边界',
      cTitle: '人格底色 × 亲密依恋回路',
      cExplain: (ra, rb) => `「${ra.resultName}」叠加「${rb.resultName}」，让你在关系里自带独特的拉扯张力：嘴上讲着自己的独立逻辑，潜意识却在用专属方式确认对方有没有真正站稳在你身边。`
    },
    {
      a: 'mbti-deep', b: 'work-battery',
      linkTag: '职场耗电溯源',
      hook: '对照你的天然认知偏好，定位工位上到底哪类事务在悄悄抽干电量',
      cTitle: '天赋偏好 × 工位能耗模型',
      cExplain: (ra, rb) => `当「${ra.resultName}」处境撞上「${rb.resultName}」，说明你的疲惫往往不是因为懒，而是日常工作长期强迫你调用了弱势功能，导致隐性续航掉电。`
    },
    {
      a: 'enneagram', b: 'inner-child',
      linkTag: '童年脚本溯源',
      hook: '九型人格的防御机制往往藏着内在小孩最早学会的自我保护方式',
      cTitle: '防御主型 × 内在小孩保护机制',
      cExplain: (ra, rb) => `「${ra.resultName}」的习惯性应对方式，和「${rb.resultName}」形成高度闭环——你现在最擅长的成熟能力，很可能正是当年为了保护自己练出来的铠甲。`
    },
    {
      a: 'attachment', b: 'people-pleaser',
      linkTag: '边界感联调',
      hook: '验证你在亲密或职场里是不是容易用「过度懂事」换取安全感',
      cTitle: '依恋模式 × 讨好边界线',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」共振时，你会特别敏锐地捕捉空气里的微妙变化；把一部分照顾别人的雷达收回来照料自己，关系反而会更松弛长久。`
    },
    {
      a: 'attachment', b: 'twelve-love',
      linkTag: '恋爱光谱印证',
      hook: '把依恋安全感映射到 12 维恋爱体验，看清你真正心动的相处节奏',
      cTitle: '安全感底座 × 恋爱心动频率',
      cExplain: (ra, rb) => `「${ra.resultName}」决定了你在关系里的防线高度，而「${rb.resultName}」暴露了你最吃哪一套浪漫——能同时接住你这两个侧面的人，才是真正能让你放松下来的灵魂搭档。`
    },
    {
      a: 'hsp-sensory', b: 'work-battery',
      linkTag: '感官过载对照',
      hook: '高敏神经系统遇上高噪职场，查明你的精力到底漏在了哪里',
      cTitle: '高敏接收器 × 职场电量消耗',
      cExplain: (ra, rb) => `「${ra.resultName}」叠加「${rb.resultName}」，意味着你接收环境信息的分辨率远高于常人——不是你抗压差，而是你的大脑每秒都在处理双倍的细微信号，定期静音独处是刚需。`
    },
    {
      a: 'work-battery', b: 'money-script',
      linkTag: '班味与金钱观联动',
      hook: '看清你对工作的忍耐度背后，藏着怎样的安全感与金钱脚本',
      cTitle: '工位耐受度 × 底层金钱脚本',
      cExplain: (ra, rb) => `「${ra.resultName}」和「${rb.resultName}」共同决定了你的职场去留阈值：与其盲目内耗，不如把你的金钱安全感具象成清晰数字，拿回对生活节奏的主导权。`
    },
    {
      a: 'persona-gap', b: 'dark-moral',
      linkTag: '社交面具与暗面',
      hook: '撕开社交礼貌外壳，看看你理性博弈与反差感最真实的底色',
      cTitle: '表里反差 × 策略暗面清醒度',
      cExplain: (ra, rb) => `「${ra.resultName}」配「${rb.resultName}」，让你自带一种「看破不说破」的通透反差——外人觉得你温和好说话，只有你自己知道心里那把尺有多清醒。`
    },
    {
      a: 'family-script', b: 'attachment',
      linkTag: '原生家庭投影',
      hook: '追溯原生家庭的互动剧本如何悄悄塑造了你今天的亲密关系模式',
      cTitle: '家庭剧本 × 成年亲密投影',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」形成了一条清晰的因果线索：看见旧剧本的这一刻，你就已经拥有了重新改写下一章关系的主动权。`
    },
    {
      a: 'mbti-quick', b: 'enneagram',
      linkTag: '核心驱动力校验',
      hook: '极速 MBTI 搭配九型人格，两分钟拼出立体人格主轴',
      cTitle: '快速底盘 × 九型内核',
      cExplain: (ra, rb) => `「${ra.resultName}」加上「${rb.resultName}」，勾勒出你既有鲜明认知风格、又有独立情绪原则的双层结构。`
    },
    {
      a: 'values-spectrum', b: 'riasec',
      linkTag: '长期事业航向',
      hook: '价值观决定「为什么要做」，霍兰德职业兴趣决定「做哪件事最上头」',
      cTitle: '人生价值锚 × 职业天赋坐标',
      cExplain: (ra, rb) => `当「${ra.resultName}」对上「${rb.resultName}」，你最理想的赛道已经浮出水面——既能兑现真实产出，又不会违背你骨子里的价值排序。`
    }
  ];

  function dedupeHistory(history) {
    const map = new Map();
    (history || []).forEach(h => {
      if (h && h.quizId && !map.has(h.quizId)) map.set(h.quizId, h);
    });
    return map;
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  window.CorrelationEngine = {
    DOMAIN_META,
    getDomain,

    /**
     * For a given quiz, return up to 3 strongly correlated next quizzes with explicit A → B hooks.
     */
    getRelatedQuizzes(currentQuizId, completedSet, allQuizzes) {
      const done = completedSet || new Set();
      const quizMap = new Map((allQuizzes || []).map(q => [q.id, q]));
      const out = [];
      const seen = new Set([currentQuizId]);

      EDGES.forEach(e => {
        const peerId = e.a === currentQuizId ? e.b : (e.b === currentQuizId ? e.a : null);
        if (peerId && !seen.has(peerId) && quizMap.has(peerId)) {
          seen.add(peerId);
          out.push({
            quiz: quizMap.get(peerId),
            linkTag: e.linkTag,
            hook: e.hook,
            done: done.has(peerId)
          });
        }
      });

      // Sort undone correlated quizzes first so user keeps expanding their graph
      out.sort((x, y) => Number(x.done) - Number(y.done));

      // Fill up to 3 with complementary domain quizzes if fewer than 3 explicit edges
      const curDom = getDomain(currentQuizId);
      if (out.length < 3) {
        (allQuizzes || []).forEach(q => {
          if (out.length >= 3 || seen.has(q.id)) return;
          if (getDomain(q.id) !== curDom && !done.has(q.id)) {
            seen.add(q.id);
            const dm = DOMAIN_META[getDomain(q.id)];
            out.push({
              quiz: q,
              linkTag: `跨维拼图 · ${dm.label}`,
              hook: `补齐「${dm.label}」坐标，触发跨题库综合人格合批`,
              done: false
            });
          }
        });
      }
      return out.slice(0, 3);
    },

    /**
     * Build A × B → C chemistry insights directly relevant to a specific report.
     */
    buildReportCorrelations(currentReport, history, allQuizzes) {
      const histMap = dedupeHistory(history);
      const qId = currentReport && currentReport.quizId;
      const unlocked = [];
      const previews = [];

      EDGES.forEach(e => {
        if (e.a !== qId && e.b !== qId) return;
        const peerId = e.a === qId ? e.b : e.a;
        const peerRec = histMap.get(peerId);
        const curRec = { quizId: qId, quizTitle: currentReport.quizTitle, resultName: currentReport.name };
        if (peerRec) {
          unlocked.push({
            aName: curRec.resultName,
            aTitle: curRec.quizTitle,
            bName: peerRec.resultName,
            bTitle: peerRec.quizTitle,
            linkTag: e.linkTag,
            cTitle: e.cTitle,
            cBody: e.a === qId ? e.cExplain(curRec, peerRec) : e.cExplain(peerRec, curRec)
          });
        } else {
          const peerQuiz = (allQuizzes || []).find(x => x.id === peerId);
          if (peerQuiz) {
            previews.push({
              peerId,
              peerTitle: peerQuiz.shortTitle || peerQuiz.title,
              linkTag: e.linkTag,
              cTitle: e.cTitle,
              hook: e.hook
            });
          }
        }
      });

      // If no explicit edge matched yet, synthesize a dynamic cross-domain link with latest other test in history
      if (!unlocked.length) {
        const other = Array.from(histMap.values()).find(h => h.quizId !== qId);
        if (other) {
          const domA = DOMAIN_META[getDomain(qId)].label;
          const domB = DOMAIN_META[getDomain(other.quizId)].label;
          unlocked.push({
            aName: currentReport.name,
            aTitle: currentReport.quizTitle,
            bName: other.resultName,
            bTitle: other.quizTitle,
            linkTag: `${domA} × ${domB}`,
            cTitle: '跨领域双轴共振',
            cBody: `你的「${currentReport.name}」（${domA}）与「${other.resultName}」（${domB}）正在互相牵引——这让你既保有清晰的自我坚持，又在不同场景里展现出出人意料的层次感。`
          });
        }
      }

      return { unlocked: unlocked.slice(0, 2), previews: previews.slice(0, 2) };
    },

    /**
     * Build the full user constellation graph (Nodes + Unlocked/Locked Edges + A×B→C Insights) for Terrarium
     */
    buildCorrelationGraph(history, allQuizzes) {
      const histMap = dedupeHistory(history);
      const quizMap = new Map((allQuizzes || []).map(q => [q.id, q]));
      const nodes = [];
      const nodeIds = new Set();

      // Up to 5 unlocked nodes
      Array.from(histMap.values()).slice(0, 5).forEach(h => {
        const dom = getDomain(h.quizId);
        nodes.push({
          id: h.quizId,
          label: (h.quizTitle || '').slice(0, 7),
          sub: (h.resultName || '').slice(0, 8),
          domain: dom,
          color: DOMAIN_META[dom].color,
          unlocked: true
        });
        nodeIds.add(h.quizId);
      });

      // Ensure at least 4 nodes by adding recommended next-step locked nodes (shows A -> B -> C path even at 0-2 tests!)
      const seedIds = ['mbti-deep', 'enneagram', 'attachment', 'work-battery', 'hsp-sensory'];
      for (const sid of seedIds) {
        if (nodes.length >= 6) break;
        if (!nodeIds.has(sid) && quizMap.has(sid)) {
          const q = quizMap.get(sid);
          const dom = getDomain(sid);
          nodes.push({
            id: sid,
            label: (q.shortTitle || q.title).slice(0, 7),
            sub: '待点亮',
            domain: dom,
            color: DOMAIN_META[dom].color,
            unlocked: false
          });
          nodeIds.add(sid);
        }
      }

      const links = [];
      const insights = [];
      EDGES.forEach(e => {
        if (nodeIds.has(e.a) && nodeIds.has(e.b)) {
          const ra = histMap.get(e.a);
          const rb = histMap.get(e.b);
          const bothDone = !!(ra && rb);
          links.push({ from: e.a, to: e.b, tag: e.linkTag, active: bothDone });
          if (bothDone) {
            insights.push({
              aName: ra.resultName,
              bName: rb.resultName,
              cTitle: e.cTitle,
              cBody: e.cExplain(ra, rb)
            });
          }
        }
      });

      // Fallback pairwise link if user completed 2+ tests without an explicit predefined edge
      if (!insights.length && histMap.size >= 2) {
        const arr = Array.from(histMap.values());
        links.push({ from: arr[0].quizId, to: arr[1].quizId, tag: '跨维共振', active: true });
        insights.push({
          aName: arr[0].resultName,
          bName: arr[1].resultName,
          cTitle: '双维人格化学反应',
          cBody: `「${arr[0].resultName}」与「${arr[1].resultName}」共同构成了你当前的立体画像：前者代表你的外显行为节奏，后者揭示你内在的情绪与价值支点。再点亮 1 个关联节点，即可解锁三角联动推导。`
        });
      }

      return { nodes, links, insights: insights.slice(0, 3), unlockedCount: histMap.size };
    },

    /**
     * Render a crisp, collision-free SVG Constellation Map showing A ↔ B ↔ C links
     */
    renderCorrelationGraphSVG(graph) {
      const nodes = graph.nodes || [];
      const W = 520, H = 250;
      const cx = W / 2, cy = H / 2;
      const rx = 185, ry = 84;

      const positioned = nodes.map((n, i) => {
        const angle = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, nodes.length);
        return {
          ...n,
          x: Math.round(cx + rx * Math.cos(angle)),
          y: Math.round(cy + ry * Math.sin(angle))
        };
      });
      const posMap = new Map(positioned.map(n => [n.id, n]));

      let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:540px;display:block;margin:0 auto" role="img" aria-label="跨题库人格关联星图">`;
      svg += `<defs>
        <radialGradient id="cgGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#6366F1" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#6366F1" stop-opacity="0"/>
        </radialGradient>
      </defs>`;
      svg += `<ellipse cx="${cx}" cy="${cy}" rx="${rx + 18}" ry="${ry + 18}" fill="url(#cgGlow)" />`;

      // Links
      (graph.links || []).forEach(l => {
        const a = posMap.get(l.from);
        const b = posMap.get(l.to);
        if (!a || !b) return;
        if (l.active) {
          svg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#6366F1" stroke-width="2.6" stroke-opacity="0.72" />`;
        } else {
          svg += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="5 5" stroke-opacity="0.55" />`;
        }
      });

      // Center core hub
      svg += `<circle cx="${cx}" cy="${cy}" r="28" fill="#FFFFFF" stroke="#6366F1" stroke-width="2" />`;
      svg += `<text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="11" font-weight="800" fill="#18212F">自我画像</text>`;
      svg += `<text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#6366F1">${graph.unlockedCount} 节点</text>`;

      // Nodes
      positioned.forEach(n => {
        const fill = n.unlocked ? '#FFFFFF' : '#F8FAFC';
        const stroke = n.unlocked ? n.color : '#CBD5E1';
        const dash = n.unlocked ? '' : 'stroke-dasharray="4 3"';
        svg += `<g class="cg-node" data-open-quiz="${esc(n.id)}" style="cursor:pointer">`;
        svg += `<rect x="${n.x - 54}" y="${n.y - 22}" width="108" height="44" rx="14" fill="${fill}" stroke="${stroke}" stroke-width="${n.unlocked ? 2.2 : 1.5}" ${dash} />`;
        svg += `<circle cx="${n.x - 40}" cy="${n.y}" r="4.5" fill="${n.unlocked ? n.color : '#CBD5E1'}" />`;
        svg += `<text x="${n.x + 4}" y="${n.y - 3}" text-anchor="middle" font-size="11" font-weight="800" fill="${n.unlocked ? '#18212F' : '#64748B'}">${esc(n.label)}</text>`;
        svg += `<text x="${n.x + 4}" y="${n.y + 12}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${n.unlocked ? n.color : '#94A3B8'}">${esc(n.sub)}</text>`;
        svg += `</g>`;
      });

      svg += `</svg>`;
      return svg;
    }
  };
})();
