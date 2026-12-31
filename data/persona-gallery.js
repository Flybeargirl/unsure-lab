/**
 * UNSURE LAB 6.1 · 30 Original Illustrated Persona Dossiers (16 MBTI + 9 Enneagram + 5 Soul Animals) Illustrated Persona Dossiers (20-35 Contemporary Series)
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
,
  ENNEA_T1: {
    code: 'ENNEA_T1',
    displayBadge: '1号 · 完美型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 完美型',
    accent: '#4F46E5',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #EEF2FF 58%, #E0E7FF 100%)',
    title: '秩序校正师',
    nickname: '1号 · 细节控清道夫',
    tagline: '不是故意挑刺，是眼睛自带像素级对齐网格，看到差一点点就忍不住帮它改顺。',
    img: './assets/personas/ennea-t1.webp',
    props: ['黄铜细尖钢笔', '网格手账本', '金丝圆框眼镜'],
    stack: [
      { fn: '原则', name: '内在标准 · 对错明晰', pct: 95 },
      { fn: '自驱', name: '持续打磨 · 追求妥帖', pct: 90 },
      { fn: '克制', name: '情绪自律 · 理性优先', pct: 84 },
      { fn: '松弛', name: '放过小错 · 允许留白', pct: 42 }
    ],
    vitals: [
      { label: '标准洁癖', pct: 94, note: '交出去的东西必须先过自己这关' },
      { label: '靠谱指数', pct: 96, note: '答应的事一定保质保量收口' },
      { label: '松弛练习', pct: 46, note: '正在学着把 80 分也当成完成' }
    ],
    bestPairs: ['ENNEA_T7', 'ENNEA_T9'],
    linkedQuizzes: ['enneagram', 'mbti-deep', 'work-battery']
  },
  ENNEA_T2: {
    code: 'ENNEA_T2',
    displayBadge: '2号 · 助人型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 助人型',
    accent: '#E11D48',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FFF1F2 58%, #FFE4E6 100%)',
    title: '暖光共情者',
    nickname: '2号 · 随身小太阳',
    tagline: '顺手多买一杯热拿铁是本能，只是偶尔也希望有人先问一句「你今天累不累」。',
    img: './assets/personas/ennea-t2.webp',
    props: ['双杯热拿铁提袋', '洋甘菊小花束', '杏粉麻花开衫'],
    stack: [
      { fn: '共情', name: '情绪感应 · 瞬时接住', pct: 96 },
      { fn: '联结', name: '关系维系 · 主动给暖', pct: 92 },
      { fn: '付出', name: '行动照料 · 记住偏好', pct: 89 },
      { fn: '边界', name: '先顾自己 · 学会拒绝', pct: 40 }
    ],
    vitals: [
      { label: '共情雷达', pct: 95, note: '空气凉了半度第一个递外套' },
      { label: '人缘暖度', pct: 92, note: '朋友难过时最想拨通的号码' },
      { label: '拒绝难度', pct: 84, note: '先答应再看日程是高频习惯' }
    ],
    bestPairs: ['ENNEA_T4', 'ENNEA_T8'],
    linkedQuizzes: ['enneagram', 'people-pleaser', 'attachment']
  },
  ENNEA_T3: {
    code: 'ENNEA_T3',
    displayBadge: '3号 · 成就型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 成就型',
    accent: '#D97706',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FFFBEB 58%, #FEF3C7 100%)',
    title: '闪耀破局者',
    nickname: '3号 · 进度条卷王',
    tagline: '一手冰美式一手里程碑，最迷人的瞬间永远是把不可能的目标漂亮落地。',
    img: './assets/personas/ennea-t3.webp',
    props: ['香槟色西装外套', '冰浓缩咖啡', '极简腕表'],
    stack: [
      { fn: '目标', name: '结果导向 · 精准拆解', pct: 96 },
      { fn: '效率', name: '高频推进 · 快速迭代', pct: 93 },
      { fn: '呈现', name: '气场管理 · 擅长表达', pct: 88 },
      { fn: '停顿', name: '放空发呆 · 不看产出', pct: 38 }
    ],
    vitals: [
      { label: '执行推进', pct: 96, note: '给一个截止日就能拉出整套方案' },
      { label: '抗压韧性', pct: 89, note: '越关键的场子越稳得住' },
      { label: '休息负罪', pct: 76, note: '周末躺平两小时就开始找事做' }
    ],
    bestPairs: ['ENNEA_T6', 'ENNEA_T9'],
    linkedQuizzes: ['enneagram', 'work-battery', 'money-script']
  },
  ENNEA_T4: {
    code: 'ENNEA_T4',
    displayBadge: '4号 · 自我型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 自我型',
    accent: '#7C3AED',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FAF5FF 58%, #F3E8FF 100%)',
    title: '浪漫造梦师',
    nickname: '4号 · 胶片诗人',
    tagline: '宁可小众也不愿被复制粘贴，把生活里每一帧细微情绪都洗成独家底片。',
    img: './assets/personas/ennea-t4.webp',
    props: ['复古胶片相机', '布面诗集手账', '极简银耳骨夹'],
    stack: [
      { fn: '审美', name: '氛围捕捉 · 独特品味', pct: 97 },
      { fn: '深情', name: '情绪深度 · 拒绝敷衍', pct: 93 },
      { fn: '本真', name: '忠于自我 · 反抗模板', pct: 91 },
      { fn: '抽离', name: '情绪止损 · 轻装翻篇', pct: 44 }
    ],
    vitals: [
      { label: '审美敏锐', pct: 96, note: '连咖啡杯的配色都能决定当天心情' },
      { label: '共鸣阈值', pct: 91, note: '遇到懂自己的人瞬间打开话匣' },
      { label: '情绪波动', pct: 82, note: '黄昏和雨声自带滤镜加成' }
    ],
    bestPairs: ['ENNEA_T1', 'ENNEA_T9'],
    linkedQuizzes: ['enneagram', 'hsp-sensory', 'inner-child']
  },
  ENNEA_T5: {
    code: 'ENNEA_T5',
    displayBadge: '5号 · 理智型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 理智型',
    accent: '#0F766E',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F0FDFA 58%, #CCFBF1 100%)',
    title: '安静观察者',
    nickname: '5号 · 降噪脑洞库',
    tagline: '没把底层原理盘清楚前绝不乱发言，独处三小时就能满血复活。',
    img: './assets/personas/ennea-t5.webp',
    props: ['银色头戴降噪耳机', '精装星图典籍', '玳瑁圆框眼镜'],
    stack: [
      { fn: '洞察', name: '原理拆解 · 独立建模', pct: 96 },
      { fn: '专注', name: '深度钻研 · 沉浸心流', pct: 92 },
      { fn: '节俭', name: '精力守恒 · 减少内耗', pct: 88 },
      { fn: '即兴', name: '边做边试 · 先动起来', pct: 43 }
    ],
    vitals: [
      { label: '知识储备', pct: 95, note: '冷门领域一聊就是两小时干货' },
      { label: '独处回血', pct: 97, note: '戴上耳机世界立刻安静' },
      { label: '社交能耗', pct: 86, note: '无主题闲聊十分钟电量告急' }
    ],
    bestPairs: ['ENNEA_T8', 'ENNEA_T2'],
    linkedQuizzes: ['enneagram', 'mbti-deep', 'animal-archetype']
  },
  ENNEA_T6: {
    code: 'ENNEA_T6',
    displayBadge: '6号 · 忠诚型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 忠诚型',
    accent: '#0284C7',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F0F9FF 58%, #E0F2FE 100%)',
    title: '守护预案师',
    nickname: '6号 · 晴天带伞派',
    tagline: '帆布包里常备折叠伞和 Plan B，不是胆小，是想把在意的人都稳稳兜住。',
    img: './assets/personas/ennea-t6.webp',
    props: ['帆布托特包', '晴雨折叠伞', '黄铜钥匙扣'],
    stack: [
      { fn: '预案', name: '风险预演 · 提前兜底', pct: 95 },
      { fn: '忠诚', name: '重诺守信 · 长期主义', pct: 94 },
      { fn: '警觉', name: '细节排查 · 识别漏洞', pct: 88 },
      { fn: '盲信', name: '随遇而安 · 放手一搏', pct: 41 }
    ],
    vitals: [
      { label: '靠谱兜底', pct: 96, note: '出游攻略和应急物品全归你管' },
      { label: '忠诚指数', pct: 95, note: '认定的朋友十年不掉线' },
      { label: '脑内演习', pct: 84, note: '出发前总要再确认一次门锁' }
    ],
    bestPairs: ['ENNEA_T9', 'ENNEA_T3'],
    linkedQuizzes: ['enneagram', 'attachment', 'family-script']
  },
  ENNEA_T7: {
    code: 'ENNEA_T7',
    displayBadge: '7号 · 活跃型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 活跃型',
    accent: '#EA580C',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FFF7ED 58%, #FFEDD5 100%)',
    title: '多巴胺探险家',
    nickname: '7号 · 快乐永动机',
    tagline: '人生清单永远写不完，刚拍完这家宝藏甜品店，已经在策划下周末去哪看海。',
    img: './assets/personas/ennea-t7.webp',
    props: ['薄荷拍立得', '双球意式冰淇淋', '橘白条纹针织'],
    stack: [
      { fn: '好奇', name: '尝新雷达 · 灵感不断', pct: 97 },
      { fn: '乐观', name: '情绪转化 · 自带阳光', pct: 93 },
      { fn: '自由', name: '拒绝锁死 · 保留选项', pct: 91 },
      { fn: '收口', name: '耐住枯燥 · 坚持收尾', pct: 45 }
    ],
    vitals: [
      { label: '快乐浓度', pct: 96, note: '有你在的局永远不会冷场' },
      { label: '尝新行动力', pct: 94, note: '看到新玩法十分钟就能成行' },
      { label: '专注续航', pct: 52, note: '同时开 5 个坑是日常常态' }
    ],
    bestPairs: ['ENNEA_T5', 'ENNEA_T1'],
    linkedQuizzes: ['enneagram', 'animal-archetype', 'riasec']
  },
  ENNEA_T8: {
    code: 'ENNEA_T8',
    displayBadge: '8号 · 领袖型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 领袖型',
    accent: '#B91C1C',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FEF2F2 58%, #FEE2E2 100%)',
    title: '掌舵守护者',
    nickname: '8号 · 直球大女主',
    tagline: '不爱弯弯绕绕也不怕担责，只要站我身后，风雨我来挡、主意我来拍。',
    img: './assets/personas/ennea-t8.webp',
    props: ['冰黑美式', '利落短款毛呢西装', '极简金耳环'],
    stack: [
      { fn: '决断', name: '当机立断 · 直接破局', pct: 96 },
      { fn: '护短', name: '罩住自己人 · 仗义兜底', pct: 94 },
      { fn: '主权', name: '拒绝拿捏 · 边界铁壁', pct: 92 },
      { fn: '示弱', name: '卸下盔甲 · 表达柔软', pct: 39 }
    ],
    vitals: [
      { label: '控场气场', pct: 96, note: '一进会议室节奏自动对齐' },
      { label: '直球爽快', pct: 94, note: '最讨厌阴阳怪气和拖泥带水' },
      { label: '柔软隐藏', pct: 85, note: '外冷内热只对信任的人露底' }
    ],
    bestPairs: ['ENNEA_T2', 'ENNEA_T5'],
    linkedQuizzes: ['enneagram', 'disc', 'dark-moral']
  },
  ENNEA_T9: {
    code: 'ENNEA_T9',
    displayBadge: '9号 · 和平型',
    series: 'enneagram',
    sourceQuizId: 'enneagram',
    stackTitle: '九型动机能量四维',
    guild: 'ENNEA',
    guildName: '九型动机 · 和平型',
    accent: '#059669',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #ECFDF5 58%, #D1FAE5 100%)',
    title: '松弛调频师',
    nickname: '9号 · 氛围稳压器',
    tagline: '捧一杯热乌龙茶慢悠悠听你讲完，世界再吵，待在你身边就会自动静音。',
    img: './assets/personas/ennea-t9.webp',
    props: ['粗陶热乌龙茶杯', '薄荷灰针织围巾', '燕麦色软毛衣'],
    stack: [
      { fn: '包容', name: '接纳多元 · 化解对立', pct: 96 },
      { fn: '松弛', name: '情绪稳态 · 不急不躁', pct: 93 },
      { fn: '倾听', name: '温柔在场 · 治愈陪伴', pct: 90 },
      { fn: '表态', name: '明确说不 · 坚持己见', pct: 44 }
    ],
    vitals: [
      { label: '治愈松弛', pct: 97, note: '自带降噪与舒缓空气的魔力' },
      { label: '情绪稳定', pct: 93, note: '很少发火，但底线其实很清楚' },
      { label: '选择拖延', pct: 74, note: '「我都行」背后其实藏着小偏好' }
    ],
    bestPairs: ['ENNEA_T3', 'ENNEA_T6'],
    linkedQuizzes: ['enneagram', 'people-pleaser', 'animal-archetype']
  },

  ANIMAL_OWL: {
    code: 'ANIMAL_OWL',
    displayBadge: '灵魂动物 · 猫头鹰',
    series: 'animal',
    sourceQuizId: 'animal-archetype',
    stackTitle: '灵魂动物本能四维',
    guild: 'ANIMAL',
    guildName: '灵魂动物 · 银雪猫头鹰',
    accent: '#475569',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F8FAFC 58%, #E2E8F0 100%)',
    title: '银雪猫头鹰',
    nickname: '高枝守夜观测者',
    tagline: '安静栖在最高枝头，不吵不闹，却把整片森林的暗流看得一清二楚。',
    img: './assets/personas/animal-owl.webp',
    props: ['银灰羊绒大衣', '金色眼瞳雪鸮', '凌晨两点月光'],
    stack: [
      { fn: '独行', name: '高冷领地 · 享受静谧', pct: 94 },
      { fn: '敏锐', name: '夜视洞察 · 看穿本质', pct: 96 },
      { fn: '克制', name: '情绪留白 · 极少失态', pct: 86 },
      { fn: '群居', name: '热闹社交 · 随波逐流', pct: 34 }
    ],
    vitals: [
      { label: '洞察锐度', pct: 96, note: '三句话就能听出对方没说出口的意思' },
      { label: '独立领地', pct: 93, note: '精神世界丰盈，一个人也能过得极好' },
      { label: '深夜清醒', pct: 91, note: '夜深人静才是大脑最高频的时段' }
    ],
    bestPairs: ['ANIMAL_FOX', 'ANIMAL_WHALE'],
    linkedQuizzes: ['animal-archetype', 'mbti-deep', 'soul-city']
  },
  ANIMAL_FOX: {
    code: 'ANIMAL_FOX',
    displayBadge: '灵魂动物 · 赤狐',
    series: 'animal',
    sourceQuizId: 'animal-archetype',
    stackTitle: '灵魂动物本能四维',
    guild: 'ANIMAL',
    guildName: '灵魂动物 · 微光赤狐',
    accent: '#D97706',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #FFFBEB 58%, #FDE68A 100%)',
    title: '微光赤狐',
    nickname: '灵动机敏破局者',
    tagline: '聪明、敏锐、带一点恰到好处的狡黠，总能用最轻巧的方式四两拨千斤。',
    img: './assets/personas/animal-fox.webp',
    props: ['焦糖羊毛风衣', '白尖尾赤狐', '微光灵感火花'],
    stack: [
      { fn: '机智', name: '快速应变 · 拆招高手', pct: 96 },
      { fn: '探索', name: '好奇漫游 · 拒绝死板', pct: 92 },
      { fn: '魅力', name: '分寸拿捏 · 自带磁场', pct: 88 },
      { fn: '守旧', name: '按部就班 · 墨守成规', pct: 32 }
    ],
    vitals: [
      { label: '破局灵气', pct: 96, note: '别人卡壳的地方你总能找到小路' },
      { label: '社交游刃', pct: 89, note: '既能热络聊天也能优雅抽身' },
      { label: '自由渴望', pct: 93, note: '最怕被条条框框拴住手脚' }
    ],
    bestPairs: ['ANIMAL_OWL', 'ANIMAL_OTTER'],
    linkedQuizzes: ['animal-archetype', 'enneagram', 'love-spectrum']
  },
  ANIMAL_OTTER: {
    code: 'ANIMAL_OTTER',
    displayBadge: '灵魂动物 · 水獭',
    series: 'animal',
    sourceQuizId: 'animal-archetype',
    stackTitle: '灵魂动物本能四维',
    guild: 'ANIMAL',
    guildName: '灵魂动物 · 潮汐小水獭',
    accent: '#0D9488',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F0FDFA 58%, #CCFBF1 100%)',
    title: '潮汐小水獭',
    nickname: '暖心牵手治愈派',
    tagline: '既能独自漂浮晒太阳，也能牵着在乎的人的手安稳入睡，兜里永远藏着心爱的小石子。',
    img: './assets/personas/animal-otter.webp',
    props: ['海盐薄荷毛衣', '心爱小白石子', '午后海湾暖阳'],
    stack: [
      { fn: '治愈', name: '温柔亲和 · 情绪安抚', pct: 97 },
      { fn: '联结', name: '珍视羁绊 · 温暖陪伴', pct: 93 },
      { fn: '玩心', name: '生活情趣 · 享受当下', pct: 89 },
      { fn: '锋芒', name: '冷酷对抗 · 强硬防备', pct: 35 }
    ],
    vitals: [
      { label: '治愈指数', pct: 97, note: '一个微笑就能把紧绷的气氛融化' },
      { label: '情感黏度', pct: 90, note: '对认定的人极度温柔长情' },
      { label: '松弛幸福', pct: 94, note: '很擅长在琐碎日常里捡到小确幸' }
    ],
    bestPairs: ['ANIMAL_FOX', 'ANIMAL_WHALE'],
    linkedQuizzes: ['animal-archetype', 'attachment', 'soul-city']
  },
  ANIMAL_LEOPARD: {
    code: 'ANIMAL_LEOPARD',
    displayBadge: '灵魂动物 · 雪豹',
    series: 'animal',
    sourceQuizId: 'animal-archetype',
    stackTitle: '灵魂动物本能四维',
    guild: 'ANIMAL',
    guildName: '灵魂动物 · 雪山独行豹',
    accent: '#334155',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #F1F5F9 58%, #E2E8F0 100%)',
    title: '雪山独行豹',
    nickname: '高海拔克制贵族',
    tagline: '冷冽克制、极度珍视领地感，从不为了合群而降低自己的海拔。',
    img: './assets/personas/animal-leopard.webp',
    props: ['霜灰高领大衣', '银斑雪豹伙伴', '雪顶独行边界'],
    stack: [
      { fn: '边界', name: '领地主权 · 绝不迁就', pct: 97 },
      { fn: '定力', name: '冷静笃定 · 独立前行', pct: 94 },
      { fn: '爆发', name: '蓄力一击 · 关键果决', pct: 88 },
      { fn: '迎合', name: '委曲求全 · 刷存在感', pct: 26 }
    ],
    vitals: [
      { label: '边界强度', pct: 97, note: '不消耗自己也不打扰别人' },
      { label: '独立海拔', pct: 95, note: '独处越久内心越清明稳固' },
      { label: '慢热真心', pct: 88, note: '极少敞开心扉，一旦认可极度护短' }
    ],
    bestPairs: ['ANIMAL_OWL', 'ANIMAL_WHALE'],
    linkedQuizzes: ['animal-archetype', 'mbti-deep', 'values-spectrum']
  },
  ANIMAL_WHALE: {
    code: 'ANIMAL_WHALE',
    displayBadge: '灵魂动物 · 蓝鲸',
    series: 'animal',
    sourceQuizId: 'animal-archetype',
    stackTitle: '灵魂动物本能四维',
    guild: 'ANIMAL',
    guildName: '灵魂动物 · 深海蓝鲸',
    accent: '#2563EB',
    bgSoft: 'linear-gradient(155deg, #FFFFFF 0%, #EFF6FF 58%, #DBEAFE 100%)',
    title: '深海蓝鲸',
    nickname: '52Hz 辽阔共鸣者',
    tagline: '频率独特而辽阔，不急着被所有人听见，只等待能听懂你 52Hz 歌声的同类。',
    img: './assets/personas/animal-whale.webp',
    props: ['深海靛蓝毛衣', '52Hz 微光蓝鲸', '静谧星尘频率'],
    stack: [
      { fn: '辽阔', name: '精神深度 · 宏大想象', pct: 96 },
      { fn: '温柔', name: '无声善意 · 包容万物', pct: 93 },
      { fn: '共鸣', name: '灵魂同频 · 拒绝浅交', pct: 91 },
      { fn: '喧嚣', name: '追逐热闹 · 浮躁迎合', pct: 30 }
    ],
    vitals: [
      { label: '灵魂深度', pct: 97, note: '总在思考时间、意义与远方' },
      { label: '同频执念', pct: 92, note: '宁缺毋滥，遇到懂你的人一眼万年' },
      { label: '内在宁静', pct: 90, note: '情绪如深海潮汐，表面波澜不惊' }
    ],
    bestPairs: ['ANIMAL_OTTER', 'ANIMAL_OWL'],
    linkedQuizzes: ['animal-archetype', 'hsp-sensory', 'soul-city']
  }

};

window.UNSURE_PERSONA_LIST = Object.values(window.UNSURE_PERSONAS);
