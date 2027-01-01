/**
 * UNSURE LAB 6.1 · Cross-Test Correlation Graph Engine (A ↔ B ↔ C 深度关联与三角合批画像)
 * 24 explicit pairwise A ↔ B correlation edges + 6 golden A × B × C triangle synthesis rules.
 * Connects isolated quizzes across 5 psychological domains into one evolving constellation.
 */
(function () {
  const DOMAIN_META = {
    core:    { label: '人格底盘', color: '#6366F1', bg: '#EEF2FF' },
    iqeq:    { label: '智力情商', color: '#0284C7', bg: '#ECFEFF' },
    social:  { label: '社会立场', color: '#4F46E5', bg: '#EEF2FF' },
    love:    { label: '亲密关系', color: '#F43F5E', bg: '#FFF1F2' },
    persona: { label: '历史明星', color: '#D97706', bg: '#FFFBEB' },
    work:    { label: '现实职场', color: '#0EA5E9', bg: '#F0F9FF' },
    inner:   { label: '潜意识层', color: '#10B981', bg: '#ECFDF5' },
    anchor:  { label: '趣味锚定', color: '#EC4899', bg: '#FDF2F8' }
  };

  function getDomain(quizId) {
    if (['mbti-deep', 'mbti-quick', 'mbti-blind', 'big5-ocean', 'enneagram', 'animal-archetype', 'ancient-alter', 'temperament-four', 'introvert-subtype'].includes(quizId)) return 'core';
    if (['work-battery', 'riasec', 'disc', 'money-script', 'values-spectrum', 'leadership-dna', 'procrastination-type', 'perfectionism-trap', 'imposter-syndrome', 'side-hustle-fit', 'team-role-belbin', 'workplace-politics', 'career-burnout'].includes(quizId)) return 'work';
    if (['hsp-sensory', 'inner-child', 'people-pleaser', 'scale-psqi', 'scale-meq', 'social-anxiety-scale', 'emotional-stability', 'self-esteem-core', 'attention-drift'].includes(quizId)) return 'inner';
    const q = (window.UNSURE_QUIZZES || []).find(x => x.id === quizId);
    if (q) {
      if (q.category === 'iqeq') return 'iqeq';
      if (q.category === 'social') return 'social';
      if (q.category === 'love') return 'love';
      if (q.category === 'persona') return 'persona';
      if (q.category === 'anchor') return 'anchor';
      if (q.category === 'scale') return 'inner';
      if (q.category === 'depth') return 'work';
      if (q.category === 'mbti') return 'core';
    }
    if (['attachment', 'twelve-love', 'love-spectrum', 'possessive', 'cheating-line', 'love-brain', 'family-script', 'player-index', 'love-brain-deep'].includes(quizId)) return 'love';
    return 'social';
  }

  /**
   * 24 Explicit A ↔ B psychological correlation rules
   */
  const EDGES = [
    // --- Core × Core ---
    {
      a: 'mbti-deep', b: 'enneagram',
      linkTag: '核心驱动力校验',
      hook: 'MBTI 看认知回路，九型看深层恐惧与渴望——合看才懂「为什么同类型却完全不同」',
      cTitle: '认知回路 × 核心驱动力',
      cExplain: (ra, rb) => `外在以「${ra.resultName}」的认知习惯处理信息，底层却由「${rb.resultName}」驱动你的情绪开关——这解释了为什么你在熟悉领域极度自信，却会在特定触发点突然敏感或较真。`
    },
    {
      a: 'mbti-deep', b: 'animal-archetype',
      linkTag: '理性外壳 × 本能图腾',
      hook: '对照 MBTI 的理性习惯与灵魂动物的直觉本能，看清你卸载防备后的真实野性',
      cTitle: '认知模型 × 灵魂动物本能',
      cExplain: (ra, rb) => `白天用「${ra.resultName}」应对世界，私下里却住着一只「${rb.resultName}」——这层反差正是你最具辨识度的个人气场，既保有清醒判断，又不失野生直觉。`
    },
    {
      a: 'enneagram', b: 'animal-archetype',
      linkTag: '深层动机 × 直觉栖息地',
      hook: '九型的防御渴望碰上灵魂动物的领地习性，定位让你最省力、最舒服的生存姿态',
      cTitle: '九型燃料 × 灵魂图腾习性',
      cExplain: (ra, rb) => `「${ra.resultName}」为你提供行动燃料，而「${rb.resultName}」决定了你充电的领地方式——顺着动物本能安排独处或联结，能大幅降低九型主轴带来的紧绷感。`
    },
    {
      a: 'mbti-quick', b: 'enneagram',
      linkTag: '核心驱动力校验',
      hook: '极速 MBTI 搭配九型人格，两分钟拼出立体人格主轴',
      cTitle: '快速底盘 × 九型内核',
      cExplain: (ra, rb) => `「${ra.resultName}」加上「${rb.resultName}」，勾勒出你既有鲜明认知风格、又有独立情绪原则的双层结构。`
    },
    {
      a: 'big5-ocean', b: 'enneagram',
      linkTag: '科学特质 × 动机执念',
      hook: '大五人格给出现实稳定特质，九型揭示背后「怕失去什么」的情绪引擎',
      cTitle: '大五维度 × 九型情绪引擎',
      cExplain: (ra, rb) => `「${ra.resultName}」刻画了你可观测的行为基线，而「${rb.resultName}」解释了基线背后的情感执念——看懂这两者的重合处，就能精准识别哪些焦虑其实不必背负。`
    },
    {
      a: 'mbti-deep', b: 'big5-ocean',
      linkTag: '双体系交叉验真',
      hook: '用心理学界公认的大五量表，给你的 MBTI 类型做一次高精度交叉核验',
      cTitle: '荣格偏好 × 大五科学坐标',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」互相印证，说明你的核心特质并非一时兴起的伪装，而是长期稳定运转的人格底盘。`
    },

    // --- Core × Love ---
    {
      a: 'mbti-deep', b: 'attachment',
      linkTag: '亲密关系折射',
      hook: '看看你的性格底盘在进入亲密关系后，会怎样改写安全感与距离边界',
      cTitle: '人格底色 × 亲密依恋回路',
      cExplain: (ra, rb) => `「${ra.resultName}」叠加「${rb.resultName}」，让你在关系里自带独特的拉扯张力：嘴上讲着自己的独立逻辑，潜意识却在用专属方式确认对方有没有真正站稳在你身边。`
    },
    {
      a: 'enneagram', b: 'attachment',
      linkTag: '恐惧触发 × 依恋防御',
      hook: '九型的核心恐惧往往会在亲密关系里放大成具体的依恋防御动作',
      cTitle: '九型核心恐惧 × 亲密防御姿态',
      cExplain: (ra, rb) => `当「${ra.resultName}」遇上「${rb.resultName}」，你在感情里的退缩或紧抓，本质上都是在保护同一个脆弱点——把需求直接说出口，比反复试探省力得多。`
    },
    {
      a: 'animal-archetype', b: 'love-spectrum',
      linkTag: '领地距离 × 心动频率',
      hook: '你的灵魂动物怎么划定领地，就决定了你在恋爱里最舒服的靠近速度',
      cTitle: '灵魂动物领地 × 恋爱光谱',
      cExplain: (ra, rb) => `「${ra.resultName}」的天然栖息感撞上「${rb.resultName}」，决定了你最吃「不催促、但始终在场」的同频节奏——越尊重你领地边界的人，你反而越愿意主动靠近。`
    },
    {
      a: 'attachment', b: 'twelve-love',
      linkTag: '恋爱光谱印证',
      hook: '把依恋安全感映射到 12 维恋爱体验，看清你真正心动的相处节奏',
      cTitle: '安全感底座 × 恋爱心动频率',
      cExplain: (ra, rb) => `「${ra.resultName}」决定了你在关系里的防线高度，而「${rb.resultName}」暴露了你最吃哪一套浪漫——能同时接住你这两个侧面的人，才是真正能让你放松下来的灵魂搭档。`
    },
    {
      a: 'family-script', b: 'attachment',
      linkTag: '原生家庭投影',
      hook: '追溯原生家庭的互动剧本如何悄悄塑造了你今天的亲密关系模式',
      cTitle: '家庭剧本 × 成年亲密投影',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」形成了一条清晰的因果线索：看见旧剧本的这一刻，你就已经拥有了重新改写下一章关系的主动权。`
    },

    // --- Core / Inner × Inner ---
    {
      a: 'enneagram', b: 'inner-child',
      linkTag: '童年脚本溯源',
      hook: '九型人格的防御机制往往藏着内在小孩最早学会的自我保护方式',
      cTitle: '防御主型 × 内在小孩保护机制',
      cExplain: (ra, rb) => `「${ra.resultName}」的习惯性应对方式，和「${rb.resultName}」形成高度闭环——你现在最擅长的成熟能力，很可能正是当年为了保护自己练出来的铠甲。`
    },
    {
      a: 'attachment', b: 'people-pleaser',
      linkTag: '边界感联调',
      hook: '验证你在亲密或职场里是不是容易用「过度懂事」换取安全感',
      cTitle: '依恋模式 × 讨好边界线',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」共振时，你会特别敏锐地捕捉空气里的微妙变化；把一部分照顾别人的雷达收回来照料自己，关系反而会更松弛长久。`
    },
    {
      a: 'enneagram', b: 'people-pleaser',
      linkTag: '自我消耗排查',
      hook: '核查你的九型主轴是不是正在用「满足别人期待」悄悄透支自己',
      cTitle: '动机执念 × 边界透支点',
      cExplain: (ra, rb) => `「${ra.resultName}」叠上「${rb.resultName}」时，你很容易把「把事做好/让人满意」当成隐形责任；学会在 80 分就体面收手，会瞬间释放大量心理带宽。`
    },
    {
      a: 'hsp-sensory', b: 'scale-psqi',
      linkTag: '神经高敏 × 夜间修复',
      hook: '高敏接收器白天吃进太多环境信号，往往会在夜间睡眠质量里显形',
      cTitle: '感官高敏度 × 睡眠修复力',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」同时出现，说明睡前 45 分钟的低刺激缓冲（降光、断消息）对你不是矫情，而是神经系统的硬核重启键。`
    },
    {
      a: 'scale-meq', b: 'work-battery',
      linkTag: '生物钟 × 工位续航',
      hook: '看看你的巅峰清醒时段是不是和打卡作息错频，导致白白掉电',
      cTitle: '昼夜节律 × 工位电量曲线',
      cExplain: (ra, rb) => `「${ra.resultName}」遇上「${rb.resultName}」，意味着把最烧脑的创造性任务挪到你的生物钟峰值区，比硬扛加班效率高出数倍。`
    },

    // --- Core / Inner × Work ---
    {
      a: 'mbti-deep', b: 'work-battery',
      linkTag: '职场耗电溯源',
      hook: '对照你的天然认知偏好，定位工位上到底哪类事务在悄悄抽干电量',
      cTitle: '天赋偏好 × 工位能耗模型',
      cExplain: (ra, rb) => `当「${ra.resultName}」处境撞上「${rb.resultName}」，说明你的疲惫往往不是因为懒，而是日常工作长期强迫你调用了弱势功能，导致隐性续航掉电。`
    },
    {
      a: 'hsp-sensory', b: 'work-battery',
      linkTag: '感官过载对照',
      hook: '高敏神经系统遇上高噪职场，查明你的精力到底漏在了哪里',
      cTitle: '高敏接收器 × 职场电量消耗',
      cExplain: (ra, rb) => `「${ra.resultName}」叠加「${rb.resultName}」，意味着你接收环境信息的分辨率远高于常人——不是你抗压差，而是你的大脑每秒都在处理双倍的细微信号，定期静音独处是刚需。`
    },
    {
      a: 'work-battery', b: 'money-script',
      linkTag: '班味与金钱观联动',
      hook: '看清你对工作的忍耐度背后，藏着怎样的安全感与金钱脚本',
      cTitle: '工位耐受度 × 底层金钱脚本',
      cExplain: (ra, rb) => `「${ra.resultName}」和「${rb.resultName}」共同决定了你的职场去留阈值：与其盲目内耗，不如把你的金钱安全感具象成清晰数字，拿回对生活节奏的主导权。`
    },
    {
      a: 'values-spectrum', b: 'riasec',
      linkTag: '长期事业航向',
      hook: '价值观决定「为什么要做」，霍兰德职业兴趣决定「做哪件事最上头」',
      cTitle: '人生价值锚 × 职业天赋坐标',
      cExplain: (ra, rb) => `当「${ra.resultName}」对上「${rb.resultName}」，你最理想的赛道已经浮出水面——既能兑现真实产出，又不会违背你骨子里的价值排序。`
    },
    {
      a: 'enneagram', b: 'disc',
      linkTag: '内在动机 × 外在协作风格',
      hook: '对比你心里的九型真实动机和团队里展现出的 DISC 沟通外壳',
      cTitle: '九型内核 × 职场协作面具',
      cExplain: (ra, rb) => `内心由「${ra.resultName}」掌舵，对外却呈现「${rb.resultName}」的协作节奏——看懂这层内外落差，能帮你挑到最不内耗的团队角色。`
    },

    // --- Social / Anchor Cross-links ---
    {
      a: 'persona-gap', b: 'dark-moral',
      linkTag: '社交面具与暗面',
      hook: '撕开社交礼貌外壳，看看你理性博弈与反差感最真实的底色',
      cTitle: '表里反差 × 策略暗面清醒度',
      cExplain: (ra, rb) => `「${ra.resultName}」配「${rb.resultName}」，让你自带一种「看破不说破」的通透反差——外人觉得你温和好说话，只有你自己知道心里那把尺有多清醒。`
    },
    {
      a: 'animal-archetype', b: 'soul-city',
      linkTag: '灵魂图腾 × 精神栖息地',
      hook: '看看你的灵魂动物最适合栖息在怎样气质的城市空气里',
      cTitle: '灵魂动物 × 本命城市共振',
      cExplain: (ra, rb) => `一只「${ra.resultName}」落脚在「${rb.resultName}」般的场域里，会瞬间切换回最松弛的呼吸频率——你向往的其实不是某张机票，而是那种允许你自在伸展的生活密度。`
    },
    {
      a: 'soul-city', b: 'values-spectrum',
      linkTag: '理想生活坐标',
      hook: '把你偏爱的城市氛围和人生价值排序叠在一起，锁定长期幸福感来源',
      cTitle: '城市气质 × 人生价值排序',
      cExplain: (ra, rb) => `「${ra.resultName}」的氛围偏好与「${rb.resultName}」高度对齐，说明你对「好生活」的定义非常清晰，不必被别人的成功模板牵着走。`
    },

    // --- v7.2 Expanded 24 Cross-Domain Edges (IQ/EQ · Social Stance · Love · Persona · Workplace) ---
    {
      a: 'stem-straight-guy', b: 'love-brain-deep',
      linkTag: '理智壳 × 恋爱脑',
      hook: '当硬核理工直男思维撞上深度恋爱脑，看看你遇上心动时到底会不会瞬间死机',
      cTitle: '技术理性 × 恋爱上头反差',
      cExplain: (ra, rb) => `平时是「${ra.resultName}」式的冷静参数控，谈起恋爱却切换成「${rb.resultName}」——这种“对全世界讲逻辑，唯独对心动的人破例”的反差，恰恰是你最真实的深情注脚。`
    },
    {
      a: 'stem-straight-guy', b: 'eq-social-radar',
      linkTag: '直球脑 × 读空气',
      hook: '核验你的理工逻辑究竟是“纯直球迟钝”，还是已经装上了高情商补丁',
      cTitle: '硬核解法 × 社交读空气雷达',
      cExplain: (ra, rb) => `「${ra.resultName}」配上「${rb.resultName}」，决定了你在人际沟通里的杀伤力：既能一针见血解决问题，又知道什么时候该先把情绪接住。`
    },
    {
      a: 'stem-straight-guy', b: 'iq-logic-style',
      linkTag: '直男思维 × 逻辑流派',
      hook: '拆解你日常“修 Bug 式思考”背后的底层系统推演风格',
      cTitle: '实用工程脑 × 逻辑思维流派',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」高度同频，说明你面对复杂现实最顺手的武器就是结构化拆解与第一性原理。`
    },
    {
      a: 'stem-straight-guy', b: 'mbti-deep',
      linkTag: '含工量 × 荣格八维',
      hook: '看看你的 MBTI 认知功能是不是你身上“理工直男味”的真正源代码',
      cTitle: '荣格认知回路 × 理工思维底色',
      cExplain: (ra, rb) => `「${rb.resultName}」的认知偏好在日常里显化为「${ra.resultName}」——你不是不懂浪漫，而是习惯用解决问题和兑现承诺来表达在乎。`
    },
    {
      a: 'political-compass', b: 'conservative-radical',
      linkTag: '左右轴 × 变革速度',
      hook: '把经济文化四象限与保守/激进变革偏好叠在一起，画出你的完整公共立场图谱',
      cTitle: '价值坐标 × 社会变革节奏',
      cExplain: (ra, rb) => `你在价值方向上落在「${ra.resultName}」，而在推进节奏上呈现「${rb.resultName}」——这让你在公共讨论里既有清晰的价值锚点，又不轻易被极端情绪带偏。`
    },
    {
      a: 'political-compass', b: 'values-spectrum',
      linkTag: '宏观立场 × 微观价值',
      hook: '验证你对社会的宏观期待，和你在个人生活里的价值排序是不是表里一致',
      cTitle: '公共立场 × 个人价值锚点',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」相互印证，说明你的社会观点不是人云亦云的口号，而是从真实人生体验里长出来的自洽选择。`
    },
    {
      a: 'political-compass', b: 'involution-lyingflat',
      linkTag: '社会立场 × 内卷躺平',
      hook: '看看你对竞争与公平的宏观态度，如何影响你在现实里选择卷、躺还是找新赛道',
      cTitle: '宏观社会观 × 现实生存策略',
      cExplain: (ra, rb) => `站在「${ra.resultName}」的视角看待时代规则，落到日常就成了「${rb.resultName}」——你知道什么时候该借势冲刺，什么时候该保护精力不陪跑。`
    },
    {
      a: 'conservative-radical', b: 'history-figure-match',
      linkTag: '变革心性 × 历史镜像',
      hook: '如果把你放回历史转折点，你的保守/激进底色和哪位历史人物如出一辙？',
      cTitle: '时代变革姿态 × 历史灵魂镜像',
      cExplain: (ra, rb) => `「${ra.resultName}」叠加「${rb.resultName}」，勾勒出你骨子里的历史角色感：面对旧秩序与新风口，你天然带着自己独特的破局或守成章法。`
    },
    {
      a: 'player-index', b: 'love-brain-deep',
      linkTag: '海王雷达 × 恋爱脑',
      hook: '同时测出你的情感游离度与上头深度：你是清醒玩家、纯爱战神还是外浪内纯？',
      cTitle: '情感边界游离度 × 恋爱投入浓度',
      cExplain: (ra, rb) => `「${ra.resultName}」撞上「${rb.resultName}」，彻底揭开了你的亲密真相：外人以为你在感情里游刃有余或一味上头，其实你心里对“值不值得交出真心”有一条非常隐秘的分界线。`
    },
    {
      a: 'player-index', b: 'attachment',
      linkTag: '情感推拉 × 依恋底座',
      hook: '很多人看似“渣”或“抽离”，底层其实藏着回避型依恋的自我保护机制',
      cTitle: '亲密防御游离 × 依恋安全感',
      cExplain: (ra, rb) => `当「${ra.resultName}」遇上「${rb.resultName}」，你在关系里忽近忽远的瞬间往往不是不真诚，而是在怕受伤与想靠近之间本能踩下了刹车。`
    },
    {
      a: 'player-index', b: 'flirt-magnet',
      linkTag: '推拉分寸 × 撩人磁场',
      hook: '区分“天生有魅力”和“刻意玩弄暧昧”，测清你的吸引力到底靠什么发光',
      cTitle: '情感边界 × 天然吸引力磁场',
      cExplain: (ra, rb) => `「${ra.resultName}」配「${rb.resultName}」，说明你的松弛感与边界意识本身就是最强吸铁石——越是真实坦荡，越容易吸引高质量同频的人。`
    },
    {
      a: 'love-brain-deep', b: 'avoidant-trap',
      linkTag: '上头浓度 × 回避陷阱',
      hook: '查明你是不是容易被“忽冷忽热”勾住，陷入焦虑追逐与回避拉扯的死循环',
      cTitle: '情感投入深度 × 推拉陷阱抗性',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」共同提示了你的恋爱关键功课：真正长久的心动是踏实明朗的，而不是让你反复猜忌消耗的过山车。`
    },
    {
      a: 'love-brain-deep', b: 'savior-complex',
      linkTag: '恋爱脑 × 拯救者情结',
      hook: '分清你爱上的是对方这个人，还是“只有我能治愈TA”的悲壮成就感',
      cTitle: '深度投入 × 关系拯救冲动',
      cExplain: (ra, rb) => `当「${ra.resultName}」叠上「${rb.resultName}」，你在感情里很容易把共情变成单方面兜底；记住：好的亲密关系是并肩同行，而不是长期扶贫。`
    },
    {
      a: 'love-brain-deep', b: 'ex-detox',
      linkTag: '投入深度 × 戒断速率',
      hook: '看看你在爱时有多全情投入，以及在抽身时到底需要多久才能彻底清零重启',
      cTitle: '深情投入 × 止损戒断周期',
      cExplain: (ra, rb) => `「${ra.resultName}」加上「${rb.resultName}」，画出了你完整的情感代谢曲线：爱的时候认真燃烧，放手时也记得给自己留足体面的止损通道。`
    },
    {
      a: 'history-figure-match', b: 'star-vibe-match',
      linkTag: '历史风骨 × 明星气场',
      hook: '把你骨子里的千年历史灵魂投射到现代聚光灯下，看看你会红成哪一挂星光',
      cTitle: '古今人格双镜像 · 风骨与星光',
      cExplain: (ra, rb) => `骨子里住着「${ra.resultName}」，放到现代舞台又自带「${rb.resultName}」的镜头引力——你身上那种跨时空的辨识度，根本不需要模仿任何网红模板。`
    },
    {
      a: 'history-figure-match', b: 'three-kingdoms-role',
      linkTag: '历史灵魂 × 乱世生态位',
      hook: '从大历史人物画像切入乱世三国博弈，看看你在危机中是主公、军师还是孤勇名将',
      cTitle: '历史基因 × 乱世生存生态位',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」双线合一，证明你在大局观、抗压胆识与道义底线上有着极高的一致性。`
    },
    {
      a: 'history-figure-match', b: 'philosopher-twin',
      linkTag: '历史行动力 × 哲学内核',
      hook: '历史人物看你怎么做事，哲学家分身看你怎么安顿自己的精神世界',
      cTitle: '入世格局 × 出世哲学底座',
      cExplain: (ra, rb) => `外在行事如「${ra.resultName}」，内在心法却同频「${rb.resultName}」——这正是你能在喧嚣现实里既拿结果、又不丢精神自由的秘密武器。`
    },
    {
      a: 'star-vibe-match', b: 'villain-charm',
      linkTag: '星光人设 × 反派魅力',
      hook: '正面镜头下的你与暗黑反派模式下的你，拼出最具电影张力的双面人设',
      cTitle: '聚光灯人设 × 暗黑反差魅力',
      cExplain: (ra, rb) => `台前是「${ra.resultName}」，骨子里却藏着「${rb.resultName}」的锋芒——这种可明媚可冷峻的双面张力，正是让旁人越了解你越上头的原因。`
    },
    {
      a: 'eq-social-radar', b: 'workplace-politics',
      linkTag: '高情商 × 职场潜台词',
      hook: '把通用社交情商放进复杂职场暗流里，检验你听话听音和优雅挡锅的实战段位',
      cTitle: '社交读空气 × 职场清醒防守',
      cExplain: (ra, rb) => `「${ra.resultName}」配合「${rb.resultName}」，让你在复杂组织里既不油腻也不吃闷亏，是极其稀缺的“温柔且有锋芒”型选手。`
    },
    {
      a: 'eq-social-radar', b: 'persuasion-iq',
      linkTag: '共情雷达 × 说服力智商',
      hook: '先听懂人心再开口影响他人，看看你的高阶沟通闭环有多强',
      cTitle: '情绪洞察 × 结构化说服力',
      cExplain: (ra, rb) => `「${ra.resultName}」帮你精准捕捉对方真正在乎的筹码，而「${rb.resultName}」让你把观点顺理成章送进对方心里。`
    },
    {
      a: 'iq-logic-style', b: 'critical-thinking',
      linkTag: '逻辑推演 × 反洗脑免疫',
      hook: '组合验证你的推理引擎与信息核查防线，看清你在算法与情绪带节奏里的定力',
      cTitle: '系统思维 × 批判性防线',
      cExplain: (ra, rb) => `「${ra.resultName}」叠加「${rb.resultName}」，构筑了你极难被焦虑营销和伪逻辑忽悠的认知护城河。`
    },
    {
      a: 'aq-resilience', b: 'career-burnout',
      linkTag: '逆商反弹 × 职业倦怠',
      hook: '区分“抗压能力强”和“硬扛到电量枯竭”，及时识别你的职场透支红线',
      cTitle: '抗压韧性 × 职业耗竭体检',
      cExplain: (ra, rb) => `「${ra.resultName}」虽然让你很能扛事，但结合「${rb.resultName}」的现状提醒：真正的强者懂得定期停机检修，而不是一直红灯硬跑。`
    },
    {
      a: 'leadership-dna', b: 'entrepreneur-dna',
      linkTag: '带队基因 × 创始人原型',
      hook: '对照你的团队管理风格与传奇创始人基因，找到最适合你的事业放大路径',
      cTitle: '组织领导力 × 商业创始人基因',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」强强联合，标出了你在业务从 0 到 1 与带团队放大时的天然优势位。`
    },
    {
      a: 'procrastination-type', b: 'perfectionism-trap',
      linkTag: '拖延病根 × 完美陷阱',
      hook: '80% 的重度拖延其实源于怕做不完美——双测联查瞬间拆解启动卡壳死结',
      cTitle: '拖延触发机制 × 完美主义苛责',
      cExplain: (ra, rb) => `「${ra.resultName}」与「${rb.resultName}」形成了经典的自我卡壳闭环：把起步标准从“交出完美终稿”降到“先写 5 分钟烂草稿”，你的行动力会立刻解锁。`
    }
  ];

  /**
   * 6 Golden A × B × C Triangle Synthesis Rules
   * Unlocked when the user completes all 3 quizzes in a triad.
   */
  const TRIANGLES = [
    {
      id: 'tri-core-identity',
      quizzes: ['mbti-deep', 'enneagram', 'animal-archetype'],
      badge: '三角合批 · 三重本我锚点',
      title: '认知回路 × 九型燃料 × 灵魂图腾',
      synthesize: (r1, r2, r3) =>
        `你的立体本我已完整闭合：外在用「${r1.resultName}」建模世界，底层由「${r2.resultName}」驱动渴望与防线，卸下社会角色后回归「${r3.resultName}」的野生直觉。这意味着你最舒服的成长路径不是硬改性格，而是给这三重能量找到同一个出口。`
    },
    {
      id: 'tri-love-shield',
      quizzes: ['mbti-deep', 'attachment', 'people-pleaser'],
      badge: '三角合批 · 亲密防线模型',
      title: '性格底盘 × 依恋雷达 × 讨好边界',
      synthesize: (r1, r2, r3) =>
        `在亲密与人际里，你的「${r1.resultName}」思维与「${r2.resultName}」「${r3.resultName}」形成了一套精密的防受伤机制：越在意一个人，越容易在「保持独立」和「过度照顾对方感受」之间反复拉扯。把 20% 的注意力留给自己，关系反而最稳。`
    },
    {
      id: 'tri-work-reality',
      quizzes: ['mbti-deep', 'work-battery', 'money-script'],
      badge: '三角合批 · 现实班味三角',
      title: '天赋偏好 × 工位能耗 × 金钱安全感',
      synthesize: (r1, r2, r3) =>
        `你的现实职场闭环非常清晰：「${r1.resultName}」决定了你做哪类事自带心流，「${r2.resultName}」标出了当前消耗源，而「${r3.resultName}」解释了你为什么迟迟不愿轻举妄动。先把金钱安全垫数字化，再去换一个顺应天赋的赛道，焦虑会掉一大半。`
    },
    {
      id: 'tri-origin-heal',
      quizzes: ['enneagram', 'inner-child', 'family-script'],
      badge: '三角合批 · 潜意识溯源链',
      title: '九型防线 × 内在小孩 × 原生剧本',
      synthesize: (r1, r2, r3) =>
        `你已经打通了最深层的自我觉察链：原生环境里的「${r3.resultName}」催生了「${r2.resultName}」的早期应对，并最终定型为今天的「${r1.resultName}」。看懂这条因果线，就意味着那些曾经自动触发的情绪按钮，从现在起可以由你亲手改写。`
    },
    {
      id: 'tri-energy-care',
      quizzes: ['hsp-sensory', 'work-battery', 'scale-psqi'],
      badge: '三角合批 · 身心能耗闭环',
      title: '高敏接收 × 日间耗电 × 夜间修复',
      synthesize: (r1, r2, r3) =>
        `你的精力系统呈现典型的「高分辨率高能耗」特征：「${r1.resultName}」放大了白天「${r2.resultName}」的信号负载，并直接传导到「${r3.resultName}」。对你来说，每天留出一段不被打扰的低刺激静音时段，是最高性价比的回血方式。`
    },
    {
      id: 'tri-habitat-soul',
      quizzes: ['animal-archetype', 'soul-city', 'values-spectrum'],
      badge: '三角合批 · 精神栖息地',
      title: '灵魂动物 × 本命城市 × 价值排序',
      synthesize: (r1, r2, r3) =>
        `你理想中的生活切片已经完全成形：像「${r1.resultName}」一样守住自己的节奏，置身于「${r2.resultName}」般同频的氛围里，把时间花在「${r3.resultName}」真正认定的事物上——按这个坐标做人生取舍，几乎不会走偏。`
    },
    {
      id: 'tri-rational-love',
      quizzes: ['stem-straight-guy', 'eq-social-radar', 'love-brain-deep'],
      badge: '三角合批 · 理智与心动三角',
      title: '理工思维 × 情商雷达 × 恋爱脑浓度',
      synthesize: (r1, r2, r3) =>
        `你的理性与感性全息图已解锁：面对事务是「${r1.resultName}」，人际交互靠「${r2.resultName}」稳稳拿捏，唯独撞进亲密关系时亮出「${r3.resultName}」的底牌。看懂这三者的切换开关，你就能既保清醒又不失热烈的爱。`
    },
    {
      id: 'tri-social-compass',
      quizzes: ['political-compass', 'conservative-radical', 'involution-lyingflat'],
      badge: '三角合批 · 时代立场三棱镜',
      title: '左右四象限 × 保守/激进 × 内卷躺平',
      synthesize: (r1, r2, r3) =>
        `你在这个时代的完整社会坐标已经清晰落位：宏观秉持「${r1.resultName}」，变革节奏偏向「${r2.resultName}」，落到日常生存策略则是「${r3.resultName}」。这种从理念到生活的高度自洽，让你极少陷入盲目焦虑。`
    },
    {
      id: 'tri-love-radar',
      quizzes: ['player-index', 'love-brain-deep', 'attachment'],
      badge: '三角合批 · 亲密攻防全息图',
      title: '渣人潜质 × 深度恋爱脑 × 成人依恋',
      synthesize: (r1, r2, r3) =>
        `你的感情攻防底层逻辑彻底显影：「${r3.resultName}」的安全感底座，同时催生了你身上的「${r1.resultName}」边界反应与「${r2.resultName}」投入模式。懂了自己的情感开关，下次遇到对的人再也不用靠反复试探来确认爱意。`
    },
    {
      id: 'tri-legend-persona',
      quizzes: ['history-figure-match', 'star-vibe-match', 'philosopher-twin'],
      badge: '三角合批 · 跨时空星光人设',
      title: '历史灵魂 × 明星气场 × 哲学家分身',
      synthesize: (r1, r2, r3) =>
        `一组惊艳的跨时空人格合批诞生了：你拥有「${r1.resultName}」的历史风骨、「${r2.resultName}」的现代镜头气场，以及「${r3.resultName}」的精神哲学底座——活出这三重共振，本身就是极具辨识度的个人作品。`
    },
    {
      id: 'tri-brain-power',
      quizzes: ['iq-logic-style', 'eq-social-radar', 'aq-resilience'],
      badge: '三角合批 · IQ×EQ×AQ 三商闭环',
      title: '逻辑智商 × 社交情商 × 逆商抗压',
      synthesize: (r1, r2, r3) =>
        `你的现代核心竞争力三角已完整测绘：「${r1.resultName}」负责拆解复杂问题，「${r2.resultName}」负责凝聚人心与合作，「${r3.resultName}」负责在逆风局稳住心态翻盘——这三商协同就是你最硬核的长期护城河。`
    },
    {
      id: 'tri-career-boss',
      quizzes: ['leadership-dna', 'workplace-politics', 'entrepreneur-dna'],
      badge: '三角合批 · 职场掌局破界三角',
      title: '领导力基因 × 职场潜台词 × 创始人原型',
      synthesize: (r1, r2, r3) =>
        `你的事业进阶路线图非常清晰：用「${r2.resultName}」看穿组织暗流，以「${r1.resultName}」凝聚关键战力，再借「${r3.resultName}」的视野把个人能力做成可复利的长期资产。`
    }
  ];

  function dedupeHistory(history) {
    const map = new Map();
    (history || []).forEach(h => {
      if (h && h.quizId && !map.has(h.quizId)) map.set(h.quizId, h);
    });
    return map;
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  window.CorrelationEngine = {
    DOMAIN_META,
    EDGES,
    TRIANGLES,
    getDomain,

    /**
     * For a given quiz, return up to 3 strongly correlated next quizzes with explicit A → B hooks.
     */
    getRelatedQuizzes(currentQuizId, completedSet, allQuizzes) {
      const done = completedSet || new Set();
      const quizMap = new Map((allQuizzes || []).map(q => [q.id, q]));
      const out = [];
      const seen = new Set([currentQuizId]);

      EDGES.forEach(e => {
        const peerId = e.a === currentQuizId ? e.b : (e.b === currentQuizId ? e.a : null);
        if (peerId && !seen.has(peerId) && quizMap.has(peerId)) {
          seen.add(peerId);
          out.push({
            quiz: quizMap.get(peerId),
            linkTag: e.linkTag,
            hook: e.hook,
            done: done.has(peerId)
          });
        }
      });

      out.sort((x, y) => Number(x.done) - Number(y.done));

      const curDom = getDomain(currentQuizId);
      if (out.length < 3) {
        (allQuizzes || []).forEach(q => {
          if (out.length >= 3 || seen.has(q.id)) return;
          if (getDomain(q.id) !== curDom && !done.has(q.id)) {
            seen.add(q.id);
            const dm = DOMAIN_META[getDomain(q.id)];
            out.push({
              quiz: q,
              linkTag: `跨维拼图 · ${dm.label}`,
              hook: `补齐「${dm.label}」坐标，触发跨题库综合人格合批`,
              done: false
            });
          }
        });
      }
      return out.slice(0, 3);
    },

    /**
     * Build A × B → C chemistry insights directly relevant to a specific report.
     */
    buildReportCorrelations(currentReport, history, allQuizzes) {
      const histMap = dedupeHistory(history);
      const qId = currentReport && currentReport.quizId;
      const unlocked = [];
      const previews = [];

      EDGES.forEach(e => {
        if (e.a !== qId && e.b !== qId) return;
        const peerId = e.a === qId ? e.b : e.a;
        const peerRec = histMap.get(peerId);
        const curRec = { quizId: qId, quizTitle: currentReport.quizTitle, resultName: currentReport.name };
        if (peerRec) {
          unlocked.push({
            aName: curRec.resultName,
            aTitle: curRec.quizTitle,
            bName: peerRec.resultName,
            bTitle: peerRec.quizTitle,
            linkTag: e.linkTag,
            cTitle: e.cTitle,
            cBody: e.a === qId ? e.cExplain(curRec, peerRec) : e.cExplain(peerRec, curRec)
          });
        } else {
          const peerQuiz = (allQuizzes || []).find(x => x.id === peerId);
          if (peerQuiz) {
            previews.push({
              peerId,
              peerTitle: peerQuiz.shortTitle || peerQuiz.title,
              linkTag: e.linkTag,
              cTitle: e.cTitle,
              hook: e.hook
            });
          }
        }
      });

      if (!unlocked.length) {
        const other = Array.from(histMap.values()).find(h => h.quizId !== qId);
        if (other) {
          const domA = DOMAIN_META[getDomain(qId)].label;
          const domB = DOMAIN_META[getDomain(other.quizId)].label;
          unlocked.push({
            aName: currentReport.name,
            aTitle: currentReport.quizTitle,
            bName: other.resultName,
            bTitle: other.quizTitle,
            linkTag: `${domA} × ${domB}`,
            cTitle: '跨领域双轴共振',
            cBody: `你的「${currentReport.name}」（${domA}）与「${other.resultName}」（${domB}）正在互相牵引——这让你既保有清晰的自我坚持，又在不同场景里展现出出人意料的层次感。`
          });
        }
      }

      return { unlocked: unlocked.slice(0, 3), previews: previews.slice(0, 2) };
    },

    /**
     * Build the full user constellation graph (Nodes + Unlocked/Locked Edges + Pairwise Insights + Golden Triangles)
     */
    buildCorrelationGraph(history, allQuizzes) {
      const histMap = dedupeHistory(history);
      const quizMap = new Map((allQuizzes || []).map(q => [q.id, q]));
      const nodes = [];
      const nodeIds = new Set();

      // Up to 8 unlocked nodes
      Array.from(histMap.values()).slice(0, 8).forEach(h => {
        const dom = getDomain(h.quizId);
        nodes.push({
          id: h.quizId,
          label: (h.quizTitle || '').slice(0, 7),
          sub: (h.resultName || '').slice(0, 8),
          domain: dom,
          color: DOMAIN_META[dom].color,
          unlocked: true
        });
        nodeIds.add(h.quizId);
      });

      // Ensure at least 6 nodes by adding recommended next-step locked nodes
      const seedIds = ['mbti-deep', 'stem-straight-guy', 'love-brain-deep', 'history-figure-match', 'political-compass', 'eq-social-radar'];
      for (const sid of seedIds) {
        if (nodes.length >= 6) break;
        if (!nodeIds.has(sid) && quizMap.has(sid)) {
          const q = quizMap.get(sid);
          const dom = getDomain(sid);
          nodes.push({
            id: sid,
            label: (q.shortTitle || q.title).slice(0, 7),
            sub: '待点亮',
            domain: dom,
            color: DOMAIN_META[dom].color,
            unlocked: false
          });
          nodeIds.add(sid);
        }
      }

      // Check unlocked A × B × C triangles & nearest almost-unlocked triangle
      const triangles = [];
      const triEdgeKeys = new Set();
      let almostTriangle = null;

      TRIANGLES.forEach(tri => {
        const recs = tri.quizzes.map(id => histMap.get(id));
        const doneCount = recs.filter(Boolean).length;
        if (doneCount === 3) {
          triangles.push({
            id: tri.id,
            badge: tri.badge,
            title: tri.title,
            names: recs.map(r => r.resultName),
            body: tri.synthesize(recs[0], recs[1], recs[2])
          });
          const [q1, q2, q3] = tri.quizzes;
          triEdgeKeys.add([q1, q2].sort().join('|'));
          triEdgeKeys.add([q2, q3].sort().join('|'));
          triEdgeKeys.add([q1, q3].sort().join('|'));
        } else if (doneCount === 2 && !almostTriangle) {
          const missingId = tri.quizzes.find(id => !histMap.has(id));
          const missingQuiz = quizMap.get(missingId);
          if (missingQuiz) {
            almostTriangle = {
              badge: tri.badge,
              title: tri.title,
              missingId,
              missingTitle: missingQuiz.shortTitle || missingQuiz.title
            };
          }
        }
      });

      const links = [];
      const insights = [];
      EDGES.forEach(e => {
        if (nodeIds.has(e.a) && nodeIds.has(e.b)) {
          const ra = histMap.get(e.a);
          const rb = histMap.get(e.b);
          const bothDone = !!(ra && rb);
          const isTri = bothDone && triEdgeKeys.has([e.a, e.b].sort().join('|'));
          links.push({ from: e.a, to: e.b, tag: e.linkTag, active: bothDone, golden: isTri });
          if (bothDone) {
            insights.push({
              aName: ra.resultName,
              bName: rb.resultName,
              cTitle: e.cTitle,
              cBody: e.cExplain(ra, rb)
            });
          }
        }
      });

      if (!insights.length && histMap.size >= 2) {
        const arr = Array.from(histMap.values());
        links.push({ from: arr[0].quizId, to: arr[1].quizId, tag: '跨维共振', active: true, golden: false });
        insights.push({
          aName: arr[0].resultName,
          bName: arr[1].resultName,
          cTitle: '双维人格化学反应',
          cBody: `「${arr[0].resultName}」与「${arr[1].resultName}」共同构成了你当前的立体画像：前者代表你的外显行为节奏，后者揭示你内在的情绪与价值支点。再点亮 1 个关联节点，即可解锁三角联动推导。`
        });
      }

      return {
        nodes,
        links,
        insights: insights.slice(0, 3),
        triangles: triangles.slice(0, 2),
        almostTriangle,
        unlockedCount: histMap.size
      };
    },

    /**
     * Render a crisp, collision-free SVG Constellation Map showing A ↔ B ↔ C links & golden triads
     */
    renderCorrelationGraphSVG(graph) {
      const dark = document.documentElement.getAttribute('data-color-mode') === 'dark';
      const hc = document.documentElement.getAttribute('data-contrast') === 'high';
      const nodes = graph.nodes || [];
      const W = 520, H = 250;
      const cx = W / 2, cy = H / 2;
      const rx = 188, ry = 84;

      const positioned = nodes.map((n, i) => {
        const angle = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(1, nodes.length);
        return {
          ...n,
          x: Math.round(cx + rx * Math.cos(angle)),
          y: Math.round(cy + ry * Math.sin(angle))
        };
      });
      const posMap = new Map(positioned.map(n => [n.id, n]));

      const rTheme = document.documentElement.getAttribute('data-reading-theme') || (dark ? 'obsidian' : 'porcelain');
      const bgGrad0 = rTheme === 'forest' ? '#142923' : rTheme === 'parchment' ? '#F3E8D2' : (dark ? '#131D30' : '#EEF2FF');
      const bgGrad1 = rTheme === 'forest' ? '#0D1B17' : rTheme === 'parchment' ? '#FAF3E5' : (dark ? '#0F1624' : '#FFFFFF');
      const inactiveStroke = dark ? 'rgba(148,163,184,0.34)' : '#CBD5E1';
      const inactiveFill = dark ? '#162032' : '#F8FAFC';
      const pillFill = dark ? '#162235' : '#FFFFFF';
      const labelColor = dark ? (hc ? '#FFFFFF' : '#EDF2FA') : (hc ? '#000000' : '#18212F');
      const subMuted = dark ? '#94A3B8' : '#64748B';
      const centerFill = dark ? '#152033' : '#FFFFFF';
      const centerTitle = dark ? '#93C5FD' : '#4F46E5';
      const centerSubColor = (graph.triangles && graph.triangles.length)
        ? (dark ? '#FCD34D' : '#B45309')
        : subMuted;

      const linesSvg = (graph.links || []).map(l => {
        const a = posMap.get(l.from);
        const b = posMap.get(l.to);
        if (!a || !b) return '';
        const mx = Math.round((a.x + b.x) / 2);
        const my = Math.round((a.y + b.y) / 2);
        const strokeColor = l.golden ? (dark ? '#FBBF24' : '#D97706') : (l.active ? (dark ? '#818CF8' : '#6366F1') : inactiveStroke);
        const strokeW = l.golden ? 2.6 : (l.active ? 2.2 : 1.4);
        const tagStroke = l.golden ? (dark ? '#F59E0B' : '#FDE68A') : (dark ? 'rgba(129,140,248,0.45)' : '#E0E7FF');
        const tagText = l.golden ? (dark ? '#FDE68A' : '#B45309') : (dark ? '#C7D2FE' : '#4F46E5');
        return `
          <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"
            stroke="${strokeColor}"
            stroke-width="${strokeW}"
            stroke-dasharray="${l.active ? '' : '4 4'}"
            opacity="${l.active ? 0.92 : 0.6}" />
          ${l.active ? `<g transform="translate(${mx},${my})">
            <rect x="-32" y="-9" width="64" height="18" rx="9" fill="${pillFill}" stroke="${tagStroke}" stroke-width="1" />
            <text x="0" y="3.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="${tagText}">${esc(l.tag.slice(0, 6))}</text>
          </g>` : ''}
        `;
      }).join('');

      const nodesSvg = positioned.map(n => `
        <g class="corr-node" data-open-quiz="${esc(n.id)}" role="button" tabindex="0" aria-label="${esc(n.label)}：${esc(n.sub)}" style="cursor:pointer">
          <circle cx="${n.x}" cy="${n.y}" r="${n.unlocked ? 24 : 20}" fill="${n.unlocked ? n.color : inactiveFill}" fill-opacity="${n.unlocked ? (dark ? 0.22 : 0.14) : 1}" stroke="${n.unlocked ? n.color : inactiveStroke}" stroke-width="${n.unlocked ? 2.2 : 1.5}" stroke-dasharray="${n.unlocked ? '' : '3 3'}" />
          <circle cx="${n.x}" cy="${n.y}" r="5.5" fill="${n.unlocked ? n.color : '#94A3B8'}" />
          <text x="${n.x}" y="${n.y - 29}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${labelColor}">${esc(n.label)}</text>
          <text x="${n.x}" y="${n.y + 36}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${n.unlocked ? n.color : subMuted}">${esc(n.sub)}</text>
        </g>
      `).join('');

      const centerSub = (graph.triangles && graph.triangles.length)
        ? `✦ ${graph.triangles.length} 组三角合批`
        : `${graph.unlockedCount}/${nodes.length} 已点亮`;

      return `
        <svg class="corr-svg" role="img" aria-label="跨题库关联星图，${esc(centerSub)}" viewBox="0 0 ${W} ${H}" width="100%" style="max-width:520px;display:block;margin:0 auto">
          <defs>
            <radialGradient id="corrBgGlow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stop-color="${bgGrad0}" stop-opacity="0.95"/>
              <stop offset="100%" stop-color="${bgGrad1}" stop-opacity="${dark ? '0.95' : '0.2'}"/>
            </radialGradient>
          </defs>
          <rect x="0" y="0" width="${W}" height="${H}" rx="18" fill="url(#corrBgGlow)" />
          ${linesSvg}
          <circle cx="${cx}" cy="${cy}" r="30" fill="${centerFill}" stroke="${graph.triangles && graph.triangles.length ? '#F59E0B' : (dark ? 'rgba(129,140,248,0.4)' : '#E0E7FF')}" stroke-width="1.8" />
          <text x="${cx}" y="${cy - 3}" text-anchor="middle" font-size="10" font-weight="800" fill="${centerTitle}">综合画像</text>
          <text x="${cx}" y="${cy + 11}" text-anchor="middle" font-size="8.2" font-weight="700" fill="${centerSubColor}">${esc(centerSub)}</text>
          ${nodesSvg}
        </svg>
      `;
    }
  };
})();
