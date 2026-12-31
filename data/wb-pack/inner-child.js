/**
 * 测不准研究所 · 你的精神年龄与内心小孩光谱（12 题）
 * 维度：惊奇 Wonder / 玩乐 Play / 自我安抚 Soothe / 真实表达 Truth
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'inner-child',
  title: '你的精神年龄与内心小孩光谱',
  channel: '深度人格',
  domain: '自我认知',
  featured: true,
  summary: '精神年龄不是「幼稚」的反义词，是你的好奇心、玩乐感、自我安抚与真实表达还剩几格电。',
  guideIntro: '精神年龄研究里有个反直觉的发现：年龄增长不等于内心成长，有的人三十岁内心已经退休，有的人六十岁还在为新鲜事两眼放光。这份量表量四条线——惊奇、玩乐、自我安抚、真实表达，看清你的内心小孩是「还活着」还是「已经请假」。',
  guideTip: '按「现在的我」作答。精神年龄低不等于幼稚，它可能是你保护好奇心的策略。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '4 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '12 题完整光谱 · 2 分钟' }
  ],
  dims: [
    { key: 'WONDER', name: '惊奇与好奇', short: '惊奇', leftLabel: '见怪不怪', rightLabel: '两眼放光', bands: {
      veryHigh: '新东西出现时你的第一反应是「想试试」，不是「又来了」。',
      high: '对没见过的东西仍有兴趣，愿意为它停留。',
      mid: '好奇有预算，走太远就回不来了。',
      low: '见怪不怪，新鲜感阈值很高。',
      veryLow: '惊奇是年轻时的功能，你已关闭该频道。' } },
    { key: 'PLAY', name: '玩乐与自嘲', short: '玩乐', leftLabel: '严肃第一', rightLabel: '能玩起来', bands: {
      veryHigh: '你能自嘲到笑出声，玩起来不觉得幼稚。',
      high: '该玩就玩，玩得投入，玩完不愧疚。',
      mid: '玩乐看场合，正经场合不玩。',
      low: '严肃是你的默认档，玩起来要攒勇气。',
      veryLow: '玩乐对你像浪费时间，严肃才是安全区。' } },
    { key: 'SOOTHE', name: '自我安抚能力', short: '自我安抚', leftLabel: '靠外界哄', rightLabel: '自己能哄', bands: {
      veryHigh: '难过时你自己能哄自己睡，不等人来。',
      high: '有自己的安抚工具：散步、写东西、洗澡。',
      mid: '能安抚，但要挑工具，挑错了更糟。',
      low: '难过时需要有人哄，不哄就熬着。',
      veryLow: '自我安抚系统还没建好，情绪一来就靠别人接。' } },
    { key: 'TRUTH', name: '真实表达欲', short: '真实表达', leftLabel: '藏起来', rightLabel: '说真话', bands: {
      veryHigh: '你敢说出「我不喜欢」，不绕弯。',
      high: '重要的事说真话，小事看场合。',
      mid: '真话看关系，熟人面前敢说。',
      low: '真实表达有风险，说了怕被讨厌。',
      veryLow: '藏起来是你的生存策略，真实是奢侈品。' } }
  ],
  questions: [
    { dim: 'WONDER', text: '新东西出现时我的第一反应是「想试试」，不是「又来了」。' },
    { dim: 'WONDER', text: '对没见过的东西我仍有兴趣，愿意为它停留。' },
    { dim: 'WONDER', text: '见怪不怪是常态，新鲜感阈值很高。', reverse: true },
    { dim: 'PLAY', text: '我能自嘲到笑出声，玩起来不觉得幼稚。' },
    { dim: 'PLAY', text: '玩乐看场合，正经场合我不玩。', reverse: true },
    { dim: 'PLAY', text: '玩乐对我像浪费时间，严肃才是安全区。', reverse: true },
    { dim: 'SOOTHE', text: '难过时我自己能哄自己睡，不等人来。' },
    { dim: 'SOOTHE', text: '我能安抚自己，但要挑工具，挑错了更糟。', reverse: true },
    { dim: 'SOOTHE', text: '难过时需要有人哄，不哄我就熬着。', reverse: true },
    { dim: 'TRUTH', text: '我敢说出「我不喜欢」，不绕弯。' },
    { dim: 'TRUTH', text: '真话看关系，熟人面前我才敢说。', reverse: true },
    { dim: 'TRUTH', text: '藏起来是我的生存策略，真实是奢侈品。', reverse: true },
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const top = sorted[0], bottom = sorted[sorted.length - 1];
    const avg = Math.round(dimScores.reduce((a, b) => a + b.score, 0) / dimScores.length);
    const alive = avg >= 55;

    const tension = (() => {
      if (by.WONDER.score >= 65 && by.SOOTHE.score < 40) return `惊奇 ${by.WONDER.score}% 很足，自我安抚却只有 ${by.SOOTHE.score}%——你对世界两眼放光，但难过时没人哄得到你，好奇心成了你唯一的止痛药。`;
      if (by.PLAY.score >= 65 && by.TRUTH.score < 40) return `玩乐 ${by.PLAY.score}% 拉满，真实表达却只有 ${by.TRUTH.score}%——你玩得很开，但一认真就藏，最像「长大了的小孩」。`;
      if (by.SOOTHE.score >= 65 && by.WONDER.score < 40) return `自我安抚 ${by.SOOTHE.score}% 很强，惊奇却只有 ${by.WONDER.score}%——你能哄好自己，但世界在你眼里已经没什么新鲜事了，内心的火在变小。`;
      return `光谱最强的是「${top.short}」（${top.score}%），最弱的是「${bottom.short}」（${bottom.score}%）。你的内心小孩不是「幼稚」，是配比——知道哪格还有电，就知道该往哪充电。`;
    })();

    const scenes = [
      { title: '独处 · 路过玩具店', body: by.PLAY.score >= 60
        ? '你会停下来看两眼，甚至摸一下。别笑自己「都多大了」——那一秒的想摸，就是你的内心小孩在打招呼。'
        : '你路过玩具店眼睛不斜。留意别把「不感兴趣」误读成「长大了」，那可能是好奇心请假了。' },
      { title: '关系 · 想拒绝时', body: by.TRUTH.score < 45
        ? '想说「不」时你第一反应是「算了」。内心小孩在替你憋着——练习说一句「我今天想自己待着」，就是它在练习说话。'
        : '你的真实表达立得住。留意别把「说真话」用成「什么都说」，真实也需要场合。' },
      { title: '压力 · 情绪低谷', body: by.SOOTHE.score < 45
        ? '低谷时你等别人来哄，等不到就硬扛。内心小孩还不会自己哄自己——今天试着当一次自己的大人。'
        : '低谷时你能自己哄自己，这是你内心小孩最结实的部分。留意别把「自己能哄」用成「没人需要我」。' }
    ];

    const gift = by.WONDER.score >= 60
      ? '惊奇感还在线：世界对你还没「剧透完」，这份新鲜感是长期创造力的燃料。'
      : by.SOOTHE.score >= 60
        ? '自我安抚在线：你难过时能自己哄自己，这是内心小孩最结实的部分，也是成年人的稀缺能力。'
        : '你的光谱配比诚实——知道内心小孩哪格还有电，就知道该往哪充电，而不是硬逼它上班。';

    const bug = by.SOOTHE.score < 40
      ? '隐秘内耗：等别人来哄的情绪债越欠越多，内心小孩学会了「不哭才有人疼」——它其实一直在哭。'
      : by.TRUTH.score < 40
        ? '隐秘内耗：真实表达被封存，内心小孩学会「藏起来才安全」——它不是不说话，是不敢说。'
        : '隐秘内耗：把「精神年龄」当审判工具，「我这么大还玩」成了自我攻击——玩不是幼稚，是充电。';

    const advice = by.SOOTHE.score < 45
      ? '今日微行动：今天低谷时自己哄自己一次：一杯热饮加一首老歌，不等人来。'
      : by.TRUTH.score < 45
        ? '今日微行动：今天说一句真话，哪怕很小：「我今天其实有点累」。'
        : '今日微行动：今天为一件没做过的小事两眼放光一次，并说出来。';

    return {
      key: alive ? '内心小孩在线' : '内心小孩请假',
      avatarKey: 'inner-child',
      kicker: 'INNER CHILD · 12 题',
      name: (alive ? '内心小孩在线 · ' : '内心小孩请假 · ') + top.short + top.score,
      quote: '精神年龄不是幼稚的反义词，是好奇心的电量表。',
      tags: [alive ? '在线' : '请假', ...dimScores.map(d => d.short + ' ' + d.score)],
      tension,
      scenes,
      gift,
      bug,
      advice
    };
  }
});
