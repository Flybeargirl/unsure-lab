/**
 * 测不准研究所 · 高敏感人群（HSP）感官与情绪雷达（16 题）
 * 基于 Elaine Aron 高敏感特质框架：深度加工 DEEP / 过度刺激 STIM / 情绪反应 EMOT / 共情觉察 EMPH
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'hsp-sensory',
  title: '高敏感人群（HSP）感官与情绪雷达',
  channel: '深度人格',
  domain: '自我认知',
  featured: true,
  summary: '基于高敏感特质研究的 16 题自评：你是「天线多的人」，还是「天线少但调得准的人」？看清你的感官与情绪处理方式。',
  guideIntro: '高敏感不是病，是一种天生的神经系统处理方式——约每五个人里就有一个。这份量表基于高敏感特质研究，从深度加工、过度刺激、情绪反应、共情觉察四条线量你。不是给你贴「玻璃心」标签，是帮你认出自己的天线到底有多灵。',
  guideTip: '敏感不是缺点，但不知道自己在敏感，会把它误读成矫情。按真实反应作答，别按「我希望自己是什么样」作答。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '4 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 4, desc: '16 题完整雷达 · 3 分钟' }
  ],
  dims: [
    { key: 'DEEP', name: '深度加工', short: '深度加工', leftLabel: '浅层掠过', rightLabel: '反复咀嚼', bands: {
      veryHigh: '一句话能在心里过三遍，连标点都在替你说话。',
      high: '小事也会被你翻来覆去地想，细节逃不过你。',
      mid: '看场合深浅，关键的事想得深。',
      low: '信息过你一遍就完，很少回头再嚼。',
      veryLow: '浅层掠过是你的常态，深思熟虑留给别人。' } },
    { key: 'STIM', name: '过度刺激', short: '过度刺激', leftLabel: '扛得住', rightLabel: '容易过载', bands: {
      veryHigh: '嘈杂、拥挤、强光会迅速耗空你，回避是本能不是矫情。',
      high: '热闹两小时后你需要独处回充，社交电量小。',
      mid: '能扛，但久了会钝，回充一次能缓过来。',
      low: '环境刺激对你影响不大，嘈杂反而提神。',
      veryLow: '越热闹越来电，嘈杂是你的兴奋剂。' } },
    { key: 'EMOT', name: '情绪反应', short: '情绪反应', leftLabel: '波澜不惊', rightLabel: '感受很深', bands: {
      veryHigh: '别人的情绪你能秒接，自己难过时也藏不住。',
      high: '情绪来得快去得慢，一场好电影要缓半天。',
      mid: '有感受，但不至于被淹没。',
      low: '情绪开关偏稳，难过来得慢去得快。',
      veryLow: '情绪是你的低功耗模式，波动很小。' } },
    { key: 'EMPH', name: '共情觉察', short: '共情觉察', leftLabel: '察觉不到', rightLabel: '秒懂氛围', bands: {
      veryHigh: '别人没说出口的，你能从语气里读出来。',
      high: '氛围变化你先感知，团队里的「隐形气压计」。',
      mid: '对熟人敏感，对生人钝感。',
      low: '共情靠问不靠猜，直给比猜谜舒服。',
      veryLow: '情绪雷达常年待机，只处理事实和逻辑。' } }
  ],
  questions: [
    { dim: 'DEEP', text: '一句话会在我心里过三遍，连标点都在替我说话。' },
    { dim: 'DEEP', text: '小事也会被翻来覆去地想，细节逃不过我。' },
    { dim: 'DEEP', text: '信息过我一遍就完，我很少回头再嚼。', reverse: true },
    { dim: 'DEEP', text: '我习惯先看结论，过程是别人的功课。', reverse: true },
    { dim: 'STIM', text: '嘈杂、拥挤、强光会迅速耗空我，回避是本能。' },
    { dim: 'STIM', text: '热闹两小时后我需要独处回充，社交电量小。' },
    { dim: 'STIM', text: '越热闹越来电，嘈杂是我的兴奋剂。', reverse: true },
    { dim: 'STIM', text: '我能扛住长时间的环境刺激，久了钝一点而已。', reverse: true },
    { dim: 'EMOT', text: '别人的情绪我能秒接，自己难过也藏不住。' },
    { dim: 'EMOT', text: '情绪开关偏稳，难过来得慢去得快。', reverse: true },
    { dim: 'EMOT', text: '一场好电影或一首歌能让我缓半天。' },
    { dim: 'EMOT', text: '情绪是我低功耗模式，波动很小。', reverse: true },
    { dim: 'EMPH', text: '别人没说出口的，我能从小动作和语气里读出来。' },
    { dim: 'EMPH', text: '氛围一变我先感知到，我是团队里的隐形气压计。' },
    { dim: 'EMPH', text: '共情靠问不靠猜，直给比猜谜舒服。', reverse: true },
    { dim: 'EMPH', text: '对熟人我柔软很多，对生人我钝感得多。', reverse: true },
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => b.score - a.score);
    const top = sorted[0], bottom = sorted[sorted.length - 1];
    const avg = Math.round(dimScores.reduce((a, b) => a + b.score, 0) / dimScores.length);
    const hsp = avg >= 55;

    const tension = (() => {
      if (by.DEEP.score >= 65 && by.STIM.score >= 60) return `深度加工 ${by.DEEP.score}% 叠加过度刺激 ${by.STIM.score}%——你的天线又灵又费电，意思是「你感受得比谁都细，但世界按别人的音量播给你听」。`;
      if (by.EMOT.score >= 65 && by.EMPH.score < 45) return `情绪反应 ${by.EMOT.score}% 很高，共情觉察却只有 ${by.EMPH.score}%——你被自己的感受淹没时，反而读不准别人的，只有信号增强时才看得清。`;
      if (by.STIM.score >= 65 && by.EMOT.score < 40) return `过度刺激 ${by.STIM.score}% 拉满，情绪反应却只有 ${by.EMOT.score}%——你对环境敏感但情绪稳，是「安静的天线」，不是玻璃心。`;
      return `雷达最强的是「${top.short}」（${top.score}%），最钝的是「${bottom.short}」（${bottom.score}%）。你的天线不是全频的——知道哪根灵、哪根钝，比装成全频省电得多。`;
    })();

    const scenes = [
      { title: '独处 · 深夜复盘', body: by.DEEP.score >= 60
        ? '一句话能让你在心里过三遍，复盘到凌晨。别全怪自己「想太多」，深度加工是你处理世界的方式，给它一个出口（写下来）而不是硬压。'
        : '你不是深度加工型，凌晨的复盘多半是情绪在替你说话——先睡，明天再想。' },
      { title: '关系 · 被说「太敏感」', body: hsp
        ? '「你太敏感了」这句话对你格外扎心，因为说的人没看见你的天线在替所有人挡噪音。高敏感是特质不是缺陷，但你可以学着把「敏感」翻译成「我接收到了」。'
        : '别人说你敏感，多半是频道错位——你钝感的地方他们敏感，你敏感的地方他们钝感，先对频道。' },
      { title: '压力 · 人多场合', body: by.STIM.score >= 60
        ? '人多的场合你两小时就没电，不是社恐，是过载。提前给自己安排「中场退场」，比硬撑到散场体面得多。'
        : '压力对你更像「刺激」而不是「消耗」，人多反而提你的神——但也留意，别把「扛得住」用成「不需要休息」。' }
    ];

    const gift = hsp
      ? '高敏感雷达：你能察觉别人察觉不到的信号——氛围、微表情、没说出口的话，这是关系里最稀缺的预警能力。'
      : '钝感不是迟钝，是你把电量留给真正重要的事——你的稳定感是团队里最稀缺的压舱石。';

    const bug = by.STIM.score >= 60
      ? '隐秘内耗：把「需要回充」误读成「我不够强」，于是硬撑到崩溃——过载不是你的错，是环境音量开太大了。'
      : by.DEEP.score >= 60
        ? '隐秘内耗：把「想得深」误读成「我太矫情」，于是连表达都自我审查——深度加工是你的天赋，不是病。'
        : '隐秘内耗：把「感受不到」误读成「我冷漠」，其实你只是频道不同——先别急着给自己贴标签。';

    const advice = by.STIM.score >= 60
      ? '今日微行动：今天安排一段 20 分钟的「零刺激」独处，不带手机。'
      : by.DEEP.score >= 60
        ? '今日微行动：把心里反复嚼的那句话写下来，只写一遍，不回头改。'
        : '今日微行动：今天对一个重要的人直接说出感受，不猜、不绕。';

    return {
      key: hsp ? 'HSP 高敏感雷达' : '低敏稳定型',
      avatarKey: 'hsp-sensory',
      kicker: 'HSP RADAR · 16 题',
      name: (hsp ? '高敏感雷达' : '钝感稳定型') + ' · ' + top.short + top.score,
      quote: '敏感不是玻璃心，是天线。全频的不是人，是路由器。',
      tags: [hsp ? '高敏感' : '低敏', ...dimScores.map(d => d.short + ' ' + d.score)],
      tension,
      scenes,
      gift,
      bug,
      advice
    };
  }
});
