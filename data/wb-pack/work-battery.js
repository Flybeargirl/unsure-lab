/**
 * 测不准研究所 · 工位电量与职场象限（扩容版 15 题）
 * 维度：推进力 DRV / 情绪电量 PWR / 自主需求 AUT / 协作温度 WARM / 抗打断力 FOC
 * 输出：二维象限坐标 x（推进力）× y（电量），四象限命名
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'work-battery',
  title: '工位电量与职场象限',
  channel: '职场成长',
  domain: '自我认知',
  featured: true,
  summary: '用「推进力 × 情绪电量」看清你现在是满电冲刺、稳电续航，还是该给自己排一次充电。',
  guideIntro: '职场倦怠研究里有个共识：累不等于没电，没电也不一定累。推进力和情绪电量是两回事——有人冲得很猛但心里发空，有人不紧不慢却电量满格。这份量表把两件事分开量，再叠加自主感、协作温度与专注抗打断，看清你的职场供电结构。',
  guideTip: '按最近一个月的工作状态作答，别按理想中的自己。分数没有好坏，只是告诉你电从哪来、往哪漏。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '5 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '15 题完整读数 · 3 分钟' }
  ],
  dims: [
    { key: 'DRV', name: '推进力', short: '推进力', leftLabel: '被动接活', rightLabel: '主动开跑', bands: {
      veryHigh: '不等安排，自己找事做，闲下来反而难受。',
      high: '有明确目标就自带燃料，推进节奏自己说了算。',
      mid: '有人催就动，目标清楚也能自己跑一阵。',
      low: '更习惯被推着走，启动成本高，但一旦跑起来不慢。',
      veryLow: '几乎没有自驱启动，布置什么做什么，做完就停。' } },
    { key: 'PWR', name: '情绪电量', short: '电量', leftLabel: '容易耗空', rightLabel: '回血很快', bands: {
      veryHigh: '高压也能稳住，负面情绪来得快去得也快。',
      high: '有自己的回血方式，下班后能把自己充满。',
      mid: '电量随工作量波动，忙过一阵需要缓几天。',
      low: '一天下来明显见底，周末也未必回得满。',
      veryLow: '长期处于低电量状态，小事也消耗，情绪像漏水的桶。' } },
    { key: 'AUT', name: '自主需求', short: '自主度', leftLabel: '听安排更省心', rightLabel: '必须自己说了算', bands: {
      veryHigh: '被微观管理会窒息，流程越自由产出越好。',
      high: '需要掌控节奏与方法，被盯着做会别扭。',
      mid: '大方向自己定，细节上可以配合协作。',
      low: '给清标准照着做就安心，自由度高反而不踏实。',
      veryLow: '明确指令让你最舒服，自主决策是负担不是自由。' } },
    { key: 'WARM', name: '协作温度', short: '协作感', leftLabel: '独自更高效', rightLabel: '热闹氛围更来电', bands: {
      veryHigh: '团队氛围是你最大的能量来源，人散了就没劲。',
      high: '有人同行就走得快，冷冰冰的项目组让你提不起神。',
      mid: '独来独往和扎堆都行，看项目性质切换。',
      low: '安静独处理想，人多反而消耗，协作成本高于收益。',
      veryLow: '社交是纯支出，封闭工位加耳机就是你的充电桩。' } },
    { key: 'FOC', name: '抗打断力', short: '专注力', leftLabel: '被打断就散', rightLabel: '切换自如', bands: {
      veryHigh: '随时切换任务不掉链子，消息轰炸也压得住节奏。',
      high: '被打断能快速归位，深度工作与浅层切换都稳。',
      mid: '专注被打断要几分钟才能接回来，可以忍但不享受。',
      low: '一次打断毁半段思路，碎片时间做不了深度活。',
      veryLow: '需要大块不被打扰的时间，否则产出质量直线下降。' } }
  ],
  questions: [
    { dim: 'DRV', text: '没人安排的时候，我也会主动找事推进，不动反而难受。' },
    { dim: 'DRV', text: '我习惯等任务下来再动手，自己开跑的情况不多。', reverse: true },
    { dim: 'DRV', text: '有明确目标时我自带燃料，不用别人催。' },
    { dim: 'PWR', text: '忙完一天，我还能有电继续做自己的事。' },
    { dim: 'PWR', text: '负面情绪来了，我能很快消化掉，不在心里过夜。' },
    { dim: 'PWR', text: '下班后我常常整个人被掏空，周末都缓不过来。', reverse: true },
    { dim: 'AUT', text: '被微观管理盯着做，我会明显别扭甚至抵触。' },
    { dim: 'AUT', text: '节奏和方法必须自己说了算，被安排会失去动力。' },
    { dim: 'AUT', text: '标准给清楚、照着做就安心，自由度高反而不踏实。', reverse: true },
    { dim: 'WARM', text: '团队氛围好时我干得起劲，人一散就没劲了。' },
    { dim: 'WARM', text: '独处理想，人多反而消耗，协作对我成本很高。', reverse: true },
    { dim: 'WARM', text: '有人同行我就走得快，冷冰冰的项目组让我提不起神。' },
    { dim: 'FOC', text: '被打断后我能很快把思路接回来，不影响节奏。' },
    { dim: 'FOC', text: '我需要大块不被打扰的时间，否则产出质量明显下降。', reverse: true },
    { dim: 'FOC', text: '随时切换任务我也能不掉链子，消息轰炸压得住。' }
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const drv = by.DRV.score, pwr = by.PWR.score;
    const quad = drv >= 50 && pwr >= 50 ? { x: drv, y: pwr, label: '满电冲刺区', tone: '推进力与电量双高，适合啃硬骨头，但记得留出回血间隙。' }
      : drv >= 50 ? { x: drv, y: pwr, label: '高燃预警区', tone: '跑得猛但电量见底，先补电再谈冲刺，别硬扛。' }
      : pwr >= 50 ? { x: drv, y: pwr, label: '稳电续航区', tone: '电量稳但启动慢，适合把目标拆小、把启动仪式做足。' }
      : { x: drv, y: pwr, label: '充电待机区', tone: '推进与电量双低，先休整再谈产出，别用自责逼自己开机。' };

    const sorted = [...dimScores].sort((a, b) => Math.abs(b.score - 50) - Math.abs(a.score - 50));
    const strongest = sorted[0], weakest = sorted[sorted.length - 1];

    const tension = (() => {
      if (drv >= 60 && pwr < 40) return `推进力 ${drv}% 但电量只有 ${pwr}%——发动机很猛，油箱见底。你最容易在「想冲」和「没电」之间反复横跳，表现为白天热血晚上断电。`;
      if (drv < 40 && pwr >= 60) return `电量 ${pwr}% 很足，推进力却只有 ${drv}%——不是没劲，是点火系统慢。你常把精力花在犹豫「要不要做」而不是「怎么做」。`;
      if (by.AUT.score >= 65 && by.WARM.score < 40) return `自主需求 ${by.AUT.score}% 很高，协作温度却只有 ${by.WARM.score}%——你想要掌控又怕孤军奋战，结果既不肯放权又不信任队友。`;
      if (by.FOC.score >= 65 && by.PWR.score < 45) return `抗打断 ${by.FOC.score}% 很强，电量 ${by.PWR.score}% 却撑不住——你切换得再顺，也架不住整块时间被切碎。`;
      return `最有辨识度的是「${strongest.name}」（${strongest.score}%），最松的是「${weakest.name}」（${weakest.score}%）。你的职场供电结构不均匀，靠最强项喂最弱项，迟早要还。`;
    })();

    const scenes = [
      { title: '独处 · 工位', body: quad.label === '充电待机区'
        ? '下午四点你开始机械回复消息，其实是电量报警。试试在桌上放一件与项目无关的小事，把「回血」当成日程而不是奖励。'
        : quad.label === '高燃预警区'
          ? '连续冲刺三天后你会在第四天崩掉，不是懒，是油箱见底。把今天最后一小时留给收尾而不是开新坑。'
          : '工位上你状态在线，但别把「随时待命」当敬业——留一段真正属于自己的时间，电量才涨得回来。' },
      { title: '关系 · 团队', body: by.WARM.score >= 60
        ? '你的协作温度高，同事一句认可能顶半格电。但也别把「氛围」当唯一燃料来源，团建散场后的空落感是真实成本。'
        : '你独处理想，开会时话少不代表没想法。试试只在一对一里输出，你会发现自己比想象中投入得多。' },
      { title: '压力 · 截止日', body: by.FOC.score >= 60
        ? '截止日前你切换任务很顺，但「顺」不等于「深」。留一段不碰消息的深度时间，你会少很多返工。'
        : '截止日前你最怕被打断，消息轰炸会毁掉整段思路。跟协作方提前说好「几点前不回消息」，比硬扛有效。' }
    ];

    const gift = drv >= 60
      ? '推进力满格：目标一旦立起来，你就是团队里那个不用催的发动机。'
      : pwr >= 60
        ? '情绪回血快：高压环境里你不容易陷进去，是团队里天然的稳定器。'
        : by.AUT.score >= 60
          ? '自主需求清晰：你知道什么状态下产出最好，这本身就是稀缺的职场自我管理能力。'
          : '你对自己职场供电结构诚实，知道何时该冲、何时该充，比盲目努力的人走得远。';

    const bug = pwr < 40
      ? '隐秘内耗：电量长期低位却还在硬撑，把「休息」当成偷懒，情绪成本最后会连本带利讨回来。'
      : drv < 40
        ? '隐秘内耗：启动慢被自己误读成「懒」，其实你缺的是把目标拆到「第一步很小」的方法。'
        : by.AUT.score >= 60 && by.WARM.score < 45
          ? '隐秘内耗：要掌控又不肯放权，结果自己累、队友也猜不透你想要什么。'
          : '隐秘内耗：把「今天没推进」记成失败，哪怕推进的是别的事，也照样自责。';

    const advice = quad.label === '充电待机区'
      ? '今日微行动：把明天第一个任务换成「只做十分钟」，启动成本降到最低。'
      : quad.label === '高燃预警区'
        ? '今日微行动：今晚提前定好明天的回血动作（一顿好饭或一段散步），别等没电再找。'
        : '今日微行动：给今天留 30 分钟「不产出」时间，把电量当资产管理而不是奢侈品。';

    return {
      key: quad.label,
      avatarKey: 'work-battery',
      kicker: 'WORK BATTERY · ' + quad.label,
      name: quad.label,
      quote: '看清你的职场供电结构，比逼自己「更自律」有用得多。',
      tags: [quad.label, '推进力 ' + drv, '电量 ' + pwr, '自主 ' + by.AUT.score + ' / 协作 ' + by.WARM.score],
      tension,
      scenes,
      gift,
      bug,
      advice,
      quadrant: quad
    };
  }
});
