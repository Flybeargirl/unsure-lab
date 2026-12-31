/**
 * 测不准研究所 · 你的主义成分光谱（扩容版 15 题）
 * 维度：个人×集体 IND / 自由×秩序 ORD / 守成×革新 CHG / 过程×结果 RES / 实际×理想 IDEA
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'values-spectrum',
  title: '你的主义成分光谱',
  channel: '观念思维',
  domain: '自我认知',
  featured: true,
  summary: '5 条连续光谱看你在「个人与集体、秩序与自由、守成与革新」之间到底站在哪儿。不是非此即彼的站队，而是配比。',
  guideIntro: '价值观研究里，稳定的不是「你选了哪边」，而是你各条光谱上的配比。同一句「自由」，有人指的是不被管，有人指的是能折腾。这份量表量五条光谱的配比，帮你看清自己观点的配方，而不是又一个站队标签。',
  guideTip: '遇到两可的题，选你「真做得到的那边」，不是「听起来更好听的那边」。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '5 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '15 题完整配比 · 3 分钟' }
  ],
  dims: [
    { key: 'IND', name: '个人 × 集体', short: '个人/集体', leftLabel: '集体优先', rightLabel: '个人优先', bands: {
      veryHigh: '集体叙事让你不适，先问「这对我意味着什么」。',
      high: '个人边界清晰，合作是手段不是归宿。',
      mid: '看场合切换，小组里集体、大事上个人。',
      low: '习惯先想团队再想自己，集体荣誉感真实存在。',
      veryLow: '集体高于一切，牺牲个人感受是默认选项。' } },
    { key: 'ORD', name: '自由 × 秩序', short: '自由/秩序', leftLabel: '秩序优先', rightLabel: '自由优先', bands: {
      veryHigh: '规则让你窒息，你信临场判断多于流程。',
      high: '流程是参考不是法律，例外比条文更吸引你。',
      mid: '大框架守规矩，小事上享受灵活。',
      low: '没有流程就没有安全感，规则是保护不是束缚。',
      veryLow: '一切按章办事，混乱让你生理性不适。' } },
    { key: 'CHG', name: '守成 × 革新', short: '守成/革新', leftLabel: '守成优先', rightLabel: '革新优先', bands: {
      veryHigh: '旧的不去新的不来，折腾本身让你兴奋。',
      high: '新方案哪怕不完美也值得试，稳妥是下策。',
      mid: '看收益说话，收益明确就换，不明确就守。',
      low: '先验证再推广，跑通的老办法更可靠。',
      veryLow: '稳定压倒一切，变革成本永远大于收益。' } },
    { key: 'RES', name: '过程 × 结果', short: '过程/结果', leftLabel: '结果优先', rightLabel: '过程优先', bands: {
      veryHigh: '只要结果，过程里的委屈和磨损都是学费。',
      high: '结果导向，效率比体验重要。',
      mid: '结果要交，过程体验决定你干不干。',
      low: '过程里的人才味和成长，比成绩单更打动你。',
      veryLow: '过程本身就是意义，没结果的探索也值。' } },
    { key: 'IDEA', name: '实际 × 理想', short: '实际/理想', leftLabel: '实际优先', rightLabel: '理想优先', bands: {
      veryHigh: '先算账再谈情怀，落地是唯一标准。',
      high: '现实约束优先，理想要能落地才算数。',
      mid: '理想定方向，实际定路线，两条腿走路。',
      low: '相信事情本该更好，先立靶再谈射程。',
      veryLow: '理想高于一切，为信念吃苦不叫苦。' } }
  ],
  questions: [
    { dim: 'IND', text: '集体利益和个人感受冲突时，我通常先顾集体。', reverse: true },
    { dim: 'IND', text: '团队荣誉感对我有真实分量，我愿意为集体让一步。', reverse: true },
    { dim: 'IND', text: '我习惯先问「这对我意味着什么」，再谈它对团队有什么用。' },
    { dim: 'ORD', text: '没有流程我就没安全感，规则是保护不是束缚。', reverse: true },
    { dim: 'ORD', text: '流程是参考不是法律，例外比条文更吸引我。' },
    { dim: 'ORD', text: '规则让我窒息，我更信临场判断。', reverse: true },
    { dim: 'CHG', text: '旧办法跑通了就别折腾，变革成本永远大于收益。', reverse: true },
    { dim: 'CHG', text: '新方案哪怕不完美也值得试，稳妥是下策。' },
    { dim: 'CHG', text: '我享受折腾本身，哪怕最后回到原点。' },
    { dim: 'RES', text: '结果要交，过程里的委屈都是学费。', reverse: true },
    { dim: 'RES', text: '过程里的人和成长，比成绩单更打动我。' },
    { dim: 'RES', text: '我只看结果，过程体验对我不重要。', reverse: true },
    { dim: 'IDEA', text: '现实约束优先，理想要能落地才算数。', reverse: true },
    { dim: 'IDEA', text: '我先算账再谈情怀，落地是唯一标准。', reverse: true },
    { dim: 'IDEA', text: '我信事情本该更好，先立靶再谈射程。' }
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const top = sorted[0], bottom = sorted[sorted.length - 1];
    const sides = {
      IND: { hi: '个人优先', lo: '集体优先' },
      ORD: { hi: '自由优先', lo: '秩序优先' },
      CHG: { hi: '革新优先', lo: '守成优先' },
      RES: { hi: '过程优先', lo: '结果优先' },
      IDEA: { hi: '理想优先', lo: '实际优先' }
    };
    const topName = sides[top.key].hi, lowName = sides[bottom.key].lo;
    const midDims = sorted.slice(1, -1);

    const tension = (() => {
      if (by.IND.score >= 65 && by.ORD.score < 40) return `个人优先 ${by.IND.score}% 撞上秩序优先 ${by.ORD.score}%——你既要自由又不肯承担自由的成本，最容易在「我不管别人怎么想」和「怎么没人配合我」之间来回横跳。`;
      if (by.CHG.score >= 65 && by.RES.score < 40) return `革新优先 ${by.CHG.score}% 但结果优先只有 ${by.RES.score}%——你爱折腾却受不了折腾的账单，方案做了一半就急着要产出。`;
      if (by.IDEA.score >= 65 && by.RES.score < 40) return `理想优先 ${by.IDEA.score}% 但结果优先只有 ${by.RES.score}%——你信「本该更好」，可现实一反馈就泄气，缺的是把理想翻译成第一步的能力。`;
      if (by.RES.score >= 65 && by.IND.score < 40) return `过程优先 ${by.RES.score}% 撞上集体优先 ${by.IND.score}%——你想要体验感，却总在关系里先让步，最后体验没捞着也让步让得心不甘。`;
      return `配方最突出的是「${topName}」（${top.score}%），最弱的是「${lowName}」（${bottom.score}%）。你的观点不是站队，是配比——看懂配比，才知道为什么你和某些人聊不到一块。`;
    })();

    const scenes = [
      { title: '独处 · 刷到观点之争', body: top.key === 'IND'
        ? '看到集体叙事你会本能先问「这跟我有什么关系」。这不是冷漠，是你保护自己的方式；但也留意，你可能在关系里漏掉了「被需要」的满足。'
        : '看到个人主义段子你会心一笑，但心里某个角落其实羡慕那种「为集体让一步」的笃定。两边的拉扯你都懂，别只认一边。' },
      { title: '关系 · 聊不来的朋友', body: `最可能聊不到的是「${lowName}」这端的人——你不是观点不同，是配方不同。${top.key === 'RES' ? '他讲结果你听过程，他讲效率你听体验。' : '他讲过程你听结果，他讲体验你听交付。'}先承认配方不同，再谈谁对谁错。` },
      { title: '压力 · 被要求改变立场', body: by.ORD.score >= 60
        ? '别人要求你「按规矩来」时你的身体先抗议。压力情境下你的自由光谱会绷得更紧——提前跟对方说明「流程我可以配合，别碰我的判断」，比事后硬顶有效。'
        : '被安排「创新」时你反而发怵，你的天花板在秩序不在想象。压力情境下守住你的老办法，比硬撑新玩法产出更稳。' }
    ];

    const gift = by.RES.score >= 60
      ? '过程敏感：你能看见别人只盯着结果时漏掉的东西——团队士气、体验损耗、长期损耗。'
      : by.CHG.score >= 60
        ? '革新嗅觉：新方案哪怕不完美你也能看见它的机会，这是组织里最稀缺的前置能力。'
        : by.ORD.score >= 60
          ? '秩序直觉：你知道什么该守、什么该破，团队里那种「乱中有稳」的感觉多半是你给的。'
          : '你的光谱配比诚实——知道自己站在哪儿，比假装站中间的人更可靠。';

    const bug = by.RES.score < 40
      ? '隐秘内耗：把过程里的委屈全记成「没结果」，最后连自己为什么累都说不清。'
      : by.IND.score < 40
        ? '隐秘内耗：总在关系里先让步，把「被需要」当存在证明，让完了又觉得亏。'
        : by.IDEA.score >= 65 && by.RES.score < 45
          ? '隐秘内耗：理想立得太高，现实一反馈就全盘泄气，然后自我怀疑。'
          : '隐秘内耗：把「聊不到一块」理解成对方有问题，其实是配方不同——先看清自己的配比。';

    const advice = by.RES.score < 40
      ? '今日微行动：今天把一件事的过程写下来（三行就够），只记录不评价。'
      : by.CHG.score >= 60
        ? '今日微行动：把正在折腾的事写一个「最小可验证版本」，明天只跑那一版。'
        : '今日微行动：找一条你「聊不到」的观点，只问对方一句「你为什么这么看」，不反驳。';

    return {
      key: topName + ' × ' + lowName,
      avatarKey: 'values-spectrum',
      kicker: 'VALUES SPECTRUM · 5 维配比',
      name: topName + ' × ' + lowName,
      quote: '你不是站队，你是配比。看懂配比，才看懂自己为什么和某些人聊不到一块。',
      tags: [topName, lowName, ...midDims.map(d => d.short + ' ' + d.score)],
      tension,
      scenes,
      gift,
      bug,
      advice
    };
  }
});
