/**
 * 测不准研究所 · 原生家庭剧本与自我对话（扩容版 15 题）
 * 维度：被看见 SEE / 边界 BND / 情绪回应 EMO / 自主 AUT / 责任分担 SHR
 * 全部正向计分：分数越高代表这块越有余地
 */
window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];
window.UNSURE_QUIZZES.push({
  id: 'family-script',
  title: '原生家庭剧本与自我对话',
  channel: '家庭自我',
  domain: '自我认知',
  featured: true,
  summary: '温和地看看：长大过程中，你学会了哪些照顾自己的方式，哪些习惯到现在还在替你值班。',
  guideIntro: '家庭不是用来追责的，是用来认剧本的。这份量表不评家人，只看你从家里带走的那套「自动反应」——什么时候安心、什么时候紧绷、什么时候忍不住先道歉。五条线都量一遍，看看哪条线还在替你值班。',
  guideTip: '按「现在的我」作答，不是「小时候的我」。分数越高不代表家里越好，只代表你现在这块越有余地。',
  modes: [
    { key: 'light', name: '速测', perDim: 1, desc: '5 题 · 1 分钟' },
    { key: 'standard', name: '标准', perDim: 3, desc: '15 题完整觉察 · 3 分钟' }
  ],
  dims: [
    { key: 'SEE', name: '被看见的余地', short: '被看见', leftLabel: '懂事优先', rightLabel: '被看见优先', bands: {
      veryHigh: '你的存在本身就是被看见的理由，不用表现好才配。',
      high: '家里有空间让你表达，你知道怎么把心里话递出去。',
      mid: '能说，但要说对时候、找对人，递出去过几次。',
      low: '习惯先看脸色再开口，被看见是偶尔的运气。',
      veryLow: '从小学会「懂事」才是被看见的前提，表达是奢侈品。' } },
    { key: 'BND', name: '边界的清晰度', short: '边界感', leftLabel: '边界模糊', rightLabel: '边界清晰', bands: {
      veryHigh: '你的「不」说得很稳，家人也接得住。',
      high: '知道哪些是自己的事，边界立得住但不僵硬。',
      mid: '边界看场合立，家人一急就松口。',
      low: '别人一难受你就让步，边界靠别人自觉维护。',
      veryLow: '小时候的「懂事」练出来的边界感，几乎没有。' } },
    { key: 'EMO', name: '情绪被回应的经验', short: '情绪回应', leftLabel: '情绪别添乱', rightLabel: '情绪被接住', bands: {
      veryHigh: '难过时有人接住，你学会了也学会了给。',
      high: '情绪表达有出口，自己消化得也不慢。',
      mid: '能说，但对方接不接看运气，忍着也行。',
      low: '情绪表达早学会了「报喜」，难过自己消化。',
      veryLow: '从小学会「情绪别添乱」，哭是会惹麻烦的事。' } },
    { key: 'AUT', name: '自主选择的空间', short: '自主空间', leftLabel: '听安排', rightLabel: '自己选', bands: {
      veryHigh: '重要的事你有选择权，选错了也认。',
      high: '大方向上自己拿主意，细节可以商量。',
      mid: '能争取就争取，争取不到也能接受安排。',
      low: '习惯了被安排，主动选的时候反而不敢。',
      veryLow: '从小到大「听话」才安全，选择本身是负担。' } },
    { key: 'SHR', name: '责任的轻松度', short: '责任分担', leftLabel: '我兜底', rightLabel: '分担着来', bands: {
      veryHigh: '责任是按份分的，你不必一个人扛全部。',
      high: '知道哪些该自己扛，哪些可以求助。',
      mid: '该扛的扛，但偶尔也分不清哪是哪。',
      low: '习惯最后一个收尾，你的兜底别人默认。',
      veryLow: '从小就是「大人不在就你顶上」，兜底是你唯一会的事。' } }
  ],
  questions: [
    { dim: 'SEE', text: '在家里我有空间表达自己的想法，说出来会被听见。' },
    { dim: 'SEE', text: '我的存在本身就是被看见的理由，不用表现好才配。' },
    { dim: 'SEE', text: '我习惯先看脸色再开口，被看见对我更像偶尔的运气。', reverse: true },
    { dim: 'BND', text: '我的「不」说得很稳，家人也接得住。' },
    { dim: 'BND', text: '我知道哪些是自己的事，边界立得住但不僵硬。' },
    { dim: 'BND', text: '别人一难受我就让步，边界靠别人自觉维护。', reverse: true },
    { dim: 'EMO', text: '难过的时候有人接住我，我学会了自己也给别人接。' },
    { dim: 'EMO', text: '我能把心里话说出口，难过自己消化得也不慢。' },
    { dim: 'EMO', text: '我早学会了报喜不报忧，难过自己消化。', reverse: true },
    { dim: 'AUT', text: '重要的事我有选择权，选错了也认。' },
    { dim: 'AUT', text: '大方向上我自己拿主意，细节上可以和家里商量。' },
    { dim: 'AUT', text: '习惯了被安排，主动选的时候反而不敢。', reverse: true },
    { dim: 'SHR', text: '责任是按份分的，我不必一个人扛全部。' },
    { dim: 'SHR', text: '我知道哪些该自己扛，哪些可以求助。' },
    { dim: 'SHR', text: '我习惯最后一个收尾，我的兜底别人默认。', reverse: true },
  ],
  buildDeepReport: function (dimScores, helpers) {
    const by = {};
    dimScores.forEach(d => { by[d.key] = d; });
    const sorted = [...dimScores].sort((a, b) => a.score - b.score);
    const weakest = sorted[0], strongest = sorted[sorted.length - 1];

    const tension = (() => {
      if (by.EMO.score < 40 && by.EMO.score >= 0) {
        return `情绪回应经验只有 ${by.EMO.score}%——你学会了「情绪别添乱」，于是长大后连自己的难过都要先过一遍安检。最紧绷的不是家里，是你现在的自我安抚系统。`;
      }
      if (by.SHR.score < 40) {
        return `责任轻松度只有 ${by.SHR.score}%——兜底练得太熟了，熟到你在任何关系里都默认「我来收尾」。累的是你，被默认的是别人。`;
      }
      if (by.AUT.score < 40) {
        return `自主空间只有 ${by.AUT.score}%——「自己选」对你仍是负担，你把「不选」当成了安全，于是重要决定总在拖。`;
      }
      if (by.EMO.score >= 65 && by.BND.score < 45) {
        return `情绪回应 ${by.EMO.score}% 很足，边界清晰度却只有 ${by.BND.score}%——你接得住别人的情绪，却接不住别人的「不」，共情成了你越界的通行证。`;
      }
      return `最紧的一条线是「${weakest.name}」（${weakest.score}%），最有余地的是「${strongest.name}」（${strongest.score}%）。你从家里带走的剧本不是好坏，是配比——知道配比，才知道该在哪松绑。`;
    })();

    const scenes = [
      { title: '独处 · 深夜', body: by.EMO.score < 45
        ? '深夜难过时你第一反应不是找人，是先把情绪按下去再处理。别问为什么，先承认「我现在就是难过」，这一句就够松绑。'
        : '深夜你能自己接住自己，这是家里给你的底子。别嫌它慢，它是你情绪系统的原生备份。' },
      { title: '关系 · 家人来电', body: by.BND.score < 45
        ? '家人一开口提要求，你的边界就先松了半个身位。试试在答应前停三秒，只说一句「我看看」，把决定权拿回来半格。'
        : '你的边界立得稳，家人也接得住——但留意别把「边界清晰」用成「提前筑墙」，亲密需要留一条缝。' },
      { title: '压力 · 责任堆上来', body: by.SHR.score < 45
        ? '压力一来你自动进入兜底模式，别人的事也往自己肩上揽。压力情境下先问一句「这本来该谁扛」，再伸手。'
        : '压力情境下你知道哪些该扛哪些该分，这是你从家里带出来的稀缺能力。留意别把「我能扛」用成「只能我扛」。' }
    ];

    const gift = by.EMO.score >= 65
      ? '情绪接得住人：你共情别人时像在自己家里一样自然，这是关系里最稀缺的稳定器。'
      : by.SHR.score >= 65
        ? '责任分得清：你知道哪些该自己扛、哪些可以求助，这让你在关系里既不委屈也不越界。'
        : by.AUT.score >= 65
          ? '自主空间真实存在：你敢选、敢错、敢认，这是很多人羡慕却没练出来的底气。'
          : '你能诚实说出「我这条线还紧着」——觉察本身就是松绑的第一步。';

    const bug = by.EMO.score < 40
      ? '隐秘内耗：把「别添乱」带进所有关系，难过了也先问「我配难过吗」，情绪成本越积越厚。'
      : by.SHR.score < 40
        ? '隐秘内耗：兜底成了身份认同，不兜底你就不知道自己是谁，于是越扛越重。'
        : by.AUT.score < 40
          ? '隐秘内耗：把「不选」当安全，结果重要决定一直悬着，悬着本身最消耗。'
          : '隐秘内耗：把家里的一条紧线当成「我本来就这样」，其实那只是剧本，不是天性。';

    const advice = by.EMO.score < 45
      ? '今日微行动：睡前允许自己有一句「今天我其实有点难过」，只说不分析。'
      : by.SHR.score < 45
        ? '今日微行动：今天有一件别人的事，只给建议不接手收尾。'
        : '今日微行动：今天把一个拖着的决定，写下两个选项，选一个。';

    return {
      key: '剧本松绑度 ' + by.EMO.score,
      avatarKey: 'family-script',
      kicker: 'FAMILY SCRIPT · 温和觉察',
      name: weakest.name + ' · 最紧的一条线',
      quote: '家里给的不是判决，是剧本。剧本可以改，改的第一步是看见它。',
      tags: [...dimScores.map(d => d.short + ' ' + d.score), '非临床觉察'],
      tension,
      scenes,
      gift,
      bug,
      advice
    };
  }
});
