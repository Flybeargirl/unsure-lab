/**
 * UNSURE LAB 4.0 · 经典深度人格与职业（大五 OCEAN / 九型人格 18题 / 霍兰德 RIASEC / DISC 二维象限）
 */
(function () {
  window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];

  // 4. 大五人格 OCEAN (15题)
  window.UNSURE_QUIZZES.push({
    id: 'big5-ocean',
    title: '大五人格科学光谱 (OCEAN)',
    shortTitle: '大五人格 OCEAN',
    category: 'depth',
    categoryLabel: '深度人格',
    engine: 'likert',
    theme: 'blue',
    avatarKey: 'OCEAN',
    duration: '约 2.5 分钟',
    artifactName: '五维潮汐罗盘',
    artifactEmoji: '🌊',
    guideIntro: '当代心理学界效度最高的五因素人格模型（开放性、尽责性、外向性、宜人性、情绪韧性），不给非黑即白的分类，而是呈现你五条维度的真实连续光谱。',
    guideTip: '每维 3 题正反校验，诚实选择最接近你近半年常态的位置。',
    dims: [
      { name: '开放性 (O)', short: '开放性', leftLabel: '务实笃定', rightLabel: '好奇求新' },
      { name: '尽责性 (C)', short: '尽责性', leftLabel: '随性弹性', rightLabel: '自律秩序' },
      { name: '外向性 (E)', short: '外向性', leftLabel: '安静蓄能', rightLabel: '外放活跃' },
      { name: '宜人性 (A)', short: '宜人性', leftLabel: '锋芒独立', rightLabel: '温和协作' },
      { name: '情绪韧性 (S)', short: '情绪韧性', leftLabel: '细腻敏感', rightLabel: '稳定抗压' }
    ],
    questions: [
      { dim: 0, text: '我对冷门知识、跨界艺术或陌生文化总抱有强烈的好奇心。' },
      { dim: 0, text: '相比尝试全新方法，我更偏好沿用已经证明好用的老办法。', reverse: true },
      { dim: 0, text: '我常常在日常小事里联想到奇特的创意或哲学问题。' },
      { dim: 1, text: '一旦答应了别人或立下计划，我会用很强的自律把它稳稳兑现。' },
      { dim: 1, text: '我的桌面或待办清单经常处于「乱中有序、随性发挥」的状态。', reverse: true },
      { dim: 1, text: '面对长期复杂项目，我擅长拆解步骤并持续跟进。' },
      { dim: 2, text: '在热闹的社交场合里，我能自然地感到兴奋和愉悦。' },
      { dim: 2, text: '比起当全场焦点，我更享受在一旁安静观察与思考。', reverse: true },
      { dim: 2, text: '我乐于主动发起邀约、串联不同圈子的朋友。' },
      { dim: 3, text: '即使意见不同，我也会优先顾及对方体面、尽量温和沟通。' },
      { dim: 3, text: '遇到不合理的要求时，我可以干脆直接地拒绝，不怕冷场。', reverse: true },
      { dim: 3, text: '我很容易对他人的处境产生真诚的体谅与善意。' },
      { dim: 4, text: '突发变动或压力袭来时，我能较快稳住情绪而不陷入慌乱。' },
      { dim: 4, text: '我有时会因为一句无心的话而在心里反复咀嚼很久。', reverse: true },
      { dim: 4, text: '大多数时候，我的情绪像平缓潮水，很少大起大落。' }
    ],
    buildReport(scores) {
      const [o, c, e, a, s] = scores;
      const name = o >= 65 && s >= 55 ? '星海造物主' : c >= 65 && s >= 60 ? '精密定盘星' : a >= 65 && o >= 55 ? '暖风共鸣者' : e >= 65 ? '晴昼引力场' : '清醒观察家';
      return {
        avatarKey: 'OCEAN',
        kicker: 'BIG FIVE · 科学五因素光谱',
        name,
        quote: '人格不是固定不变的模子，而是你在五个维度上独一无二的光谱配方。',
        tags: [o >= 60 ? '高开放好奇' : '务实落地', c >= 60 ? '强自律推进' : '松弛弹性', s >= 60 ? '情绪底座稳' : '高敏细腻'],
        artifactName: '五维潮汐罗盘',
        artifactEmoji: '🌊'
      };
    }
  });

  // 5. 九型人格深层动机 (18题，9轴×2题，彻底杜绝1题定一维)
  const ENNEA_META = [
    { t: '1号 · 秩序雕琢者', core: '渴望正确、完整与问心无愧', fear: '害怕失序、敷衍或犯下低级错误', wing: '把高标准留给作品，把宽容留给自己。' },
    { t: '2号 · 暖光助人者', core: '渴望被需要、被真心珍视', fear: '害怕付出不被看见或失去情感连结', wing: '先稳稳接住自己的需求，你的善意才不会透支。' },
    { t: '3号 · 闪耀实干家', core: '渴望用可见的成果证明价值', fear: '害怕停滞平庸或失去掌控感', wing: '就算不拿第一名，你本身也足够值得被爱。' },
    { t: '4号 · 灵魂美学派', core: '渴望真实独特、被深度理解', fear: '害怕流于平庸、失去自我辨识度', wing: '你的敏感不是缺陷，而是能把平凡日子照亮的棱镜。' },
    { t: '5号 · 静默观测者', core: '渴望看透底层规律、保有能量边界', fear: '害怕精力被外界掏空或被迫仓促表态', wing: '你不需要把所有答案都想透才允许自己走进生活。' },
    { t: '6号 · 清醒守护者', core: '渴望可靠的安全感与值得托付的盟友', fear: '害怕毫无防备地陷入失控与背叛', wing: '提前预演风险让你稳健，但偶尔也可以相信直觉。' },
    { t: '7号 · 晴昼造乐家', core: '渴望自由、新鲜体验与无限可能', fear: '害怕被困在枯燥、束缚或持续痛苦里', wing: '允许偶尔停下来消化慢情绪，快乐会变得更有厚度。' },
    { t: '8号 · 破局掌控者', core: '渴望自主权、力量与保护在意的人', fear: '害怕软弱受制于人或被操控', wing: '在信任的人面前卸下铠甲，本身就是更高级的强大。' },
    { t: '9号 · 潮汐调停者', core: '渴望内在平和、松弛与无摩擦的和谐', fear: '害怕激烈冲突、撕裂感与被迫站队', wing: '温和不代表必须让步，说出你的真实偏好 equally 重要。' }
  ];

  window.UNSURE_QUIZZES.push({
    id: 'enneagram',
    title: '九型人格深层动机图谱',
    shortTitle: '九型人格动机',
    category: 'depth',
    categoryLabel: '深度人格',
    engine: 'likert',
    theme: 'violet',
    avatarKey: 'ENNEA',
    duration: '约 3 分钟',
    artifactName: '九面棱晶',
    artifactEmoji: '💎',
    guideIntro: '相比外在行为，九型人格直指你内心最隐秘的「核心渴望」与「底层恐惧」。本版严格采用 9 轴 × 2 题（共 18 题）双校验，精准定位你的主型与副动机侧翼。',
    guideTip: '9 轴雷达图将完整展现你的动机分布，按内心真实触动程度作答。',
    dims: ENNEA_META.map((m, i) => ({ name: `${i + 1}号 ${m.t.split(' · ')[1]}`, short: `${i + 1}号`, leftLabel: '弱共鸣', rightLabel: '强驱动' })),
    questions: [
      { dim: 0, text: '看到粗糙敷衍的细节时，我心里会本能地想把它改到足够准确与体面。' },
      { dim: 0, text: '我内心住着一位严苛的裁判，总提醒自己要做得更规范、更对得起原则。' },
      { dim: 1, text: '察觉身边人情绪低落时，我常常先放下自己的事去照顾和体贴对方。' },
      { dim: 1, text: '被真心需要、成为别人愿意依赖的港湾，会让我感到强烈的存在价值。' },
      { dim: 2, text: '明确的目标和看得见的阶段成果，能让我立刻进入高效推进状态。' },
      { dim: 2, text: '我很在意自己的专业形象与执行力，希望在擅长领域做到出类拔萃。' },
      { dim: 3, text: '我极度在意「真实感」与独特审美，讨厌千篇一律的流水线表达。' },
      { dim: 3, text: '我常常体验到比周围人更深沉细腻的情绪波动，并从中获得灵感。' },
      { dim: 4, text: '面对新领域，我必须先独立钻研透底层原理，才会觉得心里有底。' },
      { dim: 4, text: '我非常珍视个人时间和精力边界，过度社交会让我急需退回自己的小世界。' },
      { dim: 5, text: '做重要决定前，我会习惯性预演各种潜在风险并准备好 Plan B。' },
      { dim: 5, text: '信任对我来说很珍贵，但一旦确认对方可靠，我会给出极高的忠诚度。' },
      { dim: 6, text: '脑子里永远装着好多想体验的新鲜事，一想到生活一成不变就坐不住。' },
      { dim: 6, text: '遇到烦心事时，我倾向迅速切换视角或找件有趣的事把心情点亮。' },
      { dim: 7, text: '我不喜欢被含糊操控，宁愿直面冲突也要把话摊开、把主动权握在手里。' },
      { dim: 7, text: '看到不公或重要的人受委屈时，我会本能地站出来硬气护短。' },
      { dim: 8, text: '面对争执我常先安抚各方情绪，觉得很多事其实没必要闹到剑拔弩张。' },
      { dim: 8, text: '比起激烈竞争，我更向往松弛、舒服、不被催促的日常节奏。' }
    ],
    buildReport(scores) {
      const ranked = scores.map((s, i) => ({ s, i })).sort((a, b) => b.s - a.s);
      const main = ENNEA_META[ranked[0].i];
      const sub = ENNEA_META[ranked[1].i];
      return {
        avatarKey: 'ENNEA',
        kicker: `九型动机图谱 · 主 ${ranked[0].i + 1} 号 × 副 ${ranked[1].i + 1} 号`,
        name: main.t,
        quote: main.wing,
        tags: [`主型 ${ranked[0].i + 1}号`, `副动机 ${ranked[1].i + 1}号`, '深层驱动'],
        tension: `你的核心引擎是「${main.t}」（${main.core}），同时受到「${sub.t}」的辅助拉扯——这让你既保留了主型的锐度，又多了一层不易被一眼看穿的缓冲带。`,
        gift: `深层动力清晰：${main.core}。`,
        friction: `需要温和觉察的隐秘担心：${main.fear}。`,
        advice: main.wing,
        artifactName: '九面棱晶',
        artifactEmoji: '💎'
      };
    }
  });

  // 6. 霍兰德职业兴趣 RIASEC (18题, 6维×3题)
  const RIASEC_CODES = ['R', 'I', 'A', 'S', 'E', 'C'];
  const RIASEC_NAMES = ['实操工匠 R', '研究探索 I', '艺术创造 A', '社会共鸣 S', '商业推进 E', '秩序精算 C'];
  window.UNSURE_QUIZZES.push({
    id: 'riasec',
    title: '霍兰德职业兴趣图谱 (RIASEC)',
    shortTitle: '霍兰德职业兴趣',
    category: 'depth',
    categoryLabel: '深度人格',
    engine: 'likert',
    theme: 'mint',
    avatarKey: 'RIASEC',
    duration: '约 3 分钟',
    artifactName: '职业星图卷',
    artifactEmoji: '🗺️',
    guideIntro: '全球最经典的六维职业兴趣模型（现实/研究/艺术/社会/企业/常规），18 题生成你的专属 3 字母霍兰德代码与最容易进入心流的工作形态。',
    guideTip: '别按「现在擅长什么」选，按「哪怕没人催你也愿意投入精力」的真实兴趣作答。',
    dims: RIASEC_NAMES.map((n, i) => ({ name: n, short: RIASEC_CODES[i], leftLabel: '无感', rightLabel: '心流热爱' })),
    questions: [
      { dim: 0, text: '亲手组装设备、调试硬件或把图纸变成真实物件让我很有成就感。' },
      { dim: 0, text: '相比整天开虚会，我更喜欢能立刻看到物理结果或具体产出的工作。' },
      { dim: 0, text: '相比亲手修设备或摆弄实体工具，我更愿意待在室内处理抽象沟通或文字。', reverse: true },
      { dim: 1, text: '我享受拆解复杂数据、追问事物为什么如此运转的深度研究过程。' },
      { dim: 1, text: '独立查阅资料、验证假设并写出严谨结论比应酬交际有趣得多。' },
      { dim: 1, text: '长时间泡在枯燥的数据推导和文献验证里，很快就会让我失去耐心。', reverse: true },
      { dim: 2, text: '用文字、视觉、音乐或产品设计表达独特的个人审美，是我极看重的事。' },
      { dim: 2, text: '高度僵化、不允许自由发挥的流水线工作会迅速耗尽我的热情。' },
      { dim: 2, text: '相比追求独特的审美表达，我更习惯按成熟固定的模板高效交差。', reverse: true },
      { dim: 3, text: '倾听他人困惑、做分享教学或陪伴别人成长会带给我持久的满足感。' },
      { dim: 3, text: '在团队中协调气氛、让不同性格的人彼此理解是我的天然强项。' },
      { dim: 3, text: '长时间倾听别人的情绪困扰或做教学辅导，会让我感到精力被迅速抽空。', reverse: true },
      { dim: 4, text: '我喜欢整合资源、带队冲刺、把一个想法真正推向市场并拿到结果。' },
      { dim: 4, text: '在谈判、路演或说服关键决策者时，我能迅速调动气场与策略。' },
      { dim: 4, text: '让我去说服他人、带队冲业绩或站台路演，往往会让我觉得很有压力。', reverse: true },
      { dim: 5, text: '建立清晰流程、核对账目数据并让复杂系统零差错运行让我很舒心。' },
      { dim: 5, text: '把杂乱的信息归档整理成一目了然的表格或规范是我的拿手好戏。' },
      { dim: 5, text: '逐条核对繁琐的表格、台账与合规细则，是我最想逃避的工作内容。', reverse: true }
    ],
    buildReport(scores) {
      const top3 = scores.map((s, i) => ({ s, i })).sort((a, b) => b.s - a.s).slice(0, 3);
      const code = top3.map(x => RIASEC_CODES[x.i]).join('');
      const mapRole = {
        I: '独立研究者 / 架构师 / 策略分析',
        A: '独立产品设计师 / 内容创作者 / 品牌策展',
        E: '创业者 / 产品负责人 / 商业操盘',
        S: '心理引导 / 教育共创 / 社区主理人',
        R: '硬件极客 / 手作主理 / 工程落地',
        C: '系统运营 / 数据治理 / 精密项目管理'
      };
      return {
        avatarKey: 'RIASEC',
        kicker: `HOLLAND CODE · ${code}`,
        name: `${code} 型 · 心流职业配方`,
        quote: `你的理想工作不是头衔，而是「${RIASEC_NAMES[top3[0].i]}」与「${RIASEC_NAMES[top3[1].i]}」交汇的地方。`,
        tags: top3.map(x => RIASEC_NAMES[x.i]),
        gift: `最容易进入心流的适配方向：${mapRole[RIASEC_CODES[top3[0].i]]}，叠加「${RIASEC_NAMES[top3[1].i]}」会形成极稀缺的复合壁垒。`,
        advice: '与其找一份「听起来体面」的工作，不如盘点你当下工作里哪 20% 最贴近你的首字母代码，主动把时间往那里倾斜。',
        artifactName: '职业星图卷',
        artifactEmoji: '🗺️'
      };
    }
  });

  // 7. DISC 行为风格 (12题, 配真·二维十字象限图!)
  window.UNSURE_QUIZZES.push({
    id: 'disc',
    title: 'DISC 行为风格与协作象限',
    shortTitle: 'DISC 协作象限',
    category: 'depth',
    categoryLabel: '深度人格',
    engine: 'likert',
    theme: 'amber',
    avatarKey: 'DISC',
    chartType: 'quadrant_spectrum',
    quadrantCfg: {
      xLeft: '任务逻辑导向', xRight: '人际共鸣导向',
      yTop: '主动快节奏', yBottom: '沉稳深思考',
      qTL: 'D · 破局掌控', qTR: 'I · 感染破冰',
      qBL: 'C · 精密洞察', qBR: 'S · 稳定托底'
    },
    duration: '约 2 分钟',
    artifactName: '协作四象限仪',
    artifactEmoji: '🧭',
    guideIntro: '职场与协作中最直观的四象限行为模型（掌控 D / 影响 I / 稳健 S / 谨慎 C）。结果页将以「真·二维十字象限散点图」标出你的精准协作坐标。',
    guideTip: '想象你在推进一个多人合作项目时的自然反应。',
    dims: [
      { name: '掌控推进 (D)', short: 'D 掌控', leftLabel: '温和顺势', rightLabel: '果决拍板' },
      { name: '影响感染 (I)', short: 'I 影响', leftLabel: '低调务实', rightLabel: '热情带动' },
      { name: '稳健支持 (S)', short: 'S 稳健', leftLabel: '高频求变', rightLabel: '长情托底' },
      { name: '精密谨慎 (C)', short: 'C 谨慎', leftLabel: '直觉快跑', rightLabel: '严谨求证' }
    ],
    questions: [
      { dim: 0, text: '项目陷入拉扯僵局时，我习惯直接拍板定方向并推着大家往前走。' },
      { dim: 0, text: '我说话偏向开门见山，更在意结果达成而不是绕弯子客套。' },
      { dim: 0, text: '在团队博弈中，我更习惯退后一步配合大家，不太愿意出头强行拍板。', reverse: true },
      { dim: 1, text: '开会或破冰时，我很擅长用幽默和故事把冷场迅速盘活。' },
      { dim: 1, text: '我喜欢通过频繁互动、头脑风暴来激发团队的新点子。' },
      { dim: 1, text: '在多人场合活跃气氛或即兴发言，通常会让我感到消耗而不是兴奋。', reverse: true },
      { dim: 2, text: '我偏好节奏稳定、彼此信任的合作氛围，反感朝令夕改的混乱。' },
      { dim: 2, text: '团队出现摩擦时，我常是那个耐心倾听、帮大家稳住阵脚的人。' },
      { dim: 2, text: '一成不变的慢节奏日常很容易让我觉得无聊，我总想折腾点新变化。', reverse: true },
      { dim: 3, text: '提交方案前，我会反复核对逻辑漏洞、边界条件与数据准确性。' },
      { dim: 3, text: '相比仓促上线再补救，我更主张前期把架构和规则想透。' },
      { dim: 3, text: '做决定时我更相信当下的直觉与大方向，不太喜欢抠琐碎的边界细则。', reverse: true }
    ],
    buildReport(scores) {
      const [d, i, s, c] = scores;
      const x = Math.round(50 + ((i + s) - (d + c)) * 0.45);
      const y = Math.round(50 + ((d + i) - (c + s)) * 0.45);
      const quad = x < 50 ? (y >= 50 ? 'D · 破局指挥官' : 'C · 精密架构师') : (y >= 50 ? 'I · 晴昼感染者' : 'S · 潮汐定盘星');
      return {
        avatarKey: 'DISC',
        kicker: 'DISC 二维行为象限',
        name: quad,
        quote: '高效协作不是把每个人都磨成同一种样子，而是看清彼此在象限里的天然站位。',
        tags: [quad.split(' · ')[0] + ' 型主导', x < 50 ? '任务逻辑轴' : '人际共鸣轴', y >= 50 ? '快节奏推进' : '深思考沉稳'],
        quadrantXY: { x: Math.max(8, Math.min(92, x)), y: Math.max(8, Math.min(92, y)) },
        artifactName: '协作四象限仪',
        artifactEmoji: '🧭'
      };
    }
  });
})();
