/**
 * 测不准研究所 · 消费观与金钱安全感原型（15 题）
 * 维度：金钱安全感 SAFETY / 赚钱动力 EARN / 花钱决策 SPEND / 消费与身份 STATUS / 储蓄与未来 FUTURE
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'money-script',
  title: '消费观与金钱安全感原型',
  channel: '观念思维',
  domain: '自我认知',
  featured: true,
  summary: '年底盘钱的时候，你缺的不是余额，是安全感——这份量表看你和钱的关系到底卡在哪。',
  guideIntro: '金钱心理学里有个共识：钱的问题从来不只是钱的问题，是安全感的问题。同样一笔钱，有人存着才安心，有人花掉才踏实。这份量表量五条线——安全感、赚钱动力、花钱决策、消费与身份、储蓄与未来，看清你和钱的关系卡在哪一环。',
  guideTip: '按「真实的花钱习惯」作答，别按「理想中的理财人设」。年底盘钱前测最有感觉。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '5 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '15 题完整原型 · 3 分钟' }
  ],
  dims: [
    { key: 'SAFETY', name: '金钱安全感', short: '安全感', leftLabel: '钱少就慌', rightLabel: '余额不慌', bands: {
      veryHigh: '余额波动你都稳，钱对你只是工具不是命。',
      high: '有底就不慌，波动能扛住。',
      mid: '看额度，额度一降情绪就跟着降。',
      low: '钱少时整个人紧绷，账单一来先心慌。',
      veryLow: '钱是命根，余额就是你的安全感本身。' } },
    { key: 'EARN', name: '赚钱动力来源', short: '赚钱动力', leftLabel: '为安全感攒', rightLabel: '为体验去赚', bands: {
      veryHigh: '赚钱是为了「以后不慌」，体验可以等。',
      high: '动力来自确定性，账上有数才踏实。',
      mid: '安全感与体验各占一半，看阶段切换。',
      low: '为体验花钱不心疼，赚钱是手段不是目的。',
      veryLow: '赚钱是负担，钱够花就行，多赚是罪。' } },
    { key: 'SPEND', name: '花钱决策风格', short: '花钱风格', leftLabel: '精打细算', rightLabel: '想买就买', bands: {
      veryHigh: '每笔支出过一遍账，冲动消费会愧疚。',
      high: '大额要算，小额随缘，界限清楚。',
      mid: '看心情和场合，预算是弹性的。',
      low: '想买就买，愧疚期很短。',
      veryLow: '花钱是快乐的一部分，省钱才是压抑。' } },
    { key: 'STATUS', name: '消费与身份', short: '消费身份', leftLabel: '消费即人设', rightLabel: '消费与身份无关', bands: {
      veryHigh: '买什么代表你是谁，消费是自我表达。',
      high: '在意别人怎么看你的消费选择。',
      mid: '看场合，该撑的场面撑，其余随意。',
      low: '消费是隐私，别人怎么看不重要。',
      veryLow: '消费与身份完全无关，实用是唯一标准。' } },
    { key: 'FUTURE', name: '储蓄与未来感', short: '未来感', leftLabel: '活在当下', rightLabel: '为未来囤', bands: {
      veryHigh: '为未来囤钱是本能，存钱给你踏实感。',
      high: '有存钱纪律，未来焦虑能压住。',
      mid: '存一点花一点，未来随缘。',
      low: '活在当下，未来太远顾不上。',
      veryLow: '为未来焦虑但存不下钱，囤不住也停不下来。' } }
  ],
  questions: [
    { dim: 'SAFETY', text: '余额波动我都稳，钱对我只是工具不是命。' },
    { dim: 'SAFETY', text: '钱少时我整个人紧绷，账单一来先心慌。', reverse: true },
    { dim: 'SAFETY', text: '有底我就不慌，波动能扛住。' },
    { dim: 'EARN', text: '赚钱是为了「以后不慌」，体验可以等。' },
    { dim: 'EARN', text: '为体验花钱我不心疼，赚钱是手段不是目的。', reverse: true },
    { dim: 'EARN', text: '安全感与体验各占一半，看阶段切换。' },
    { dim: 'SPEND', text: '每笔支出我过一遍账，冲动消费会愧疚。' },
    { dim: 'SPEND', text: '大额要算，小额随缘，界限清楚。' },
    { dim: 'SPEND', text: '花钱是快乐的一部分，省钱才是压抑。', reverse: true },
    { dim: 'STATUS', text: '买什么代表我是谁，消费是自我表达。' },
    { dim: 'STATUS', text: '消费是隐私，别人怎么看我的选择不重要。', reverse: true },
    { dim: 'STATUS', text: '看场合，该撑的场面撑，其余随意。' },
    { dim: 'FUTURE', text: '为未来囤钱是本能，存钱给我踏实感。' },
    { dim: 'FUTURE', text: '活在当下，未来太远顾不上。', reverse: true },
    { dim: 'FUTURE', text: '为未来焦虑但存不下钱，囤不住也停不下来。', reverse: true },
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const top = sorted[0], bottom = sorted[sorted.length - 1];

    const tension = (() => {
      if (by.SAFETY.score >= 65 && by.SPEND.score < 40) return `安全感 ${by.SAFETY.score}% 拉满，花钱风格却只有 ${by.SPEND.score}%——你越想攥紧钱，越不敢花，最后钱没花出快乐也没攒出安心。`;
      if (by.STATUS.score >= 65 && by.SAFETY.score < 40) return `消费与身份 ${by.STATUS.score}% 很高，安全感却只有 ${by.SAFETY.score}%——你用消费证明自己是谁，但余额一少，人设跟着塌。`;
      if (by.FUTURE.score >= 65 && by.EARN.score < 40) return `未来感 ${by.FUTURE.score}% 很强，赚钱动力却只有 ${by.EARN.score}%——你想为未来囤，但动力不在，囤的动作成了自我惩罚。`;
      return `最紧的一条线是「${bottom.short}」（${bottom.score}%），最足的是「${top.short}」（${top.score}%）。你和钱的关系不是好坏问题，是配比——知道配比，才知道钱卡在哪。`;
    })();

    const scenes = [
      { title: '独处 · 刷到购物车', body: by.SPEND.score >= 60
        ? '你看着购物车犹豫的不是「要不要」，是「配不配」。给冲动消费设一个 24 小时冷静期，比自责有用。'
        : '你下单很快，愧疚期很短。留意别把「想买就买」用成「不用想」，有些钱值得多想一遍。' },
      { title: '关系 · 聚餐买单', body: by.STATUS.score >= 60
        ? '买单时你在意的是「这顿能不能代表我」，不只是金额。提前跟朋友说清预算，比现场尴尬体面。'
        : '买单对你只是数字，别人怎么看不重要。留意别把「不在意」用成「不参与」，关系需要一点仪式感。' },
      { title: '压力 · 账单季', body: by.SAFETY.score < 45
        ? '账单季你整个人先慌，慌完才开始算。压力情境下先做一件事：把「最坏情况」写下来，慌就少一半。'
        : '账单季你能稳住，钱是工具不是命。留意别把「稳」用成「不在乎」，有些账单值得认真对待。' }
    ];

    const gift = by.FUTURE.score >= 60
      ? '未来感在线：你能为以后囤住冲动，这是金钱关系里最稀缺的自制力。'
      : by.SAFETY.score >= 60
        ? '金钱安全感足：钱对你只是工具，波动撼不动你，这种稳是长期决策质量的底座。'
        : '你的金钱关系配比诚实——知道卡在哪一环，比「更会理财」有用得多。';

    const bug = by.SAFETY.score < 40
      ? '隐秘内耗：把「钱少」直接等于「我完了」，安全感全押在余额上——余额一抖，你跟着抖。'
      : by.STATUS.score >= 60
        ? '隐秘内耗：用消费证明自己是谁，人设越贵越不敢塌——消费成了你的自我抵押。'
        : '隐秘内耗：把「活在当下」用成「不为未来负责」，当下爽完，未来账单照付。';

    const advice = by.SAFETY.score < 45
      ? '今日微行动：把最坏情况写下来（最多三行），只写事实不写恐慌。'
      : by.SPEND.score >= 60
        ? '今日微行动：购物车里的东西设 24 小时冷静期，明天再决定。'
        : '今日微行动：记一笔「为体验花的钱」，不记账只记感受。';

    return {
      key: top.short + ' × ' + bottom.short,
      avatarKey: 'money-script',
      kicker: 'MONEY SCRIPT · 15 题',
      name: top.short + ' × ' + bottom.short + ' 原型',
      quote: '钱的问题从来不只是钱的问题，是安全感的问题。',
      tags: [...dimScores.map(d => d.short + ' ' + d.score), '年底盘钱适用'],
      tension,
      scenes,
      gift,
      bug,
      advice
    };
  }
});
