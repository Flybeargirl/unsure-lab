/**
 * UNSURE LAB 8.0 · 十二生肖图腾馆数据（Q-cute 徽章立绘）
 * 纯本地文化数据 · 仅供自我觉察与娱乐参考，不构成专业心理或医疗诊断。
 */
(function () {
  const ANIMALS = [
    { id: 'rat', name: '鼠', en: 'Rat', emoji: '🐭', branch: '子', wuxing: '水', img: './assets/zodiac/cn-rat.webp',
      desc: '机敏灵巧的天才收藏家。你的生存智慧在于「看清楚再出手」——表面随和，内核永远在计算最优解。',
      traits: ['机敏观察', '资源嗅觉', '细节囤积', '低成本高回报'],
      sanhe: ['dragon', 'monkey'], liuhe: 'ox', lucky: ['cheese', '深夜灵感', '零钱罐'] },
    { id: 'ox', name: '牛', en: 'Ox', emoji: '🐂', branch: '丑', wuxing: '土', img: './assets/zodiac/cn-ox.webp',
      desc: '沉默的基建者。你认定的事，九头牛都拉不回来。慢，是你用时间换确定性的方式。',
      traits: ['闷头基建', '长期深耕', '可靠担当', '延迟爆发'],
      sanhe: ['snake', 'rooster'], liuhe: 'rat', lucky: ['早睡早起', '土地', '一口热饭'] },
    { id: 'tiger', name: '虎', en: 'Tiger', emoji: '🐯', branch: '寅', wuxing: '木', img: './assets/zodiac/cn-tiger.webp',
      desc: '天生的破局者。你讨厌按部就班，热衷于在规则边缘找到自己的赛道。胆大是你的天赋，细腻是你的后手。',
      traits: ['破局直觉', '野性胆识', '护短担当', '拒绝平庸'],
      sanhe: ['horse', 'dog'], liuhe: 'pig', lucky: ['山野', '即兴出发', '深夜电台'] },
    { id: 'rabbit', name: '兔', en: 'Rabbit', emoji: '🐰', branch: '卯', wuxing: '木', img: './assets/zodiac/cn-rabbit.webp',
      desc: '高审美的和平使者。你的温柔不是软弱，而是精准拿捏分寸后的从容。你让身边的人觉得「待着挺舒服」。',
      traits: ['审美在线', '分寸高手', '细腻共情', '松弛氛围'],
      sanhe: ['sheep', 'pig'], liuhe: 'dog', lucky: ['花园', '下午茶', '丝绒质感'] },
    { id: 'dragon', name: '龙', en: 'Dragon', emoji: '🐲', branch: '辰', wuxing: '土', img: './assets/zodiac/cn-dragon.webp',
      desc: '自带主角光环的行动派。你不甘心只做观众，习惯把普通日子过出史诗感。运气常眷顾「已经在路上」的你。',
      traits: ['主角气场', '大格局', '行动如龙', '不服就上'],
      sanhe: ['rat', 'monkey'], liuhe: 'rooster', lucky: ['舞台', '开门红', '高空视野'] },
    { id: 'snake', name: '蛇', en: 'Snake', emoji: '🐍', branch: '巳', wuxing: '火', img: './assets/zodiac/cn-snake.webp',
      desc: '安静的深度思考者。你不抢话，但每一句都有分量。直觉敏锐得近乎读心，讨厌被催促，讨厌被低估。',
      traits: ['深度思考', '直觉读心', '优雅克制', '一击必中'],
      sanhe: ['ox', 'rooster'], liuhe: 'monkey', lucky: ['独处时间', '暗色质感', '深夜复盘'] },
    { id: 'horse', name: '马', en: ' Horse', emoji: '🐴', branch: '午', wuxing: '火', img: './assets/zodiac/cn-horse.webp',
      desc: '自由的迁徙者。你需要「动」才能思考，一停下来就焦虑。热情来得快去得也快，但你永远在路上。',
      traits: ['自由灵魂', '热情爆发', '抗束缚', '在路上'],
      sanhe: ['tiger', 'dog'], liuhe: 'sheep', lucky: ['旷野', '引擎声', '说走就走'] },
    { id: 'sheep', name: '羊', en: 'Sheep', emoji: '🐑', branch: '未', wuxing: '土', img: './assets/zodiac/cn-goat.webp',
      desc: '温柔的疗愈者。你的存在本身就让人安心，擅长把尖锐的世界泡软一点。你需要被温柔以待，也值得被温柔以待。',
      traits: ['温柔疗愈', '审美柔软', '细腻体贴', '治愈系'],
      sanhe: ['rabbit', 'pig'], liuhe: 'horse', lucky: ['毛绒织物', '雨天窗边', '慢节奏'] },
    { id: 'monkey', name: '猴', en: 'Monkey', emoji: '🐵', branch: '申', wuxing: '金', img: './assets/zodiac/cn-monkey.webp',
      desc: '机灵的解题高手。你能在规则里找到漏洞，在死局里找到玩法。讨厌无聊，热爱把复杂问题拆成乐高。',
      traits: ['解题高手', '玩心很重', '社交天才', '随机应变'],
      sanhe: ['rat', 'dragon'], liuhe: 'snake', lucky: ['新玩具', '密室逃脱', '即兴发挥'] },
    { id: 'rooster', name: '鸡', en: 'Rooster', emoji: '🐔', branch: '酉', wuxing: '金', img: './assets/zodiac/cn-rooster.webp',
      desc: '精致的自我管理者。你对自己要求极高，审美在线到苛刻。对外体面周到，对内有一套严格的自我评分系统。',
      traits: ['精致自律', '审美苛刻', '体面担当', '准时强迫症'],
      sanhe: ['ox', 'snake'], liuhe: 'dragon', lucky: ['镜子', '清单', '清晨第一缕光'] },
    { id: 'dog', name: '狗', en: 'Dog', emoji: '🐶', branch: '戌', wuxing: '土', img: './assets/zodiac/cn-dog.webp',
      desc: '忠诚的守护者。你认定的朋友，会被你用行动照顾到底。表面大大咧咧，内心有一杆极准的正义秤。',
      traits: ['忠诚护短', '正义感强', '行动可靠', '直觉报警器'],
      sanhe: ['tiger', 'horse'], liuhe: 'rabbit', lucky: ['老朋友', '晴天散步', '被需要的感觉'] },
    { id: 'pig', name: '猪', en: 'Pig', emoji: '🐷', branch: '亥', wuxing: '水', img: './assets/zodiac/cn-pig.webp',
      desc: '踏实的幸福哲学家。你深谙「日子是过出来的，不是熬出来的」。你不争不抢，但该来的都会来。',
      traits: ['知足常乐', '好运体质', '实在靠谱', '美食家'],
      sanhe: ['sheep', 'rabbit'], liuhe: 'tiger', lucky: ['热水澡', '美食', '不设防的午睡'] }
  ];

  const SANHE_NAME = { rat: '鼠', ox: '牛', tiger: '虎', rabbit: '兔', dragon: '龙', snake: '蛇', horse: '马', sheep: '羊', monkey: '猴', rooster: '鸡', dog: '狗', pig: '猪' };
  const LIUHE_NAME = { rat: '鼠', ox: '牛', tiger: '虎', rabbit: '兔', dragon: '龙', snake: '蛇', horse: '马', sheep: '羊', monkey: '猴', rooster: '鸡', dog: '狗', pig: '猪' };

  window.UNSURE_SHENGXIAO = ANIMALS;
  window.UNSURE_SHENGXIAO_NAME = SANHE_NAME;
  window.UNSURE_SHENGXIAO_LIUHE = LIUHE_NAME;
})();
