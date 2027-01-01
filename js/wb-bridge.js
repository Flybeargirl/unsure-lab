/**
 * UNSURE LAB 4.1 · WorkBuddy Pure-Data Bridge Adapter
 * Seamlessly adapts WorkBuddy's audited pure-data quizzes (window.WB_RAW_QUIZZES)
 * into UNSURE LAB 4.0 LUMI Engine format with full dynamic reports, 2D quadrants & 2027 keywords.
 */
(function () {
  const SHORT_TITLE_MAP = {
    'enneagram':       '九型人格动机图谱',
    'work-battery':    '工位电量与职场象限',
    'love-spectrum':   '亲密关系五维光谱',
    'values-spectrum': '现代价值观光谱',
    'money-script':    '金钱剧本与安全感',
    'family-script':   '原生家庭自我松绑',
    'hsp-sensory':     '高敏感感官与情绪',
    'people-pleaser':  '清醒边界与讨好倾向',
    'inner-child':     '内在小孩疗愈坐标',
    'persona-gap':     '社交面具与人设反差',
    'newyear-2027':    '2027 新年三大关键词',
    'ancient-alter':   '古人灵魂镜像剧本'
  };

  const META_MAP = {
    'enneagram':      { cat: 'depth',  catLabel: '深度人格', theme: 'violet', avatar: 'ENNEA',  emoji: '💎', artifact: '九面棱晶',     featured: false, badge: '27题 · 9维深测' },
    'work-battery':   { cat: 'depth',  catLabel: '职场成长', theme: 'amber',  avatar: 'DISC',   emoji: '🔋', artifact: '工位蓄能瓶',   featured: true,  badge: '15题 · 职场象限', quad: { xLeft: '低推进', xRight: '高推进力', yTop: '满电充沛', yBottom: '电量告急', qTL: '充电待机', qTR: '满电冲刺', qBL: '低电耗竭', qBR: '高燃预警' } },
    'love-spectrum':  { cat: 'love',   catLabel: '情感关系', theme: 'coral',  avatar: 'LOVE',   emoji: '💗', artifact: '五维心频仪',   featured: false, badge: '15题 · 亲密表达' },
    'values-spectrum':{ cat: 'anchor', catLabel: '观念思维', theme: 'blue',   avatar: 'OCEAN',  emoji: '🧭', artifact: '主义星盘',     featured: false, badge: '15题 · 观念光谱' },
    'money-script':   { cat: 'depth',  catLabel: '观念思维', theme: 'amber',  avatar: 'SIM',    emoji: '🪙', artifact: '安全感金币',   featured: true,  badge: '15题 · 金钱心理' },
    'family-script':  { cat: 'scale',  catLabel: '家庭自我', theme: 'quiet',  avatar: 'QUIET',  emoji: '🏠', artifact: '暖光屋檐灯',   featured: false, badge: '15题 · 自我松绑' },
    'hsp-sensory':    { cat: 'depth',  catLabel: '深度人格', theme: 'violet', avatar: 'INFP',   emoji: '🦋', artifact: '感官微光翼',   featured: true,  badge: '16题 · HSP高敏' },
    'people-pleaser': { cat: 'love',   catLabel: '社交边界', theme: 'coral',  avatar: 'INFJ',   emoji: '🛡️', artifact: '清醒边界盾',   featured: false, badge: '15题 · 讨好探测' },
    'inner-child':    { cat: 'anchor', catLabel: '人格锚定', theme: 'mint',   avatar: 'ENFP',   emoji: '🎈', artifact: '微光气球',     featured: false, badge: '12题 · 内心小孩' },
    'persona-gap':    { cat: 'anchor', catLabel: '社交破冰', theme: 'violet', avatar: 'ENTP',   emoji: '🎭', artifact: '双面万花筒',   featured: false, badge: '12题 · 人设反差' },
    'newyear-2027':   { cat: 'anchor', catLabel: '春节精选', theme: 'coral',  avatar: 'ENFJ',   emoji: '🏮', artifact: '2027祈愿灯',   featured: true,  badge: '春节限定 · 关键词' },
    'ancient-alter':  { cat: 'anchor', catLabel: '社交破冰', theme: 'mint',   avatar: 'CITY',   emoji: '📜', artifact: '古人折扇',     featured: false, badge: '15题 · 动漫剧本' }
  };

  function getBand5(score) {
    if (score >= 80) return { id: 'veryHigh', label: '极高倾向' };
    if (score >= 62) return { id: 'high',     label: '偏高倾向' };
    if (score >= 42) return { id: 'mid',      label: '均衡弹性' };
    if (score >= 24) return { id: 'low',      label: '偏低倾向' };
    return { id: 'veryLow', label: '极低倾向' };
  }

  window.mergeWorkBuddyPack = function (rawList) {
    if (!Array.isArray(rawList)) return;
    window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];

    rawList.forEach((raw) => {
      const m = META_MAP[raw.id] || { cat: 'anchor', catLabel: raw.channel || '探索观测', theme: 'blue', avatar: 'OCEAN', emoji: '✨', artifact: '微光标本', featured: false, badge: `${raw.questions.length}题` };
      const dimKeyToIdx = {};
      const dims = (raw.dims || []).map((d, i) => {
        dimKeyToIdx[d.key] = i;
        const b = d.bands || {};
        return {
          key: d.key,
          name: d.name,
          short: d.short || d.name,
          leftLabel: d.leftLabel || '低倾向',
          rightLabel: d.rightLabel || '高倾向',
          bandsObj: b,
          bands: [b.veryLow || '', b.low || '', b.mid || '', b.high || '', b.veryHigh || '']
        };
      });

      const questions = (raw.questions || []).map(q => ({
        dim: dimKeyToIdx[q.dim] != null ? dimKeyToIdx[q.dim] : 0,
        text: q.text,
        reverse: !!q.reverse
      }));

      const adapted = {
        id: raw.id,
        title: raw.title,
        shortTitle: SHORT_TITLE_MAP[raw.id] || raw.title.replace(/（.*?）/g, '').trim(),
        category: m.cat,
        categoryLabel: m.catLabel,
        engine: 'likert',
        theme: m.theme,
        avatarKey: m.avatar,
        featured: !!m.featured,
        badge: m.badge,
        duration: `约 ${Math.max(1.5, Math.round((questions.length * 9) / 30) * 0.5)} 分钟`,
        artifactName: m.artifact,
        artifactEmoji: m.emoji,
        guideIntro: raw.guideIntro || raw.summary || '通过多维正反校验量表，照见你在这条光谱上的真实坐标。',
        guideTip: raw.guideTip || '滑动或点选 5 点微光轨道，按你最真实的第一直觉作答。',
        chartType: m.quad ? 'quadrant_spectrum' : 'radar_spectrum',
        quadrantCfg: m.quad || null,
        dims,
        questions,
        buildReport(scores) {
          const dimScores = dims.map((d, i) => {
            const s = scores[i] ?? 50;
            const band = getBand5(s);
            return {
              ...d,
              score: s,
              band,
              desc: (d.bandsObj && d.bandsObj[band.id]) || ''
            };
          });
          const prof = typeof raw.buildDeepReport === 'function'
            ? raw.buildDeepReport(dimScores, { JUNG_STACKS: {} })
            : {};

          const scenes = Array.isArray(prof.scenes)
            ? prof.scenes.map((sc, idx) => typeof sc === 'string'
                ? { title: ['独处切片', '关系切片', '高压切片'][idx] || `场景 ${idx + 1}`, body: sc }
                : { title: sc.title || sc.label || `场景 ${idx + 1}`, body: sc.body || sc.text || '' })
            : undefined;

          return {
            avatarKey: m.avatar,
            kicker: prof.kicker || `${m.catLabel} · 深度动态观测`,
            name: prof.name || raw.title,
            quote: prof.quote || raw.summary || '',
            tags: Array.isArray(prof.tags) && prof.tags.length ? prof.tags : [m.catLabel, `${questions.length}题深测`],
            keywords: Array.isArray(prof.keywords) ? prof.keywords : null,
            quadrantXY: prof.quadrant ? { x: Math.max(8, Math.min(92, prof.quadrant.x)), y: Math.max(8, Math.min(92, prof.quadrant.y)) } : null,
            tension: prof.tension,
            scenes,
            gift: prof.gift,
            friction: prof.bug || prof.friction,
            advice: prof.advice,
            artifactName: m.artifact,
            artifactEmoji: m.emoji
          };
        }
      };

      // Replace existing quiz with same id (e.g., upgrade enneagram 18Q -> 27Q) or push new
      const existIdx = window.UNSURE_QUIZZES.findIndex(x => x.id === adapted.id);
      if (existIdx >= 0) window.UNSURE_QUIZZES[existIdx] = adapted;
      else window.UNSURE_QUIZZES.push(adapted);
    });
  };
})();
