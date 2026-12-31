/**
 * 测不准研究所 · 你的古人分身 × 动漫剧本（扩容版 15 题）
 * 维度：谋略 STR / 洒脱 FRE / 热血 FIR / 共情 EMP / 好奇 CUR
 * 轻娱乐向：算出古人分身 + 一集专属动漫剧本
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'ancient-alter',
  title: '你的古人分身 × 动漫剧本',
  channel: '社交破冰',
  domain: '轻娱乐',
  featured: true,
  summary: '纯娱乐向：5 维性格配比算出你的「古人分身」和一集专属动漫剧本。适合发群里对暗号，认真就输了。',
  guideIntro: '把性格拆成五味药引——谋略、洒脱、热血、共情、好奇——配比不同，撞上的古人就不同。苏轼的洒脱、诸葛亮的谋略、李白的狂，它们不是历史结论，是性格的另一种写法。测完你会拿到一个古人分身和一集只属于你的动漫剧本。',
  guideTip: '娱乐向量表，没有对错。想拿高分就全选最像你的，别选最酷的。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '5 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '15 题完整配比 · 3 分钟' }
  ],
  dims: [
    { key: 'STR', name: '谋略值', short: '谋略', leftLabel: '直来直去', rightLabel: '步步为营', bands: {
      veryHigh: '下棋先看三步，局外人的局你都看得到。',
      high: '谋定后动，动手前手里已经有两三个预案。',
      mid: '关键局会算，日常局懒得算。',
      low: '更愿意直球，弯弯绕绕让你失去耐心。',
      veryLow: '谋虑是别人的事，你只管当下这一步。' } },
    { key: 'FRE', name: '洒脱值', short: '洒脱', leftLabel: '规矩第一', rightLabel: '天地任行', bands: {
      veryHigh: '说走就走是你的常态，羁绊是选择不是必需。',
      high: '能随时抽身，不把身家押在任何一个局上。',
      mid: '想去哪儿会去，但会先把事收尾。',
      low: '责任把你拴住，洒脱只能在梦里发生。',
      veryLow: '一诺千金，答应的事就是一辈子的事。' } },
    { key: 'FIR', name: '热血值', short: '热血', leftLabel: '冷静旁观', rightLabel: '拔刀而起', bands: {
      veryHigh: '看到不平事你第一个冲，cool down 之后再想后果。',
      high: '关键时刻敢站出来，平时可以缩着。',
      mid: '热血看对象，认定的朋友才值得你冲。',
      low: '更习惯冷眼旁观，冲动前先过一遍利弊。',
      veryLow: '热血是年轻时的病，你早痊愈了。' } },
    { key: 'EMP', name: '共情值', short: '共情', leftLabel: '就事论事', rightLabel: '感同身受', bands: {
      veryHigh: '别人的难过你能接住一半，自己难过说出来给别人。',
      high: '共情是你的天线，氛围变化你先感知到。',
      mid: '共情看交情，熟人面前你柔软很多。',
      low: '就事论事，情绪是别人的功课。',
      veryLow: '共情天线常年关闭，只处理事实。' } },
    { key: 'CUR', name: '好奇值', short: '好奇', leftLabel: '已知安稳', rightLabel: '未知召唤', bands: {
      veryHigh: '没走过的路对你有魔法，未知比已知迷人。',
      high: '对没试过的东西有天然兴趣，愿意为它绕路。',
      mid: '好奇有预算，走太远就回不来了。',
      low: '已知的东西才安心，探索是冒险不是乐趣。',
      veryLow: '未知让你不安，你的世界需要边界清晰。' } }
  ],
  questions: [
    { dim: 'STR', text: '遇到棘手局面，我会下意识先想两步之后会怎样。' },
    { dim: 'STR', text: '我更喜欢直球，弯弯绕绕让我失去耐心。', reverse: true },
    { dim: 'STR', text: '动手之前我手里通常已经有两个预案。' },
    { dim: 'FRE', text: '说走就走是我的常态，羁绊是选择不是必需。' },
    { dim: 'FRE', text: '发现关系或事情不对劲，我能比较干脆地抽身。' },
    { dim: 'FRE', text: '答应的事就是一辈子的事，我很难抽身。', reverse: true },
    { dim: 'FIR', text: '看到不平事，我第一个冲，冷静之后再说后果。' },
    { dim: 'FIR', text: '关键时刻我敢站出来，平时可以缩着。' },
    { dim: 'FIR', text: '热血是年轻时的病，我基本痊愈了。', reverse: true },
    { dim: 'EMP', text: '别人的难过我能接住一半，自己难过倒说出来。' },
    { dim: 'EMP', text: '氛围一变我先感知到，共情是我的天线。' },
    { dim: 'EMP', text: '我习惯就事论事，情绪是别人的功课。', reverse: true },
    { dim: 'CUR', text: '没走过的路对我有魔法，未知比已知迷人。' },
    { dim: 'CUR', text: '对没试过的东西我天然有兴趣，愿意为它绕路。' },
    { dim: 'CUR', text: '未知让我不安，我需要确定感。', reverse: true },
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const top = sorted[0], second = sorted[1], last = sorted[sorted.length - 1];

    const FIGURES = {
      STR: { name: '诸葛亮', line: '运筹帷幄，算无遗策', scene: '空城计前夜，你摇扇对弈，把十万大军算进一局棋里' },
      FRE: { name: '苏轼', line: '一蓑烟雨任平生', scene: '贬谪路上你竹杖芒鞋，雨落下来你先笑了' },
      FIR: { name: '项羽', line: '拔山盖世', scene: '巨鹿城下你破釜沉舟，喊出来的那句话没人敢接' },
      EMP: { name: '白居易', line: '同是天涯沦落人', scene: '浔阳江头你听完琵琶，先问「你从前在哪座城」' },
      CUR: { name: '徐霞客', line: '专挑没路的地方走', scene: '你翻过没有名字的垭口，只为看一眼山那边' }
    };
    const figure = FIGURES[top.key];
    const subFigure = FIGURES[second.key];

    const tension = (() => {
      if (by.STR.score >= 65 && by.FIR.score < 40) return `谋略 ${by.STR.score}% 拉满，热血却只有 ${by.FIR.score}%——你看得穿所有局，却懒得亲自下场，最大的反差是「什么都懂，什么都不上」。`;
      if (by.FRE.score >= 65 && by.EMP.score < 40) return `洒脱 ${by.FRE.score}% 很足，共情却只有 ${by.EMP.score}%——你抽身很快，但有些人记住了你抽身的样子，你没给他们留话。`;
      if (by.CUR.score >= 65 && by.STR.score < 40) return `好奇 ${by.CUR.score}% 满格，谋略却只有 ${by.STR.score}%——你为未知绕了无数路，却从没算过哪条路能绕回来。`;
      return `配方是「${top.short}」（${top.score}%）打底、「${second.short}」（${second.score}%）做副属性，最反差的是「${last.short}」（${last.score}%）。你的古人分身不是历史，是你自己换了个朝代活了一次。`;
    })();

    const episodes = [
      { title: '第一集 · 开场', body: `${figure.name}式开场：你在 ${figure.scene}。镜头推近，你回头看了一眼来路，然后笑了——那笑里没有犹豫。` },
      { title: '第二集 · 反转', body: `${subFigure.name}式反转：正当所有人以为你按剧本走时，你改了主意。副属性 ${subFigure.line}，这一集全靠它翻盘。` },
      { title: '第三集 · 彩蛋', body: `反差彩蛋：全片最「不像你」的一幕其实是你的底色——${last.short}只有 ${last.score}%，但正因为它低，这一集才有人味儿。` }
    ];

    return {
      key: figure.name,
      avatarKey: 'ancient-alter',
      kicker: 'ANCIENT ALTER · 古人分身',
      name: figure.name + ' · ' + figure.line,
      quote: '你不是历史书里的谁，你是换个朝代活了一次的自己。',
      tags: [figure.name, '主属性 ' + top.short + ' ' + top.score, '副属性 ' + second.short, '反差 ' + last.short + ' ' + last.score],
      tension,
      scenes: episodes,
      gift: `你的分身自带「${figure.line}」的松弛感——懂你的人一眼认出来，不用解释。`,
      bug: last.score < 35 ? `隐秘内耗：你把「${last.short}低」当成黑历史，其实那正是别人跟你相处时的安全感来源。` : '隐秘内耗：你把分身当人设玩，玩着玩着忘了自己也可以不按配比活。',
      advice: `今日微行动：把「${figure.name}的一句话」发给一个朋友，配上你的第一集开场，看看谁接得住。`
    };
  }
});
