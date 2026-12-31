/**
 * UNSURE LAB 4.0 · MBTI 专项矩阵（深度标准版 30题 + 极速版 15题 + 好友盲评版 8题）
 */
(function () {
  window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];

  const MBTI_DIMS = [
    { name: '能量流向 (E/I)', short: '外向 E', leftLabel: '独处充能 I', rightLabel: '社交共振 E',
      bands: ['深度内倾，独处是你最核心的充电方式', '偏内倾，只对少数高同频的人敞开', '双栖平衡，看场域自由切换社交电量', '偏外倾，与人碰撞想法会让你越聊越亮', '高浓度外倾，人群和互动是你的天然燃料'] },
    { name: '信息感知 (S/N)', short: '直觉 N', leftLabel: '实感当下 S', rightLabel: '直觉远景 N',
      bands: ['高度实感，信赖亲眼所见与可验证的细节', '偏实感，重视经验规律与脚踏实地', '实感与直觉兼备，既能落地也能看远', '偏直觉，习惯在碎片里抓隐藏模式与可能', '强直觉型，大脑永远在推演未来的分支与隐喻'] },
    { name: '决策重心 (T/F)', short: '情感 F', leftLabel: '逻辑原则 T', rightLabel: '共情价值 F',
      bands: ['高度逻辑主导，真相与一致性高于情绪', '偏理性思考，会先拆解结构再照顾感受', '理智与温度平衡，兼顾公平与人情', '偏共情价值，敏锐捕捉关系里的微妙气氛', '高浓度情感主导，真实与善意是你最重要的标尺'] },
    { name: '生活节奏 (J/P)', short: '探索 P', leftLabel: '秩序笃定 J', rightLabel: '弹性探索 P',
      bands: ['强秩序掌控，清晰的计划表让你极度安心', '偏规划型，喜欢把关键节点提前定下来', '收放自如，大事有边界小事留弹性', '偏探索型，保留选项比过早定案更让你自在', '高度随性探索，灵感和临场应变才是你的主场'] },
    { name: '情绪底座 (T/A)', short: '笃定 A', leftLabel: '敏感精进 -T', rightLabel: '松弛笃定 -A',
      bands: ['高度敏感自省，对细节与评价格外警觉', '偏敏锐反思，常在复盘中追求更优解', '张弛有度，偶尔波动但能较快自我安抚', '偏松弛笃定，不易被外界噪音轻易动摇', '内核极稳，面对不确定性依然从容自洽'] }
  ];

  const PROFILES = {
    INTP: { name: '原理拆解师', stack: 'Ti · Ne · Si · Fe', quote: '世界是一套待逆向工程的精密谜题，而你只对真正的底层逻辑感兴趣。', tags: ['第一性原理', '高密度思考', '温和抽离'], artifact: ['黄铜望远镜', '🔭'] },
    INTJ: { name: '棋局建筑师', stack: 'Ni · Te · Fi · Se', quote: '你习惯在别人还在争论第一步时，已经在心里推演完了终局。', tags: ['战略远见', '极简高效', '内核笃定'], artifact: ['星盘棋子', '♟️'] },
    INFP: { name: '微光造梦者', stack: 'Fi · Ne · Si · Te', quote: '你用极轻柔的方式保护着内心一座永不妥协的理想国。', tags: ['深层共情', '理想主义', '情绪诗人'], artifact: ['弯月微灯', '🌙'] },
    INFJ: { name: '深海提灯人', stack: 'Ni · Fe · Ti · Se', quote: '你能听见别人没说出口的弦外之音，却很少把自己的疲惫摊开。', tags: ['穿透洞察', '温柔克制', '精神共鸣'], artifact: ['深海玻璃灯', '🏮'] },
    ENTP: { name: '边界破壁者', stack: 'Ne · Ti · Fe · Si', quote: '规则是用来被重新提问的，你的快乐来自把看似无关的点连成闪电。', tags: ['思维火花', '鬼才辩手', '反套路'], artifact: ['灵感棱镜', '⚡'] },
    ENFP: { name: '星火漫游家', stack: 'Ne · Fi · Te · Si', quote: '你把日子过成一场永不剧透的公路片，走到哪都能点亮一片气氛。', tags: ['热情传染力', '无限可能', '真诚好奇'], artifact: ['星图草帽', '🧭'] },
    ENTJ: { name: '秩序指挥官', stack: 'Te · Ni · Se · Fi', quote: '混沌让你手痒，你天生擅长把愿景拆成路径并推着它落地。', tags: ['果决推进', '全局统筹', '结果导向'], artifact: ['极简金冠', '👑'] },
    ENFJ: { name: '暖阳引路人', stack: 'Fe · Ni · Se · Ti', quote: '你总能先一步看见别人身上的光，并温柔地把大家聚拢到一起。', tags: ['高维共情', '天然凝聚力', '真诚托举'], artifact: ['琥珀手灯', '☀️'] },
    ISTJ: { name: '精密守夜人', stack: 'Si · Te · Fi · Ne', quote: '承诺对你不是客套话，你用稳定和靠谱撑起周围人的安全感。', tags: ['言出必行', '秩序美学', '沉稳可靠'], artifact: ['复古怀表', '🕰️'] },
    ISFJ: { name: '暖瓷守护者', stack: 'Si · Fe · Ti · Ne', quote: '你记得别人随口提过的喜好，把关心藏在最不动声色的细节里。', tags: ['细腻体贴', '长情安稳', '温柔防线'], artifact: ['暖白瓷茶杯', '🍵'] },
    ISTP: { name: '冷静拆弹手', stack: 'Ti · Se · Ni · Fe', quote: '话不多但出手极准，越是突发状况越能激发出你的冷静与手感。', tags: ['实用主义', '临场极稳', '行动极客'], artifact: ['机械罗盘', '⚙️'] },
    ISFP: { name: '潮汐美学馆', stack: 'Fi · Se · Ni · Te', quote: '你用感官记住世界——一阵风、一杯温茶、一束光都能让你心动。', tags: ['感官敏锐', '自在审美', '温柔边界'], artifact: ['陶釉画盘', '🎨'] },
    ESTP: { name: '浪尖冲浪手', stack: 'Se · Ti · Fe · Ni', quote: '与其在岸上推演十遍，不如直接跳进海里感受第一手风浪。', tags: ['果敢鲜活', '极速破局', '天生玩家'], artifact: ['冲浪徽章', '🏄'] },
    ESFP: { name: '晴昼聚光灯', stack: 'Se · Fi · Te · Ni', quote: '你擅长把平平无奇的此刻变成值得珍藏的现场记忆。', tags: ['快乐引擎', '鲜活坦率', '当下主义'], artifact: ['微光留声机', '✨'] },
    ESTJ: { name: '坐标定盘星', stack: 'Te · Si · Ne · Fi', quote: '你让混乱有章法、让拖延有进度，是团队里最让人踏实的压舱石。', tags: ['清晰高效', '责任担当', '执行标杆'], artifact: ['青铜标尺', '📐'] },
    ESFJ: { name: '人间烟火家', stack: 'Fe · Si · Ne · Ti', quote: '你能把冷清的屋子迅速捂热，让每个人觉得自己被好好接住了。', tags: ['人情温度', '周到贴心', '气氛大师'], artifact: ['微风风铃', '🎐'] }
  };

  function buildMbtiReport(scores) {
    const code =
      (scores[0] >= 50 ? 'E' : 'I') +
      (scores[1] >= 50 ? 'N' : 'S') +
      (scores[2] >= 50 ? 'F' : 'T') +
      (scores[3] >= 50 ? 'P' : 'J');
    const suffix = scores[4] >= 50 ? 'A' : 'T';
    const p = PROFILES[code] || PROFILES.INTP;
    return {
      avatarKey: code,
      kicker: `MBTI 深度观测 · ${code}-${suffix}`,
      name: `${code}-${suffix} · ${p.name}`,
      quote: p.quote,
      tags: [...p.tags, `荣格栈 ${p.stack.split(' · ')[0]}/${p.stack.split(' · ')[1]}`],
      stack: p.stack,
      artifactName: p.artifact[0],
      artifactEmoji: p.artifact[1],
      scenes: [
        { title: '深夜独处频道', body: scores[0] < 50 ? '关掉外界消息后，你的思维反而进入最清澈的高频运转状态。' : '哪怕一个人待着，你脑子里也在回放白天和人互动的有趣片段。' },
        { title: '做重要决定时', body: scores[2] < 50 ? '你会先剥离情绪噪音，把利弊、逻辑和长期代价拆成一张透明清单。' : '除了可行性，你更在意这个选择是否对得起你珍视的人与内心感受。' },
        { title: '面对突发变化', body: scores[3] >= 50 ? '计划被打乱反而让你松了口气，你更擅长在流动中即兴找出新路线。' : '你会迅速重构一套新的时间表，只要重新拿回确定性就能恢复镇定。' }
      ],
      gift: `你的主导功能「${p.stack.split(' · ')[0]}」配合辅助功能「${p.stack.split(' · ')[1]}」，让你在复杂环境里始终保持极高辨识度的判断力。`,
      friction: suffix === 'T' ? '因为自带 -T 精进雷达，你容易在事情结束后反复回放细节、对自己过于苛刻。' : '因为自带 -A 笃定底座，有时会低估别人对情绪确认的需求，显得过于云淡风轻。',
      advice: '把你的核心优势用在真正值得投入的人和事上，不必为了显得「合群」而磨损自己的天生配置。'
    };
  }

  const QUESTIONS_30 = [
    // E/I (dim 0, 6 questions)
    { dim: 0, text: '连续参加两场热闹聚会后，我通常觉得电量满满而不是想立刻回家独处。' },
    { dim: 0, text: '遇到棘手问题时，我更喜欢自己安静消化一整晚，而不是马上找人边聊边理。', reverse: true },
    { dim: 0, text: '在新环境里，我往往是先开口打破沉默、自然开启话题的那个人。' },
    { dim: 0, text: '如果周末完全不用回任何社交消息，我会感到一种久违的踏实与自由。', reverse: true },
    { dim: 0, text: '相比热闹的陌生人社交局，我更享受一个人安静独处来恢复能量。', reverse: true },
    { dim: 0, text: '相比大型派对，我更偏爱只和一两个能聊透底层的老友深度对谈。', reverse: true },
    // S/N (dim 1, 6 questions)
    { dim: 1, text: '听一个新方案时，我最先想到的是它背后隐藏的趋势和五年后的可能性。' },
    { dim: 1, text: '我更信赖经过验证的成熟做法，而不是天马行空的抽象构想。', reverse: true },
    { dim: 1, text: '我经常在发呆时把毫不相干的概念串在一起，冒出奇特的隐喻或脑洞。' },
    { dim: 1, text: '比起谈论哲学或未来假设，我更喜欢聊眼前具体可感的生活细节。', reverse: true },
    { dim: 1, text: '处理日常事务时，我更信赖眼前看得见的事实与成熟经验，而不是抽象脑洞。', reverse: true },
    { dim: 1, text: '做一件事之前，我需要看到清晰的步骤清单和真实案例才会安心。', reverse: true },
    // T/F (dim 2, 6 questions)
    { dim: 2, text: '朋友倾诉烦恼时，我的第一反应通常是先共情安抚，而不是立刻给解决方案。' },
    { dim: 2, text: '只要论证逻辑站得住脚，哪怕观点听起来有点冷峻，我也倾向直言不讳。', reverse: true },
    { dim: 2, text: '做决定时，我会反复权衡这件事会不会让某个在乎的人心里不舒服。' },
    { dim: 2, text: '在团队争论中，我认为「事实对错」比「维持现场和谐」更重要。', reverse: true },
    { dim: 2, text: '面对分歧或难题时，我更看重客观逻辑与效率，而不是照顾每个人的情绪。', reverse: true },
    { dim: 2, text: '评价一个作品或方案时，我更看重结构严谨度，而非它是否打动人心。', reverse: true },
    // J/P (dim 3, 6 questions)
    { dim: 3, text: '旅行时我更喜欢走到哪算哪，留出大量空白去偶遇惊喜，而不是按小时排满行程。' },
    { dim: 3, text: '未完成的待办事项如果一直悬着不收尾，会让我心里很不踏实。', reverse: true },
    { dim: 3, text: '我经常同时开好几个兴趣分支，在临近截止日前靠爆发力完成得最漂亮。' },
    { dim: 3, text: '我习惯提前把关键决策敲定下来，不喜欢一直把选项敞开到最后一刻。', reverse: true },
    { dim: 3, text: '做事前我习惯把时间表和清单排得明明白白，临时变动会让我明显烦躁。', reverse: true },
    { dim: 3, text: '清晰的规则、日程和物品归位能让我每天省下大量心力。', reverse: true },
    // A/T (dim 4, 6 questions)
    { dim: 4, text: '就算偶尔搞砸了一件小事，我也能很快翻篇，不会在深夜反复自责。' },
    { dim: 4, text: '发完一条重要消息后，如果对方很久没回，我心里容易冒出各种猜测。', reverse: true },
    { dim: 4, text: '外界对我的误解或评价，很少能真正动摇我对自己的核心判断。' },
    { dim: 4, text: '即使事情已经做得不错，我还是忍不住盯着那 10% 的瑕疵耿耿于怀。', reverse: true },
    { dim: 4, text: '即使事情已经过去很久，我还是容易在夜深人静时反复内耗和担心。', reverse: true },
    { dim: 4, text: '我常常在表面装作淡定，其实脑内已经把最坏的情况预演了好几遍。', reverse: true }
  ];

  // 1. MBTI 深度标准版 (30题)
  window.UNSURE_QUIZZES.push({
    id: 'mbti-deep',
    title: 'MBTI 深度标准版',
    shortTitle: 'MBTI 深度版',
    category: 'mbti',
    categoryLabel: 'MBTI 专项',
    engine: 'likert',
    theme: 'blue',
    avatarKey: 'INTP',
    featured: true,
    badge: '30题 · 含荣格八维',
    duration: '约 4 分钟',
    artifactName: '黄铜望远镜',
    artifactEmoji: '🔭',
    guideIntro: '基于荣格心理类型与大五情绪底座（-A/-T）设计的 30 题深度观测。每维 6 题正反校验，拒绝粗糙贴标签，完整呈现你的认知功能栈与内在反差张力。',
    guideTip: '滑动或点选下方 5 点微光轨道作答，凭最放松时的第一直觉选择，没有好坏之分。',
    dims: MBTI_DIMS,
    questions: QUESTIONS_30,
    buildReport: buildMbtiReport
  });

  // 2. MBTI 极速观测版 (15题)
  window.UNSURE_QUIZZES.push({
    id: 'mbti-quick',
    title: 'MBTI 极速观测版',
    shortTitle: 'MBTI 极速版',
    category: 'mbti',
    categoryLabel: 'MBTI 专项',
    engine: 'likert',
    theme: 'violet',
    avatarKey: 'ENTP',
    featured: true,
    badge: '15题 · 90秒直达',
    duration: '约 1.5 分钟',
    artifactName: '微光星盘',
    artifactEmoji: '🧭',
    guideIntro: '精选 15 道高区分度核心题（每维 3 题），90 秒快速定位你的 16 型人格与荣格功能顺序，适合通勤碎片时间或拉好友快速互测。',
    guideTip: '支持在轨道上连续左右滑选，松手自动平滑进入下一题。',
    dims: MBTI_DIMS,
    questions: QUESTIONS_30.filter((_, i) => i % 2 === 0),
    buildReport: buildMbtiReport
  });

  // 3. 好友盲评版 MBTI (8题)
  window.UNSURE_QUIZZES.push({
    id: 'mbti-blind',
    title: '好友眼中的我 · MBTI盲评',
    shortTitle: '好友盲评 MBTI',
    category: 'mbti',
    categoryLabel: 'MBTI 专项',
    engine: 'swipe',
    theme: 'coral',
    avatarKey: 'ENFP',
    featured: true,
    badge: '8题 · 反差视角',
    duration: '约 1 分钟',
    artifactName: '双面棱镜',
    artifactEmoji: '🪞',
    guideIntro: '你以为的自己，和朋友眼中的你一样吗？用 8 道直觉二选一快速勾勒「他人视角」的你，也可以一键生成专属链接丢进微信群让好友盲评！',
    guideTip: '点击或左右滑动卡片，选出最像对方（或你平时在人前表现）的那一面。',
    dims: MBTI_DIMS.slice(0, 4),
    questions: [
      { dim: 0, text: '聚会散场或集体活动里，TA 给你的感觉更像：', left: { text: '安静观察的角落发光体' }, right: { text: '自带场热的自然破冰者' } },
      { dim: 0, text: '微信上找 TA 聊天时，TA 的节奏通常偏：', left: { text: '慢热深聊，只对熟人话多' }, right: { text: '回复鲜活，随时能接上梗' } },
      { dim: 1, text: '聊起一个新话题时，TA 更常脱口而出：', left: { text: '具体的经验、细节和落地办法' }, right: { text: '跳跃的脑洞、隐喻和未来推演' } },
      { dim: 1, text: '如果一起看一部电影，TA 散场后最爱聊：', left: { text: '服化道、演技和真实感' }, right: { text: '导演暗线、象征和开放结局' } },
      { dim: 2, text: '你找 TA 吐槽一件烦心事，TA 第一句更像：', left: { text: '先帮你冷静分析问题出在哪' }, right: { text: '先站在你这边心疼你、接住情绪' } },
      { dim: 2, text: '大家意见不合时，TA 的处理方式偏：', left: { text: '就事论事，讲透逻辑原则' }, right: { text: '照顾体面，尽量让各方都舒服' } },
      { dim: 3, text: '约 TA 一起出门玩，TA 更可能是：', left: { text: '提前订好路线和备选方案' }, right: { text: '随性出发，路上看心情拐弯' } },
      { dim: 3, text: '在截止日期面前，TA 给人的印象是：', left: { text: '稳扎稳打，提前收尾才安心' }, right: { text: '弹性留白，关键时刻惊艳爆发' } }
    ],
    buildReport: (scores) => buildMbtiReport([...scores, 65])
  });
})();
