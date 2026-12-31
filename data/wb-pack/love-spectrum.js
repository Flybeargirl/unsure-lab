/**
 * 测不准研究所 · 亲密表达 5 维频谱（扩容版 15 题）
 * 维度：肯定话语 W / 精心时刻 T / 心意礼物 G / 行动支援 A / 身体贴近 P（Chapman 五爱语）
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'love-spectrum',
  title: '亲密表达 5 维频谱',
  channel: '亲密关系',
  domain: '亲密关系',
  featured: true,
  summary: '定位你最敏锐的爱意接收频道与输出方式，特别适合发给伴侣或密友做双人并排读数。',
  guideIntro: '爱的语言研究里有个扎心的发现：很多人不是不爱，是用错了频道——你递的是礼物，他要的是时间；你给的是空间，他要的是肯定。这份量表量五条频道：话语、时间、礼物、行动、身体，帮你看清自己爱意的发送方式与接收频率。',
  guideTip: '按「你实际最吃哪一套」作答，不是「你觉得哪套更高级」。特别适合和伴侣各测一次做并排比对。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '5 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '15 题完整频谱 · 3 分钟' }
  ],
  dims: [
    { key: 'W', name: '肯定话语', short: '肯定话语', leftLabel: '少说多做', rightLabel: '甜言最重要', bands: {
      veryHigh: '一句「你做得真好」能顶你半天的疲惫。',
      high: '被夸、被肯定时你整个人都亮起来。',
      mid: '听得出好话，但不太依赖它。',
      low: '行动比语言可靠，说出来反而不踏实。',
      veryLow: '口头肯定对你近乎无效，别浪费这个频道。' } },
    { key: 'T', name: '精心时刻', short: '精心时刻', leftLabel: '各忙各的', rightLabel: '同频在场', bands: {
      veryHigh: '人在一起、各干各的也算陪伴，安静的在场就是爱。',
      high: '同频在场你最满足，注意力是硬通货。',
      mid: '一起做事比纯聊天更舒服。',
      low: '陪伴时长对你意义不大，质量才作数。',
      veryLow: '黏在一起反而消耗，你的关系需要呼吸空间。' } },
    { key: 'G', name: '心意礼物', short: '心意礼物', leftLabel: '心意不必物化', rightLabel: '礼物是语言', bands: {
      veryHigh: '一份「他懂我」的礼物，比千言万语管用。',
      high: '收到用心挑的礼物，你会记很久。',
      mid: '礼物看心意，不看价格。',
      low: '礼物是形式，心意才重要。',
      veryLow: '物质表达让你不适，爱不该被物化。' } },
    { key: 'A', name: '行动支援', short: '行动支援', leftLabel: '口头关心', rightLabel: '上手帮忙', bands: {
      veryHigh: '你帮忙时是真上手，不是站着说「加油」。',
      high: '为你跑腿、替你扛事，你最受用。',
      mid: '看情况，大忙小忙都愿意搭把手。',
      low: '口头关心就够了，上手帮忙反而越界。',
      veryLow: '动手帮忙让你有压力，你更想要的是倾听。' } },
    { key: 'P', name: '身体贴近', short: '身体贴近', leftLabel: '保持距离', rightLabel: '肢体是爱', bands: {
      veryHigh: '一个拥抱能解决你大半的情绪问题。',
      high: '牵手、拥抱、依偎，这些是爱的实感。',
      mid: '亲近看场合和心情，不是随时都要。',
      low: '肢体接触看对象，关系不到位会尴尬。',
      veryLow: '身体距离感对你很重要，爱不等于贴近。' } }
  ],
  questions: [
    { dim: 'W', text: '一句「你做得真好」能顶我半天的疲惫。' },
    { dim: 'W', text: '被夸、被肯定时，我整个人都亮起来。' },
    { dim: 'W', text: '行动比语言可靠，说出来反而不踏实。', reverse: true },
    { dim: 'T', text: '人在一起、各干各的也算陪伴，安静的在场就是爱。' },
    { dim: 'T', text: '同频在场我最满足，注意力是硬通货。' },
    { dim: 'T', text: '黏在一起反而消耗，我的关系需要呼吸空间。', reverse: true },
    { dim: 'G', text: '一份「他懂我」的礼物，比千言万语管用。' },
    { dim: 'G', text: '收到用心挑的礼物，我会记很久。' },
    { dim: 'G', text: '物质表达让我不适，爱不该被物化。', reverse: true },
    { dim: 'A', text: '你帮忙时是真上手，不是站着说加油。' },
    { dim: 'A', text: '为你跑腿、替你扛事，你最受用。' },
    { dim: 'A', text: '动手帮忙让我有压力，我更想要的是倾听。', reverse: true },
    { dim: 'P', text: '一个拥抱能解决我大半的情绪问题。' },
    { dim: 'P', text: '牵手、拥抱、依偎，这些是爱的实感。' },
    { dim: 'P', text: '身体距离感对我很重要，爱不等于贴近。', reverse: true },
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const main = sorted[0], sub = sorted[1], weakest = sorted[sorted.length - 1];
    const CH = { W: '肯定话语', T: '精心时刻', G: '心意礼物', A: '行动支援', P: '身体贴近' };

    const tension = (() => {
      if (by.W.score >= 65 && by.A.score < 40) return `你的主频道是「肯定话语」（${by.W.score}%），行动支援却只有 ${by.A.score}%——你想听好话，伴侣却只会干活，最常见的错位是「他做了很多，你觉得没被看见」。`;
      if (by.P.score >= 65 && by.W.score < 40) return `身体贴近 ${by.P.score}% 拉满，肯定话语却只有 ${by.W.score}%——你要的是拥抱和实感，对方给的是语言，两个人都在用力却都没送到点上。`;
      if (by.T.score >= 65 && by.A.score < 40) return `精心时刻 ${by.T.score}% 很高，行动支援却只有 ${by.A.score}%——你想要同频在场，对方却用「帮你做了事」表达爱，频道错位最伤感情。`;
      return `主频道「${CH[main.key]}」（${main.score}%），副频道「${CH[sub.key]}」（${sub.score}%），最钝的是「${CH[weakest.key]}」（${weakest.score}%）。你的爱有配方，别怪对方没接住，先对一下频道。`;
    })();

    const scenes = [
      { title: '独处 · 想起某个人', body: main.key === 'W'
        ? '你反复回味那句「你做得真好」，因为它真的顶用。别嫌自己「就靠一句话」，那就是你的燃料。'
        : main.key === 'A'
          ? '你想起的不是对方说了什么，是他替你扛的那件事。语言在你这里是装饰，行动才是正文。'
          : '你想起的是那个同频在场的瞬间——安静、不用说话、注意力完整。' },
      { title: '关系 · 最近的错位', body: `最近一次「明明有爱却没接住」，多半是频道错位：你在发「${CH[main.key]}」，对方在发「${CH[weakest.key]}」。先对频道再谈爱，别急着判定「他不爱我」。` },
      { title: '压力 · 情绪低谷', body: main.key === 'P'
        ? '情绪低谷时你最需要的是一个真实的拥抱，不是道理也不是建议。先被接住，再被开导。'
        : main.key === 'W'
          ? '低谷时你需要的不是陪伴时长，是一句具体的肯定——「你已经扛了很久了」比「我在」顶用。'
          : '低谷时你要的是有人真的上手，把最沉的那件事接过去半格，你才缓得过来。' }
    ];

    const gift = main.score >= 60
      ? `主频道「${CH[main.key]}」满格：你的爱意发送方式清晰，伴侣学一次就能接住。`
      : `你的频谱配比诚实——知道自己发什么、也看得懂对方发什么，这种双向翻译能力是关系里最稀缺的。`;

    const bug = weakest.score < 35
      ? `隐秘内耗：「${CH[weakest.key]}」对你近乎无效，于是你怀疑「是不是我不懂爱」——不是不懂，是这个频道本来就不通，别用它审判自己。`
      : '隐秘内耗：把「他没按我的频道发」记成「他不爱我」，频道错位被误读成感情问题。';

    const advice = main.key === 'W'
      ? '今日微行动：今天对一个重要的人说一句具体的肯定，别用「挺好的」，要带细节。'
      : main.key === 'A'
        ? '今日微行动：今天替一个人做一件他一直拖着的具体小事，不声张。'
        : '今日微行动：今天留一段不碰手机的「同频在场」时间，哪怕只有十分钟。';

    return {
      key: CH[main.key],
      avatarKey: 'love-spectrum',
      kicker: 'LOVE SPECTRUM · 5 频道',
      name: '「' + CH[main.key] + '」高频接收器',
      quote: '爱没有缺席，只是频道没对上。先对频道，再谈爱。',
      tags: ['主频道 ' + CH[main.key], '副频道 ' + CH[sub.key], '最钝 ' + CH[weakest.key], '双人对比王牌'],
      tension,
      scenes,
      gift,
      bug,
      advice
    };
  }
});
