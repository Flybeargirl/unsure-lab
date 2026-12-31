/**
 * 测不准研究所 · 朋友圈人设 vs 真实内核反差观测（12 题）
 * 维度：人设熟练 MASK / 内核稳定 CORE / 反差幅度 GAP / 维持耗能 COST
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'persona-gap',
  title: '朋友圈人设 vs 真实内核反差观测',
  channel: '社交破冰',
  domain: '自我认知',
  featured: true,
  summary: '你在朋友圈是什么人，在独处时是什么人？量出你的「人设熟练度」与「真实内核稳定度」之间的落差。',
  guideIntro: '社交媒体研究里有个词叫「印象管理」：我们发朋友圈、写简介、开麦前，都在经营一个人设——这不是虚伪，是社交本能。这份量表量四条线——人设熟练、内核稳定、反差幅度、维持耗能，帮你看清你经营的人设离真实内核有多远，以及维持它的真实成本。',
  guideTip: '按「你实际发的朋友圈和真实状态」作答，别按「我希望别人看到的我」作答。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '4 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '12 题完整观测 · 2 分钟' }
  ],
  dims: [
    { key: 'MASK', name: '人设熟练度', short: '人设熟练', leftLabel: '随手就发', rightLabel: '精心经营', bands: {
      veryHigh: '人设经营是本能，发圈前你已经想好别人会怎么看。',
      high: '知道该发什么、不该发什么，形象管理在线。',
      mid: '看场合经营，重要场合才精心。',
      low: '随手就发，不太想别人怎么看。',
      veryLow: '人设经营对你像表演，太累。' } },
    { key: 'CORE', name: '内核稳定度', short: '内核稳定', leftLabel: '随外界晃', rightLabel: '自我笃定', bands: {
      veryHigh: '人设散了还是你，独处和公开场合是同一个内核。',
      high: '内核稳，人设是包装不是本体。',
      mid: '内核看状态，状态好时稳。',
      low: '人设散了不知道自己是谁，需要外界反馈定位。',
      veryLow: '内核随外界晃，人设散了就慌。' } },
    { key: 'GAP', name: '反差幅度', short: '反差幅度', leftLabel: '人设即内核', rightLabel: '落差很大', bands: {
      veryHigh: '人设和内核落差大，发圈前要做一道翻译工序。',
      high: '人设比内核「更体面」，落差真实存在。',
      mid: '落差看主题，晒的和不晒的差不多。',
      low: '人设就是内核，没什么落差。',
      veryLow: '人设比内核还素，朋友圈比本人还安静。' } },
    { key: 'COST', name: '维持耗能', short: '维持耗能', leftLabel: '轻松维持', rightLabel: '很耗电', bands: {
      veryHigh: '维持人设很耗电，发完圈要独处回充。',
      high: '经营人设是支出，发完有空虚感。',
      mid: '耗电看经营强度，重经营才耗。',
      low: '维持人设不耗电，发圈是顺手。',
      veryLow: '人设经营是充电，发圈让你更来电。' } }
  ],
  questions: [
    { dim: 'MASK', text: '人设经营是本能，发圈前我已经想好别人会怎么看。' },
    { dim: 'MASK', text: '随手就发，不太想别人怎么看。', reverse: true },
    { dim: 'MASK', text: '该发什么、不该发什么我心里有数，形象管理在线。' },
    { dim: 'CORE', text: '人设散了还是我，独处和公开场合是同一个内核。' },
    { dim: 'CORE', text: '内核随外界晃，人设散了就慌。', reverse: true },
    { dim: 'CORE', text: '内核看状态，状态好时我稳。', reverse: true },
    { dim: 'GAP', text: '人设和内核落差大，发圈前要做一道翻译工序。' },
    { dim: 'GAP', text: '人设就是内核，没什么落差。', reverse: true },
    { dim: 'GAP', text: '人设比内核还素，朋友圈比本人还安静。', reverse: true },
    { dim: 'COST', text: '维持人设很耗电，发完圈要独处回充。' },
    { dim: 'COST', text: '维持人设不耗电，发圈是顺手。', reverse: true },
    { dim: 'COST', text: '耗电看经营强度，重经营才耗。', reverse: true },
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const top = sorted[0], bottom = sorted[sorted.length - 1];
    const gap = by.GAP.score, core = by.CORE.score;
    const persona = gap >= 55 && core < 55;

    const tension = (() => {
      if (gap >= 65 && core < 45) return `反差幅度 ${gap}% 很大，内核稳定却只有 ${core}%——你经营的人设比真实内核体面得多，散场后那个落差就是你的隐秘内耗：累的不是发圈，是演完之后的空。`;
      if (by.COST.score >= 65 && core >= 60) return `维持耗能 ${by.COST.score}% 很高，内核却稳——你不是靠人设活着，但维持它仍是支出，说明经营对象选错了：你在为不值得的观众耗电。`;
      if (by.MASK.score >= 65 && gap < 40) return `人设熟练 ${by.MASK.score}% 拉满，反差却很小——你经营得很顺，因为人设就是内核，这不是虚伪，是自知。`;
      return `最突出的线「${top.short}」（${top.score}%），最钝的「${bottom.short}」（${bottom.score}%）。你的朋友圈和真实内核的距离，不是好坏，是配比——知道落差在哪，才知道该往哪收敛。`;
    })();

    const scenes = [
      { title: '独处 · 发完圈', body: by.COST.score >= 60
        ? '发完圈的空虚感不是矫情，是维持人设的电费到账了。试试把「经营强度」降一档，留电量给真实关系。'
        : '发完圈你照常生活，人设对你只是顺手。留意别把「不经营」用成「不在意」，有些平台值得一点仪式感。' },
      { title: '关系 · 熟人见面', body: core < 50
        ? '熟人见到你时的第一反应常是「跟朋友圈不太一样」——落差被看见的瞬间最慌。试着把内核的一角放进人设里，落差就小了。'
        : '熟人见你和朋友圈一致，这是你内核稳定的红利。留意别把「一致」用成「没有生活」，人设也需要一点变化。' },
      { title: '压力 · 被拆穿时刻', body: gap >= 60
        ? '最怕的不是被拆穿，是拆穿之后不知道该露哪一角。压力情境下先承认「人设是经营出来的」，承认本身就不丢人。'
        : '被拆穿对你压力不大，因为人设即内核。留意别把「真实」用成「什么都能说」，真实也需要场合。' }
    ];

    const gift = core >= 60
      ? '内核稳定：人设散了还是你，这种「同一个内核」是长期关系的稀缺信任资产。'
      : by.MASK.score >= 60
        ? '人设经营在线：形象管理是你的社交工具，不是虚伪——知道自己在经营什么，就不会被它反过来经营。'
        : '你的反差配比诚实——知道人设离内核多远，比「做自己」这种空话有用得多。';

    const bug = core < 45
      ? '隐秘内耗：内核随外界晃，人设散了就慌——你经营的是安全感，不是形象，形象只是安全感的外壳。'
      : by.COST.score >= 60
        ? '隐秘内耗：为不值得的观众耗电，维持人设的成本已经高过人设带来的收益——该换观众了。'
        : '隐秘内耗：把「人设」当审判对象，「我是不是很假」成了自我攻击——人设是策略，不是罪。';

    const advice = by.COST.score >= 60
      ? '今日微行动：今天发一条「不用经营」的朋友圈，只发真实状态，不修图。'
      : core < 50
        ? '今日微行动：今天跟一个熟人当面说一句人设里没露过的真话。'
        : '今日微行动：今天给朋友圈降一档经营强度，只发顺手想发的。';

    return {
      key: persona ? '人设落差型' : '人设即内核型',
      avatarKey: 'persona-gap',
      kicker: 'PERSONA GAP · 12 题',
      name: (persona ? '人设落差型 · ' : '人设即内核型 · ') + top.short + top.score,
      quote: '人设不是虚伪，是经营。知道经营成本，才不会被它反过来经营。',
      tags: ['反差 ' + gap, '内核 ' + core, ...dimScores.map(d => d.short + ' ' + d.score)],
      tension,
      scenes,
      gift,
      bug,
      advice
    };
  }
});
