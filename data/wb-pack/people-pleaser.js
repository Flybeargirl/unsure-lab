/**
 * 测不准研究所 · 社交能量与讨好型人格边界探测（15 题）
 * 维度：迎合倾向 PLEASE / 边界清晰 EDGE / 独处回充 RECHARGE / 冲突回避 AVOID / 价值外置 SCALE
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'people-pleaser',
  title: '社交能量与讨好型人格边界探测',
  channel: '社交破冰',
  domain: '自我认知',
  featured: true,
  summary: '看清你的社交电量结构：你是在「被喜欢」里充电，还是在「独处」里回血？讨好是习惯还是策略？',
  guideIntro: '讨好不是性格缺陷，是小时候练出来的生存策略——先让别人满意，自己才安全。这份量表量五条线：迎合倾向、边界清晰、独处回充、冲突回避、价值外置。分数不给你贴标签，只帮你看清讨好在你身上是「策略」还是「已经停不下来的习惯」。',
  guideTip: '按「最近一次拒绝别人之后」的真实感受作答，别按「我应该是什么样」作答。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '5 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '15 题完整探测 · 3 分钟' }
  ],
  dims: [
    { key: 'PLEASE', name: '迎合倾向', short: '迎合', leftLabel: '有求必应', rightLabel: '按需拒绝', bands: {
      veryHigh: '答应别人比拒绝容易，拒绝之后要缓很久。',
      high: '很难说不，不说比说了之后更焦虑。',
      mid: '看关系亲疏和事情大小决定说不说的出口。',
      low: '拒绝是常态，答应反而要过一遍成本核算。',
      veryLow: '有求必应是负担，边界感是刚需。' } },
    { key: 'EDGE', name: '边界清晰度', short: '边界感', leftLabel: '随人挪', rightLabel: '自己定', bands: {
      veryHigh: '你的「不」立得稳，别人也接得住。',
      high: '边界看内容立得住，但熟人面前会松。',
      mid: '边界看场合立，压力情境下先让。',
      low: '别人一难受你就让步，边界靠别人自觉。',
      veryLow: '边界几乎不存在，让步是默认选项。' } },
    { key: 'RECHARGE', name: '独处回充需求', short: '回充需求', leftLabel: '独处回血', rightLabel: '社交回血', bands: {
      veryHigh: '社交是支出，独处才是充电。',
      high: '热闹两小时后必须一个人待着。',
      mid: '看社交质量，好社交回血，差社交耗电。',
      low: '人多才来电，独处久了会闷。',
      veryLow: '独处是惩罚，社交是氧气。' } },
    { key: 'AVOID', name: '冲突回避度', short: '冲突回避', leftLabel: '能躲就躲', rightLabel: '直接对线', bands: {
      veryHigh: '冲突还没来你就开始想办法绕，多一句重话都耗电。',
      high: '能私下解决就不公开，能缓就缓。',
      mid: '看事情大小，小事让，大事上。',
      low: '有问题直接说，冷战比吵架更难受。',
      veryLow: '冲突是效率工具，藏着掖着才误事。' } },
    { key: 'SCALE', name: '价值外置度', short: '价值外置', leftLabel: '外界说了算', rightLabel: '自己说了算', bands: {
      veryHigh: '别人的评价直接决定你今天心情好不好。',
      high: '被夸会亮，被贬会暗，情绪跟着外界走。',
      mid: '外界有参考价值，但最终自己拍板。',
      low: '评价听完就过，不存进自我价值里。',
      veryLow: '自我价值是自给自足的，外界很难撬动。' } }
  ],
  questions: [
    { dim: 'PLEASE', text: '答应别人比拒绝容易，拒绝之后我心里要缓很久。' },
    { dim: 'PLEASE', text: '很难说不，不说比说了之后更焦虑。' },
    { dim: 'PLEASE', text: '拒绝是常态，答应反而要过一遍成本核算。', reverse: true },
    { dim: 'EDGE', text: '我的「不」立得稳，别人也接得住。' },
    { dim: 'EDGE', text: '别人一难受我就让步，边界靠别人自觉维护。', reverse: true },
    { dim: 'EDGE', text: '边界看场合立，压力情境下我先让。', reverse: true },
    { dim: 'RECHARGE', text: '社交是支出，独处才是充电。' },
    { dim: 'RECHARGE', text: '人多才来电，独处久了会闷。', reverse: true },
    { dim: 'RECHARGE', text: '看社交质量，好社交回血，差社交耗电。' },
    { dim: 'AVOID', text: '冲突还没来我就开始想办法绕，多一句重话都耗电。' },
    { dim: 'AVOID', text: '能私下解决就不公开，能缓就缓。' },
    { dim: 'AVOID', text: '冲突是效率工具，藏着掖着才误事。', reverse: true },
    { dim: 'SCALE', text: '别人的评价直接决定我今天心情好不好。' },
    { dim: 'SCALE', text: '评价听完就过，不存进自我价值里。', reverse: true },
    { dim: 'SCALE', text: '被夸我会亮，被贬我会暗，情绪跟着外界走。' }
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const top = sorted[0], bottom = sorted[sorted.length - 1];
    const please = by.PLEASE.score, edge = by.EDGE.score;

    const tension = (() => {
      if (please >= 65 && edge < 40) return `迎合 ${please}% 拉满，边界却只有 ${edge}%——你答应得太快，快到连「我是不是愿意」都没过一遍。讨好在这里不是善良，是停不下来的默认设置。`;
      if (by.SCALE.score >= 65 && by.RECHARGE.score >= 60) return `价值外置 ${by.SCALE.score}% 很高，又需要独处回充——你把自我价值押在外界评价上，却靠独处消化外界的伤害，两头最消耗。`;
      if (by.AVOID.score >= 65 && by.EDGE.score >= 55) return `冲突回避 ${by.AVOID.score}% 很高，边界却立得住——你心里清楚底线在哪，但为了不撕破脸，底线长期闲置。`;
      return `最突出的线「${top.short}」（${top.score}%），最钝的「${bottom.short}」（${bottom.score}%）。你的社交供电结构不均匀——讨好、回充、边界三条线互相拉扯，谁强谁弱决定你的电量去向。`;
    })();

    const scenes = [
      { title: '独处 · 拒绝之后的夜', body: please >= 60
        ? '答应完才想起「我其实不想」，然后夜里反复回放。别只怪自己「又没拒绝」，这条线练的是答应前的那三秒停顿。'
        : '拒绝完你睡得很安稳。留意别把「不」用成「懒得管」，边界感也是一种关系投入。' },
      { title: '关系 · 被请求帮忙', body: edge < 45
        ? '别人一开口提请求，你的边界就先松了半个身位。试试在答应前停三秒，只说一句「我看看」，把决定权拿回来半格。'
        : '你的拒绝立得稳，别人也接得住。但留意别把「边界清晰」用成「提前筑墙」，亲密需要留一条缝。' },
      { title: '压力 · 评价来袭', body: by.SCALE.score >= 60
        ? '一条差评能让你低落一整天，不是因为脆弱，是价值外置太深。压力情境下先问一句「这条评价有事实吗」，再决定要不要接。'
        : '评价对你只是数据，情绪开关偏稳。留意别把「钝感」用成「不在乎」，有些评价值得听进去。' }
    ];

    const gift = by.RECHARGE.score >= 60
      ? '独处回充结构清晰：你知道自己的电从哪来，这是讨好型人格里最容易保住的一条底线。'
      : please >= 60
        ? '高共情雷达：你能秒懂别人的需求，这是关系里最稀缺的预警能力——只是别让它越过你的边界。'
        : '你的社交电量结构诚实——知道讨好是策略还是习惯，比「改掉讨好」有用得多。';

    const bug = please >= 60 && edge < 45
      ? '隐秘内耗：答应得太快，快到把「被喜欢」当氧气，把「被拒绝」当缺氧——讨好停不下来，是因为它曾经真的救过你。'
      : by.SCALE.score >= 60
        ? '隐秘内耗：自我价值押在外界评价上，外界一变你就跟着晃——这是讨好型人格最深的根。'
        : '隐秘内耗：把「需要独处回充」误读成「不合群」，于是社交耗电还硬撑——回充不是逃避，是维护。';

    const advice = please >= 60
      ? '今日微行动：今天有一句「我看看」代替「好」，只练这三秒。'
      : by.SCALE.score >= 60
        ? '今日微行动：今天把一条影响心情的评价写下来，只圈出「有事实的部分」。'
        : '今日微行动：今天留一段 20 分钟独处回充，不带手机，不社交。';

    return {
      key: please >= 60 ? '讨好边界探测' : '边界稳定型',
      avatarKey: 'people-pleaser',
      kicker: 'PLEASER PROBE · 15 题',
      name: (please >= 60 ? '讨好惯性 · ' : '边界稳定 · ') + top.short + top.score,
      quote: '讨好不是性格，是练出来的策略。策略可以换，前提是先看见它。',
      tags: ['迎合 ' + please, '边界 ' + edge, '回充 ' + by.RECHARGE.score, '冲突回避 ' + by.AVOID.score],
      tension,
      scenes,
      gift,
      bug,
      advice
    };
  }
});
