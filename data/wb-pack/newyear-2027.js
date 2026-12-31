/**
 * 测不准研究所 · 2027 新年状态关键词与能量底色（12 题）
 * 维度：能量底色 ENERGY / 真心所向 WANT / 隐隐所惧 FEAR / 开放好奇 OPEN
 * 春节档专属破冰：测完直接生成 3 个新年关键词
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'newyear-2027',
  title: '2027 新年状态关键词与能量底色',
  channel: '社交破冰',
  domain: '轻娱乐',
  featured: true,
  summary: '春节档专属：12 题量出你的新年能量底色，测完直接生成 3 个属于你的 2027 关键词。适合发群里对暗号。',
  guideIntro: '新年仪式感研究里有个共识：状态比计划重要——能量底色对了，计划才跑得动；底色不对，计划只是焦虑的清单。这份量表量四条线——能量底色、真心所向、隐隐所惧、开放好奇，测完直接生成 3 个属于你的 2027 关键词。',
  guideTip: '按「此刻真实的我」作答，不是「新年立 flag 的我」。测完把关键词发群里，看看谁跟你同频。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '4 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '12 题完整底色 · 2 分钟' }
  ],
  dims: [
    { key: 'ENERGY', name: '能量底色', short: '能量底色', leftLabel: '低电量', rightLabel: '高电量', bands: {
      veryHigh: '你对新年的默认状态是「有电」，电量随新年自然回升。',
      high: '电量中上，新年像一次自然回充。',
      mid: '电量看状态，状态好才回升。',
      low: '低电量待机，新年对你更像「又一年」而不是「新开始」。',
      veryLow: '长期低电量，新年清单只会加重负担。' } },
    { key: 'WANT', name: '真心所向', short: '真心所向', leftLabel: '说不清', rightLabel: '很具体', bands: {
      veryHigh: '你知道新年最想要什么，具体到能写进行动清单。',
      high: '所向清晰，方向定了，路径随缘。',
      mid: '所向模糊，跟着感觉走。',
      low: '说不清想要什么，新年愿望是抄来的。',
      veryLow: '新年愿望清单对你无效，你连「想要」这个动作都暂停了。' } },
    { key: 'FEAR', name: '隐隐所惧', short: '隐隐所惧', leftLabel: '没在怕', rightLabel: '有隐忧', bands: {
      veryHigh: '你对新年没有隐隐的怕，焦虑很低。',
      high: '有隐忧但压得住，写下来就能放下。',
      mid: '隐隐的，怕什么说不清。',
      low: '怕具体的事：钱、关系、状态。',
      veryLow: '隐隐的怕压着你，新年还没到先焦虑了。' } },
    { key: 'OPEN', name: '开放好奇', short: '开放好奇', leftLabel: '守住旧局', rightLabel: '敢试新事', bands: {
      veryHigh: '新年你最想试一件没做过的事。',
      high: '对新的东西有兴趣，愿意为它留位置。',
      mid: '想试但要算账，算得过才动。',
      low: '守住旧局就好，新事风险大于收益。',
      veryLow: '开放频道关闭，新年对你只是旧局的重播。' } }
  ],
  questions: [
    { dim: 'ENERGY', text: '我对新年的默认状态是「有电」，电量随新年自然回升。' },
    { dim: 'ENERGY', text: '低电量待机，新年对我更像「又一年」而不是「新开始」。', reverse: true },
    { dim: 'ENERGY', text: '电量看状态，状态好才回升。' },
    { dim: 'WANT', text: '我知道新年最想要什么，具体到能写进行动清单。' },
    { dim: 'WANT', text: '说不清想要什么，新年愿望是抄来的。', reverse: true },
    { dim: 'WANT', text: '所向模糊，跟着感觉走。' },
    { dim: 'FEAR', text: '我对新年没有隐隐的怕，焦虑很低。' },
    { dim: 'FEAR', text: '隐隐的怕压着我，新年还没到先焦虑了。', reverse: true },
    { dim: 'FEAR', text: '怕具体的事：钱、关系、状态。', reverse: true },
    { dim: 'OPEN', text: '新年我最想试一件没做过的事。' },
    { dim: 'OPEN', text: '守住旧局就好，新事风险大于收益。', reverse: true },
    { dim: 'OPEN', text: '想试但要算账，算得过才动。', reverse: true },
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const top = sorted[0], bottom = sorted[sorted.length - 1];

    const KEYWORDS = {
      ENERGY: { hi: '满电开局', lo: '先回血再谈' },
      WANT: { hi: '所向即方向', lo: '先问想要什么' },
      FEAR: { hi: '轻装上阵', lo: '把怕写下来' },
      OPEN: { hi: '敢试新事', lo: '守住旧局' }
    };
    const kw = [];
    if (by.ENERGY.score >= 60) kw.push('满电开局'); else if (by.ENERGY.score < 40) kw.push('先回血再谈');
    if (by.WANT.score >= 60) kw.push('所向即方向'); else if (by.WANT.score < 40) kw.push('先问想要什么');
    if (by.FEAR.score >= 60) kw.push('轻装上阵'); else if (by.FEAR.score < 40) kw.push('把怕写下来');
    if (by.OPEN.score >= 60) kw.push('敢试新事'); else if (by.OPEN.score < 40) kw.push('守住旧局');
    while (kw.length < 3) kw.push(KEYWORDS[sorted[kw.length].key].hi);

    const tension = (() => {
      if (by.ENERGY.score < 40 && by.WANT.score >= 60) return `能量底色只有 ${by.ENERGY.score}%，真心所向却 ${by.WANT.score}% 很具体——你想跑，但油箱是空的，愿望清单只会变成焦虑清单。`;
      if (by.FEAR.score < 40 && by.OPEN.score >= 60) return `隐隐所惧 ${by.FEAR.score}% 很低，敢试新事 ${by.OPEN.score}% 拉满——你的新年是「无惧探索」，但留意无惧不等于无风险，算账还是要算。`;
      if (by.WANT.score < 40 && by.ENERGY.score >= 60) return `真心所向说不清（${by.WANT.score}%），能量底色却 ${by.ENERGY.score}% 很足——你有油没方向，新年最容易在「忙」里把方向也忙丢了。`;
      return `底色最强的是「${top.short}」（${top.score}%），最弱的是「${bottom.short}」（${bottom.score}%）。你的 2027 不是清单问题，是底色问题——底色对了，清单才跑得动。`;
    })();

    const scenes = [
      { title: '独处 · 跨年那晚', body: by.ENERGY.score >= 60
        ? '跨年那晚你是真的在期待，而不是「该期待了」。这份电量是你 2027 的底座，别把它花在无效社交上。'
        : '跨年那晚你更像在熬。允许自己不期待，先回血——回血本身就是 2027 的第一件事。' },
      { title: '关系 · 家族饭桌', body: by.WANT.score < 45
        ? '被问「新年有什么打算」时你最慌，因为真没有。提前准备一句「我在想，还没想好」，比现场编 flag 体面。'
        : '被问「新年打算」你能答得具体。留意别把「具体」用成「承诺」，方向定了，路径留弹性。' },
      { title: '压力 · 愿望清单季', body: by.FEAR.score < 45
        ? '愿望清单季你的隐隐之惧会浮上来：怕又没做到。今年把「怕」写进清单第一条——写下来，它就从暗处挪到明处。'
        : '愿望清单季你压力不大，焦虑压得住。留意别把「轻装」用成「无所谓」，有些事值得认真。' }
    ];

    const gift = by.ENERGY.score >= 60
      ? '能量底色在线：你的 2027 有底座，清单跑得动，这是新年最稀缺的起点。'
      : by.OPEN.score >= 60
        ? '开放好奇在线：新年对你不是重播，是新频道，这份好奇是长期创造力的燃料。'
        : '你的底色配比诚实——知道 2027 该先补哪一格，比立一堆 flag 有用得多。';

    const bug = by.ENERGY.score < 40
      ? '隐秘内耗：低电量硬撑「新年新气象」，把回血当懒惰——底色没充起来，清单只会加重负担。'
      : by.WANT.score < 40
        ? '隐秘内耗：愿望清单是抄来的，执行不了又自责——先问「我到底想要什么」，再谈清单。'
        : '隐秘内耗：把「守住旧局」误读成「我没成长」，其实稳定也是策略，别用新年审判自己。';

    const advice = by.ENERGY.score < 45
      ? '今日微行动：给 2027 写下第一条「回血动作」，把回血当计划而不是奢侈。'
      : by.WANT.score < 45
        ? '今日微行动：写下「2027 我最想要的三件事」，只写三件，不抄别人的。'
        : '今日微行动：今天为 2027 试一件没做过的小事，只试十分钟。';

    return {
      key: kw.join(' · '),
      avatarKey: 'newyear-2027',
      kicker: 'NEW YEAR 2027 · 12 题',
      name: '2027 关键词：' + kw.join(' / '),
      quote: '状态比计划重要。底色对了，清单才跑得动。',
      tags: [...kw, ...dimScores.map(d => d.short + ' ' + d.score)],
      tension,
      scenes,
      gift,
      bug,
      advice,
      keywords: kw
    };
  }
});
