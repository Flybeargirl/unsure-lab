/**
 * UNSURE LAB 6.0 · 16 Original MBTI Illustrated Persona Dossiers (20-35 Contemporary Series)
 * Each persona pairs an original 3:4 editorial portrait with witty nicknames, lifestyle props,
 * Jungian cognitive function strength bars, youth vitals, and cross-test links.
 */
window.UNSURE_PERSONAS = {
  INTJ: {
    code: 'INTJ',
    guild: 'NT',
    guildName: '紫人智识派',
    accent: '#6D28D9',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F5F3FF 58%, #EDE9FE 100%)',
    title: '幕后棋局建筑师',
    nickname: '紫老头 · 冷静规划狂',
    tagline: '表面安静喝美式，脑内已经把未来三年的 B 计划和 C 计划都推演完了。',
    img: './assets/personas/intj.webp',
    props: ['哑光黑咖啡', '白瓷国际象棋', '三套备用方案'],
    stack: [
      { fn: 'Ni', name: '内倾直觉 · 趋势洞察', pct: 94 },
      { fn: 'Te', name: '外倾思考 · 结构推进', pct: 86 },
      { fn: 'Fi', name: '内倾情感 · 隐藏底线', pct: 64 },
      { fn: 'Se', name: '外倾感觉 · 即兴体验', pct: 36 }
    ],
    vitals: [
      { label: '社交电量', pct: 28, note: '熟人局话密，无效寒暄秒耗电' },
      { label: '脑内推演', pct: 96, note: '走路都在复盘和建模' },
      { label: '抗内耗力', pct: 78, note: '一旦想通逻辑立刻止损' }
    ],
    bestPairs: ['ENFP', 'ENTP'],
    linkedQuizzes: ['enneagram', 'work-battery', 'values-spectrum']
  },
  INTP: {
    code: 'INTP',
    guild: 'NT',
    guildName: '紫人智识派',
    accent: '#7C3AED',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F5F3FF 58%, #F3E8FF 100%)',
    title: '熬夜逻辑药水姐',
    nickname: '药水姐 · 脑内实验室宅',
    tagline: '白天放空摸鱼像断网，凌晨两点突然想通一个绝妙的底层逻辑。',
    img: './assets/personas/intp.webp',
    props: ['冒泡星云烧瓶', '贴满便利贴的手账', '凌晨两点的灵感'],
    stack: [
      { fn: 'Ti', name: '内倾思考 · 逻辑解构', pct: 95 },
      { fn: 'Ne', name: '外倾直觉 · 跨界脑洞', pct: 88 },
      { fn: 'Si', name: '内倾感觉 · 细节归档', pct: 52 },
      { fn: 'Fe', name: '外倾情感 · 社交雷达', pct: 34 }
    ],
    vitals: [
      { label: '社交电量', pct: 24, note: '线上秒回段子，线下只想宅家' },
      { label: '脑内推演', pct: 95, note: '浏览器常年开 68 个标签页' },
      { label: '抗内耗力', pct: 72, note: '用理性拆解情绪，偶尔卡死循环' }
    ],
    bestPairs: ['ENTJ', 'ENFJ'],
    linkedQuizzes: ['enneagram', 'persona-gap', 'hsp-sensory']
  },
  ENTJ: {
    code: 'ENTJ',
    guild: 'NT',
    guildName: '紫人智识派',
    accent: '#5B21B6',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F3E8FF 58%, #EDE9FE 100%)',
    title: '气场全开总指挥',
    nickname: '紫指挥 · 进度推进姐',
    tagline: '最怕磨叽和画大饼，一手冰美式一手排期表，带你把事干成。',
    img: './assets/personas/entj.webp',
    props: ['冰美式续命', '钢笔日程夹板', '清晰 KPI 节点'],
    stack: [
      { fn: 'Te', name: '外倾思考 · 高效统筹', pct: 95 },
      { fn: 'Ni', name: '内倾直觉 · 战略远见', pct: 85 },
      { fn: 'Se', name: '外倾感觉 · 临场决断', pct: 68 },
      { fn: 'Fi', name: '内倾情感 · 隐秘柔软', pct: 40 }
    ],
    vitals: [
      { label: '社交电量', pct: 78, note: '高质量同频局越聊越燃' },
      { label: '脑内推演', pct: 90, note: '看到混乱就忍不住动手整理' },
      { label: '抗内耗力', pct: 88, note: '情绪来了先解决事情再复盘' }
    ],
    bestPairs: ['INTP', 'INFP'],
    linkedQuizzes: ['disc', 'work-battery', 'money-script']
  },
  ENTP: {
    code: 'ENTP',
    guild: 'NT',
    guildName: '紫人智识派',
    accent: '#7E22CE',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FAF5FF 58%, #F3E8FF 100%)',
    title: '反套路脑洞鬼才',
    nickname: '紫火花 · 梗王辩论家',
    tagline: '等等，先别急着按说明书来——我刚想到一个更绝的玩法！',
    img: './assets/personas/entp.webp',
    props: ['柔和色魔方', '挂脖无线耳机', '随时亮起的小灯泡'],
    stack: [
      { fn: 'Ne', name: '外倾直觉 · 无限发散', pct: 96 },
      { fn: 'Ti', name: '内倾思考 · 犀利拆台', pct: 86 },
      { fn: 'Fe', name: '外倾情感 · 幽默控场', pct: 66 },
      { fn: 'Si', name: '内倾感觉 · 重复执行', pct: 30 }
    ],
    vitals: [
      { label: '社交电量', pct: 84, note: '遇到旗鼓相当的对手能聊通宵' },
      { label: '脑内推演', pct: 94, note: '一天冒出 12 个跨界副业点子' },
      { label: '抗内耗力', pct: 82, note: '翻篇极快，自带自嘲解毒机制' }
    ],
    bestPairs: ['INFJ', 'INTJ'],
    linkedQuizzes: ['dark-moral', 'persona-gap', 'riasec']
  },

  INFJ: {
    code: 'INFJ',
    guild: 'NF',
    guildName: '绿人理想派',
    accent: '#059669',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #ECFDF5 58%, #D1FAE5 100%)',
    title: '深夜读心观察员',
    nickname: '温柔绿老头 · 灵魂提灯人',
    tagline: '表面安静得像背景板，其实一眼就看穿了房间里每个人的微表情。',
    img: './assets/personas/infj.webp',
    props: ['粗陶热茶杯', '小提灯手账本', '鼠尾草针织开衫'],
    stack: [
      { fn: 'Ni', name: '内倾直觉 · 深度预感', pct: 95 },
      { fn: 'Fe', name: '外倾情感 · 细腻共情', pct: 86 },
      { fn: 'Ti', name: '内倾思考 · 冷静抽离', pct: 68 },
      { fn: 'Se', name: '外倾感觉 · 感官过载', pct: 35 }
    ],
    vitals: [
      { label: '社交电量', pct: 34, note: '能演好社牛，回家必须彻底关机' },
      { label: '脑内推演', pct: 92, note: '一句语气变化能细品十分钟' },
      { label: '抗内耗力', pct: 58, note: '过度共情他人容易悄悄透支' }
    ],
    bestPairs: ['ENFP', 'ENTP'],
    linkedQuizzes: ['hsp-sensory', 'attachment', 'inner-child']
  },
  INFP: {
    code: 'INFP',
    guild: 'NF',
    guildName: '绿人理想派',
    accent: '#10B981',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F0FDF4 58%, #DCFCE7 100%)',
    title: '耳机造梦小蝴蝶',
    nickname: '小蝴蝶 · 精神乌托邦居民',
    tagline: '世界太吵没关系，戴上耳机翻开手账，我就回到自己的温柔宇宙。',
    img: './assets/personas/infp.webp',
    props: ['复古头戴耳机', '猫咪贴纸手账', '薄荷色小蝴蝶'],
    stack: [
      { fn: 'Fi', name: '内倾情感 · 真诚内核', pct: 96 },
      { fn: 'Ne', name: '外倾直觉 · 浪漫联想', pct: 87 },
      { fn: 'Si', name: '内倾感觉 · 怀旧滤镜', pct: 62 },
      { fn: 'Te', name: '外倾思考 · 现实落地', pct: 34 }
    ],
    vitals: [
      { label: '社交电量', pct: 26, note: '只对懂自己频率的人敞开心扉' },
      { label: '脑内推演', pct: 94, note: '睡前脑内循环一部文艺电影' },
      { label: '抗内耗力', pct: 48, note: '敏感细腻，需要温柔的边界保护' }
    ],
    bestPairs: ['ENFJ', 'ENTJ'],
    linkedQuizzes: ['inner-child', 'hsp-sensory', 'twelve-love']
  },
  ENFJ: {
    code: 'ENFJ',
    guild: 'NF',
    guildName: '绿人理想派',
    accent: '#047857',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #ECFDF5 58%, #DCFCE7 100%)',
    title: '暖光气氛总教练',
    nickname: '绿太阳 · 人间充电宝',
    tagline: '别怕，有我在呢——天生自带把每个人高光点亮的超能力。',
    img: './assets/personas/enfj.webp',
    props: ['暖手热拿铁', '明媚向日葵', '开心果绿西装'],
    stack: [
      { fn: 'Fe', name: '外倾情感 · 凝聚人心', pct: 95 },
      { fn: 'Ni', name: '内倾直觉 · 看见潜能', pct: 84 },
      { fn: 'Se', name: '外倾感觉 · 现场感染', pct: 66 },
      { fn: 'Ti', name: '内倾思考 · 独自复盘', pct: 42 }
    ],
    vitals: [
      { label: '社交电量', pct: 90, note: '照顾完所有人后才想起自己累了' },
      { label: '脑内推演', pct: 76, note: '总在替在意的人多想一步' },
      { label: '抗内耗力', pct: 66, note: '别把别人的课题全扛在自己肩上' }
    ],
    bestPairs: ['INFP', 'ISFP'],
    linkedQuizzes: ['people-pleaser', 'love-spectrum', 'enneagram']
  },
  ENFP: {
    code: 'ENFP',
    guild: 'NF',
    guildName: '绿人理想派',
    accent: '#16A34A',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F0FDF4 58%, #D1FAE5 100%)',
    title: '灵感漫游快乐小狗',
    nickname: '快乐小狗 · 星火漫游家',
    tagline: '刚拍到绝美日落、顺手冒出第 18 个新点子——快跟我去冒险！',
    img: './assets/personas/enfp.webp',
    props: ['复古胶片相机', '日落拍立得', '续命冰美式'],
    stack: [
      { fn: 'Ne', name: '外倾直觉 · 奇思妙想', pct: 96 },
      { fn: 'Fi', name: '内倾情感 · 赤诚热忱', pct: 86 },
      { fn: 'Te', name: '外倾思考 · 突发冲刺', pct: 58 },
      { fn: 'Si', name: '内倾感觉 · 琐碎日常', pct: 32 }
    ],
    vitals: [
      { label: '社交电量', pct: 88, note: '表面超级 E，回家躺平秒变 I' },
      { label: '脑内推演', pct: 89, note: '三分钟热度但每次都真心燃烧' },
      { label: '抗内耗力', pct: 64, note: '难过一阵子，遇到新鲜事立刻满血' }
    ],
    bestPairs: ['INTJ', 'INFJ'],
    linkedQuizzes: ['newyear-2027', 'attachment', 'values-spectrum']
  },

  ISTJ: {
    code: 'ISTJ',
    guild: 'SJ',
    guildName: '蓝人守护派',
    accent: '#1D4ED8',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #EFF6FF 58%, #DBEAFE 100%)',
    title: '秩序清单侠',
    nickname: '蓝卷王 · 精准守时官',
    tagline: '说好九点就八点五十五到，把每项打上勾是我最踏实的快乐。',
    img: './assets/personas/istj.webp',
    props: ['精准钢带腕表', '分类标签清单本', '雾霾蓝针织马甲'],
    stack: [
      { fn: 'Si', name: '内倾感觉 · 可靠经验', pct: 94 },
      { fn: 'Te', name: '外倾思考 · 稳健落地', pct: 88 },
      { fn: 'Fi', name: '内倾情感 · 默默重情', pct: 60 },
      { fn: 'Ne', name: '外倾直觉 · 突发变数', pct: 34 }
    ],
    vitals: [
      { label: '社交电量', pct: 42, note: '不爱虚头巴脑，只用行动证明靠谱' },
      { label: '脑内推演', pct: 74, note: '按步骤推进最安心，讨厌临时改需求' },
      { label: '抗内耗力', pct: 84, note: '稳如泰山，把焦虑拆成待办清单' }
    ],
    bestPairs: ['ESFP', 'ESTP'],
    linkedQuizzes: ['work-battery', 'money-script', 'riasec']
  },
  ISFJ: {
    code: 'ISFJ',
    guild: 'SJ',
    guildName: '蓝人守护派',
    accent: '#2563EB',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #EFF6FF 58%, #E0F2FE 100%)',
    title: '暖光小护士',
    nickname: '小护士 · 细节疗愈师',
    tagline: '你不经意提过的一句忌口或喜好，我其实一直都悄悄记在心里。',
    img: './assets/personas/isfj.webp',
    props: ['热蜂蜜洋甘菊茶', '创可贴收纳包', '海盐蓝针织开衫'],
    stack: [
      { fn: 'Si', name: '内倾感觉 · 细节记忆', pct: 94 },
      { fn: 'Fe', name: '外倾情感 · 温柔托底', pct: 87 },
      { fn: 'Ti', name: '内倾思考 · 务实判断', pct: 56 },
      { fn: 'Ne', name: '外倾直觉 · 未知试探', pct: 36 }
    ],
    vitals: [
      { label: '社交电量', pct: 48, note: '对亲近的人极度贴心，生人面前偏慢热' },
      { label: '脑内推演', pct: 78, note: '怕麻烦别人，常常先委屈自己' },
      { label: '抗内耗力', pct: 56, note: '学会温和说「不」后会轻松很多' }
    ],
    bestPairs: ['ESFP', 'ESTP'],
    linkedQuizzes: ['people-pleaser', 'family-script', 'attachment']
  },
  ESTJ: {
    code: 'ESTJ',
    guild: 'SJ',
    guildName: '蓝人守护派',
    accent: '#1E40AF',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #EFF6FF 58%, #DBEAFE 100%)',
    title: '进度条大管家',
    nickname: '蓝总管 · 效率推进王',
    tagline: '别光顾着叹气，列好表、分好工，下午五点前准保全部搞定！',
    img: './assets/personas/estj.webp',
    props: ['进度条规划板', '复古小喇叭', '海军蓝休闲西装'],
    stack: [
      { fn: 'Te', name: '外倾思考 · 秩序推进', pct: 95 },
      { fn: 'Si', name: '内倾感觉 · 规则底盘', pct: 86 },
      { fn: 'Ne', name: '外倾直觉 · 备选思路', pct: 54 },
      { fn: 'Fi', name: '内倾情感 · 嘴硬心软', pct: 38 }
    ],
    vitals: [
      { label: '社交电量', pct: 76, note: '团队定海神针，最怕低效扯皮' },
      { label: '脑内推演', pct: 68, note: '与其反复纠结，不如立刻执行验证' },
      { label: '抗内耗力', pct: 90, note: '执行力拉满，焦虑根本追不上你' }
    ],
    bestPairs: ['ISFP', 'ISTP'],
    linkedQuizzes: ['disc', 'work-battery', 'money-script']
  },
  ESFJ: {
    code: 'ESFJ',
    guild: 'SJ',
    guildName: '蓝人守护派',
    accent: '#0284C7',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F0F9FF 58%, #E0F2FE 100%)',
    title: '派对甜点主理人',
    nickname: '热心班长 · 社交暖场王',
    tagline: '大家坐这儿、甜点先尝一块——有你在的聚会永远不会冷场。',
    img: './assets/personas/esfj.webp',
    props: ['马卡龙甜点盘', '蝴蝶结伴手礼盒', '天蓝珍珠发夹'],
    stack: [
      { fn: 'Fe', name: '外倾情感 · 温暖照料', pct: 95 },
      { fn: 'Si', name: '内倾感觉 · 贴心周到', pct: 85 },
      { fn: 'Ne', name: '外倾直觉 · 制造惊喜', pct: 58 },
      { fn: 'Ti', name: '内倾思考 · 冷静留白', pct: 38 }
    ],
    vitals: [
      { label: '社交电量', pct: 92, note: '自带人脉磁场，最享受大家开心' },
      { label: '脑内推演', pct: 72, note: '会在意别人是不是真的满意' },
      { label: '抗内耗力', pct: 68, note: '被真诚反馈一句就能满血复活' }
    ],
    bestPairs: ['ISFP', 'ISTP'],
    linkedQuizzes: ['love-spectrum', 'people-pleaser', 'family-script']
  },

  ISTP: {
    code: 'ISTP',
    guild: 'SP',
    guildName: '黄人探险派',
    accent: '#B45309',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FFFBEB 58%, #FEF3C7 100%)',
    title: '酷飒极客修理工',
    nickname: '黄工匠 · 冷面动手狂',
    tagline: '少说废话，东西递我手里拆开看看，三分钟给你搞定。',
    img: './assets/personas/istp.webp',
    props: ['亮银活动扳手', '多功能折叠工具', '姜黄工装夹克'],
    stack: [
      { fn: 'Ti', name: '内倾思考 · 原理直觉', pct: 94 },
      { fn: 'Se', name: '外倾感觉 · 精准上手', pct: 89 },
      { fn: 'Ni', name: '内倾直觉 · 瞬间抓重点', pct: 64 },
      { fn: 'Fe', name: '外倾情感 · 懒得客套', pct: 32 }
    ],
    vitals: [
      { label: '社交电量', pct: 32, note: '独处极度自在，只爱实打实互动' },
      { label: '脑内推演', pct: 62, note: '不爱空想，动手试一次最直观' },
      { label: '抗内耗力', pct: 92, note: '情绪极其稳定，天塌下来先修好再说' }
    ],
    bestPairs: ['ESFJ', 'ESTJ'],
    linkedQuizzes: ['riasec', 'dark-moral', 'work-battery']
  },
  ISFP: {
    code: 'ISFP',
    guild: 'SP',
    guildName: '黄人探险派',
    accent: '#D97706',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FFFBEB 58%, #FEF9C3 100%)',
    title: '奶油氛围小画家',
    nickname: '小画家 · 审美捕手',
    tagline: '不爱被条条框框绑死，我只为眼前的晚霞、好听的歌和心动买单。',
    img: './assets/personas/isfp.webp',
    props: ['莫兰迪调色盘', '姜黄羊毛贝雷帽', '颜料帆布画裙'],
    stack: [
      { fn: 'Fi', name: '内倾情感 · 独特审美', pct: 94 },
      { fn: 'Se', name: '外倾感觉 · 当下敏锐', pct: 88 },
      { fn: 'Ni', name: '内倾直觉 · 灵光一现', pct: 62 },
      { fn: 'Te', name: '外倾思考 · 硬性排期', pct: 34 }
    ],
    vitals: [
      { label: '社交电量', pct: 38, note: '随性慢热，和舒服的人待着不用说话' },
      { label: '脑内推演', pct: 70, note: '内心戏很美，但不爱长篇大论解释' },
      { label: '抗内耗力', pct: 72, note: '去逛展、听歌或吹吹风就能自愈' }
    ],
    bestPairs: ['ENFJ', 'ESFJ'],
    linkedQuizzes: ['hsp-sensory', 'twelve-love', 'ancient-alter']
  },
  ESTP: {
    code: 'ESTP',
    guild: 'SP',
    guildName: '黄人探险派',
    accent: '#CA8A04',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FEFCE8 58%, #FEF08A 100%)',
    title: '墨镜滑板行动派',
    nickname: '墨镜哥 · 肾上腺素玩家',
    tagline: '纠结十分钟不如直接冲一分钟——车到山前我直接漂移过去！',
    img: './assets/personas/estp.webp',
    props: ['琥珀色墨镜', '涂鸦木质滑板', '明黄机能冲锋衣'],
    stack: [
      { fn: 'Se', name: '外倾感觉 · 临场反应', pct: 96 },
      { fn: 'Ti', name: '内倾思考 · 敏捷破局', pct: 84 },
      { fn: 'Fe', name: '外倾情感 · 街头魅力', pct: 70 },
      { fn: 'Ni', name: '内倾直觉 · 长期枯坐', pct: 34 }
    ],
    vitals: [
      { label: '社交电量', pct: 90, note: '聚会气氛发动机，越刺激越清醒' },
      { label: '脑内推演', pct: 40, note: '先干起来再动态微调，绝不纸上谈兵' },
      { label: '抗内耗力', pct: 94, note: '不隔夜记仇，快乐来得直接又痛快' }
    ],
    bestPairs: ['ISFJ', 'ISTJ'],
    linkedQuizzes: ['disc', 'dark-moral', 'money-script']
  },
  ESFP: {
    code: 'ESFP',
    guild: 'SP',
    guildName: '黄人探险派',
    accent: '#EA580C',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FFF7ED 58%, #FFEDD5 100%)',
    title: '派对闪光表演家',
    nickname: '显眼包 · 气氛天花板',
    tagline: '把普通周三过成嘉年华，世界很大，开心这件事绝不能等明天！',
    img: './assets/personas/esfp.webp',
    props: ['复古银色手麦', '派对彩带礼花', '向日葵黄开衫'],
    stack: [
      { fn: 'Se', name: '外倾感觉 · 鲜活体验', pct: 96 },
      { fn: 'Fi', name: '内倾情感 · 真性情', pct: 84 },
      { fn: 'Te', name: '外倾思考 · 爽快拍板', pct: 58 },
      { fn: 'Ni', name: '内倾直觉 · 沉闷说教', pct: 30 }
    ],
    vitals: [
      { label: '社交电量', pct: 96, note: '有光有音乐有朋友就能无限续航' },
      { label: '脑内推演', pct: 46, note: '活在当下，情绪来得热烈去得也快' },
      { label: '抗内耗力', pct: 84, note: '一顿好吃的加一场大笑治愈 90% 烦恼' }
    ],
    bestPairs: ['ISFJ', 'ISTJ'],
    linkedQuizzes: ['newyear-2027', 'love-spectrum', 'persona-gap']
  }
};

window.UNSURE_PERSONA_LIST = Object.values(window.UNSURE_PERSONAS);
