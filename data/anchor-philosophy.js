/**
 * UNSURE LAB 4.0 · 人格锚定与暗面哲学矩阵
 * 灵魂动物原型(图文卡) / 本命城市(图文色卡) / 影视动漫灵魂角色(图文卡) / 七宗罪VS七美德 / 黑暗三角×道德阵营(真二维象限)
 */
(function () {
  window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];

  // Reusable clean inline SVG scene art for Visual Engine (Zero external image dependency!)
  function sceneArt(type) {
    const map = {
      mountain: `<svg viewBox="0 0 120 70" width="96" height="56"><rect width="120" height="70" rx="10" fill="#EFF6FF"/><circle cx="92" cy="18" r="9" fill="#FDE68A"/><polygon points="10,64 46,20 82,64" fill="#93C5FD"/><polygon points="52,64 84,28 114,64" fill="#60A5FA"/></svg>`,
      sea: `<svg viewBox="0 0 120 70" width="96" height="56"><rect width="120" height="70" rx="10" fill="#ECFEFF"/><circle cx="32" cy="20" r="9" fill="#FDBA74"/><path d="M0 44 Q30 34 60 44 T120 44 L120 70 L0 70 Z" fill="#38BDF8"/><path d="M0 54 Q30 46 60 54 T120 54 L120 70 L0 70 Z" fill="#0284C7" opacity="0.6"/></svg>`,
      forest: `<svg viewBox="0 0 120 70" width="96" height="56"><rect width="120" height="70" rx="10" fill="#ECFDF5"/><circle cx="42" cy="34" r="18" fill="#6EE7B7"/><circle cx="76" cy="38" r="15" fill="#34D399"/><rect x="39" y="48" width="6" height="16" fill="#92400E"/><rect x="73" y="50" width="6" height="14" fill="#92400E"/></svg>`,
      night: `<svg viewBox="0 0 120 70" width="96" height="56"><rect width="120" height="70" rx="10" fill="#1E293B"/><path d="M74 16 A14 14 0 1 0 92 34 A11 11 0 1 1 74 16 Z" fill="#FEF08A"/><circle cx="28" cy="22" r="2" fill="#FFF"/><circle cx="44" cy="36" r="1.5" fill="#93C5FD"/><circle cx="96" cy="50" r="2" fill="#F472B6"/></svg>`,
      cafe: `<svg viewBox="0 0 120 70" width="96" height="56"><rect width="120" height="70" rx="10" fill="#FFF7ED"/><rect x="36" y="28" width="40" height="28" rx="8" fill="#FDBA74" stroke="#9A3412" stroke-width="2"/><path d="M76 34 C86 34 86 48 76 48" fill="none" stroke="#9A3412" stroke-width="2.5"/><path d="M48 16 Q52 22 48 25 M60 14 Q64 20 60 24" stroke="#FB923C" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
      neon: `<svg viewBox="0 0 120 70" width="96" height="56"><rect width="120" height="70" rx="10" fill="#F5F3FF"/><rect x="20" y="26" width="22" height="38" rx="3" fill="#818CF8"/><rect x="48" y="14" width="26" height="50" rx="3" fill="#6366F1"/><rect x="80" y="32" width="20" height="32" rx="3" fill="#F472B6"/></svg>`,
      book: `<svg viewBox="0 0 120 70" width="96" height="56"><rect width="120" height="70" rx="10" fill="#FEFCE8"/><rect x="26" y="18" width="34" height="38" rx="4" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/><rect x="60" y="18" width="34" height="38" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.8"/></svg>`,
      spark: `<svg viewBox="0 0 120 70" width="96" height="56"><rect width="120" height="70" rx="10" fill="#FFF1F2"/><polygon points="60,12 68,30 88,35 68,40 60,58 52,40 32,35 52,30" fill="#FB7185"/></svg>`
    };
    return map[type] || map.mountain;
  }

  // 13. 灵魂动物原型 (8题, 图文直觉多选引擎)
  window.UNSURE_QUIZZES.push({
    id: 'animal-archetype',
    title: '你的灵魂动物原型',
    shortTitle: '灵魂动物原型',
    category: 'anchor',
    categoryLabel: '人格锚定',
    engine: 'visual',
    theme: 'mint',
    avatarKey: 'ANIMAL',
    featured: true,
    badge: '图文直觉 · 8题',
    duration: '约 1.5 分钟',
    artifactName: '森林微章',
    artifactEmoji: '🦊',
    guideIntro: '抛开文字分析，直接凭画面直觉作答。8 组微光场景图卡，映射出你在自然界最同频的灵魂动物与隐藏本能。',
    guideTip: '第一眼觉得最舒服或最吸引你的画面，就是最准的答案。',
    dims: [
      { name: '独行清冷度', short: '独行', leftLabel: '群居温暖', rightLabel: '高冷孤傲' },
      { name: '敏锐机智度', short: '敏锐', leftLabel: '憨厚坦然', rightLabel: '洞察机灵' },
      { name: '治愈亲和度', short: '治愈', leftLabel: '锋芒酷感', rightLabel: '温柔治愈' },
      { name: '自由探索欲', short: '探索', leftLabel: '安稳守巢', rightLabel: '远方漫游' }
    ],
    questions: [
      { text: '如果现在瞬间传送到一处地方放空，你选：', options: [
        { label: '雪顶孤峰', sub: '安静高远', art: sceneArt('mountain'), weights: { 0: 3, 3: 2 } },
        { label: '日落海湾', sub: '辽阔自在', art: sceneArt('sea'), weights: { 3: 3, 2: 2 } },
        { label: '晨雾森林', sub: '秘境呼吸', art: sceneArt('forest'), weights: { 1: 2, 2: 3 } },
        { label: '星夜灯海', sub: '清醒独行', art: sceneArt('night'), weights: { 0: 2, 1: 3 } }
      ]},
      { text: '遇到陌生环境时，你的第一本能像：', options: [
        { label: '高处俯瞰', sub: '先摸清全局', art: sceneArt('night'), weights: { 0: 3, 1: 3 } },
        { label: '好奇试探', sub: '先嗅嗅新奇', art: sceneArt('spark'), weights: { 1: 2, 3: 3 } },
        { label: '找温暖角落', sub: '慢慢融进去', art: sceneArt('cafe'), weights: { 2: 3 } },
        { label: '穿梭人群', sub: '自在互动', art: sceneArt('neon'), weights: { 2: 2, 3: 2 } }
      ]},
      { text: '哪种日常画面最让你觉得「这就是幸福」？', options: [
        { label: '独享一杯热茶', sub: '不被打扰', art: sceneArt('cafe'), weights: { 0: 2, 2: 3 } },
        { label: '深夜翻一本好书', sub: '精神远游', art: sceneArt('book'), weights: { 0: 3, 1: 2 } },
        { label: '奔向未知海岸', sub: '风吹自由', art: sceneArt('sea'), weights: { 3: 3 } },
        { label: '灵光乍现瞬间', sub: '玩出新花样', art: sceneArt('spark'), weights: { 1: 3, 3: 2 } }
      ]},
      { text: '面对冲突或挑衅，你体内的本能反应是：', options: [
        { label: '冷眼转身', sub: '不值得耗神', art: sceneArt('mountain'), weights: { 0: 3 } },
        { label: '一针见血', sub: '精准反击', art: sceneArt('spark'), weights: { 1: 3 } },
        { label: '温和化解', sub: '不想伤和气', art: sceneArt('forest'), weights: { 2: 3 } },
        { label: '换个赛道', sub: '世界大得很', art: sceneArt('sea'), weights: { 3: 3 } }
      ]},
      { text: '在朋友眼里，你最不可替代的气质是：', options: [
        { label: '神秘通透', sub: '一眼看透本质', art: sceneArt('night'), weights: { 0: 2, 1: 3 } },
        { label: '松弛治愈', sub: '待着就安心', art: sceneArt('cafe'), weights: { 2: 3 } },
        { label: '灵动有趣', sub: '总有新点子', art: sceneArt('spark'), weights: { 1: 2, 3: 3 } },
        { label: '自由洒脱', sub: '不被世俗绑架', art: sceneArt('mountain'), weights: { 0: 3, 3: 2 } }
      ]},
      { text: '选一件随身带进梦里的信物：', options: [
        { label: '夜空星盘', sub: '洞察规律', art: sceneArt('night'), weights: { 1: 3, 0: 2 } },
        { label: '暖光茶盏', sub: '烟火温柔', art: sceneArt('cafe'), weights: { 2: 3 } },
        { label: '旧航海图', sub: '远方召唤', art: sceneArt('sea'), weights: { 3: 3 } },
        { label: '精装密卷', sub: '独自珍藏', art: sceneArt('book'), weights: { 0: 3, 1: 2 } }
      ]},
      { text: '你更偏爱一天中的哪个光影时刻？', options: [
        { label: '凌晨两点', sub: '万籁俱寂', art: sceneArt('night'), weights: { 0: 3, 1: 2 } },
        { label: '清晨薄雾', sub: '万物苏醒', art: sceneArt('forest'), weights: { 2: 3 } },
        { label: '午后暖阳', sub: '慵懒松弛', art: sceneArt('cafe'), weights: { 2: 2, 3: 2 } },
        { label: '暮色霓虹', sub: '故事开场', art: sceneArt('neon'), weights: { 1: 2, 3: 3 } }
      ]},
      { text: '如果用一种步伐形容你的人生节奏：', options: [
        { label: '高崖独步', sub: '慢但极稳', art: sceneArt('mountain'), weights: { 0: 3 } },
        { label: '轻盈跃迁', sub: '机敏灵巧', art: sceneArt('spark'), weights: { 1: 3, 3: 2 } },
        { label: '随波漂浮', sub: '温和自在', art: sceneArt('sea'), weights: { 2: 3, 3: 2 } },
        { label: '林间穿行', sub: '安静而坚定', art: sceneArt('forest'), weights: { 0: 2, 2: 2 } }
      ]}
    ],
    buildReport(scores) {
      const [solo, sharp, warm, free] = scores;
      const pick = solo >= 62 && sharp >= 60 ? { ak: 'ANIMAL_OWL', n: '银雪猫头鹰', q: '安静栖在最高枝头，不吵不闹，却把整片森林的暗流看得一清二楚。' }
        : sharp >= 62 && free >= 55 ? { ak: 'ANIMAL_FOX', n: '微光赤狐', q: '聪明、敏锐、带一点恰到好处的狡黠，总能用最轻巧的方式破局。' }
        : warm >= 62 && free >= 55 ? { ak: 'ANIMAL_OTTER', n: '潮汐小水獭', q: '既能独自漂浮晒太阳，也能牵着在乎的人的手安稳入睡。' }
        : solo >= 60 ? { ak: 'ANIMAL_LEOPARD', n: '雪山独行豹', q: '冷冽克制、极度珍视领地感，从不为了合群而降低自己的海拔。' }
        : { ak: 'ANIMAL_WHALE', n: '深海蓝鲸', q: '频率独特而辽阔，只等待能听懂你 52Hz 歌声的同类。' };
      return {
        avatarKey: pick.ak,
        kicker: '灵魂动物图腾档案',
        name: pick.n,
        quote: pick.q,
        tags: [solo >= 55 ? '独立领地感' : '温暖联结', sharp >= 55 ? '高敏洞察' : '松弛坦然', free >= 55 ? '远方探索者' : '守心自洽'],
        artifactName: '森林微章',
        artifactEmoji: '🦊'
      };
    }
  });

  // 14. 本命城市气质 (8题, 图文直觉多选)
  window.UNSURE_QUIZZES.push({
    id: 'soul-city',
    title: '你的本命城市气质',
    shortTitle: '本命城市气质',
    category: 'anchor',
    categoryLabel: '人格锚定',
    engine: 'visual',
    theme: 'blue',
    avatarKey: 'CITY',
    duration: '约 1.5 分钟',
    artifactName: '城市船票',
    artifactEmoji: '🎫',
    guideIntro: '有的灵魂属于京都的雨檐，有的属于东京的秩序霓虹，有的属于大理的松弛云海。8 组氛围画面，测出与你精神频率最契合的本命城市。',
    guideTip: '别想房价和通勤，纯粹凭「住进去会觉得呼吸很顺畅」的直觉选择。',
    dims: [
      { name: '都会活力度', short: '都会感', leftLabel: '慢城留白', rightLabel: '摩登脉搏' },
      { name: '人文静谧度', short: '人文感', leftLabel: '先锋未来', rightLabel: '古韵书卷' },
      { name: '自然松弛度', short: '松弛感', leftLabel: '高效紧绷', rightLabel: '山海慢活' },
      { name: '边界独立度', short: '边界感', leftLabel: '热络烟火', rightLabel: '清清爽爽' }
    ],
    questions: [
      { text: '推开清晨窗户，你最想看见的景色：', options: [
        { label: '错落玻璃天际线', sub: '现代秩序', art: sceneArt('neon'), weights: { 0: 3, 3: 2 } },
        { label: '青瓦古树与细雨', sub: '沉静诗意', art: sceneArt('forest'), weights: { 1: 3, 3: 2 } },
        { label: '云海雪山与清风', sub: '彻底松弛', art: sceneArt('mountain'), weights: { 2: 3 } },
        { label: '阳光海湾与灯塔', sub: '开阔自由', art: sceneArt('sea'), weights: { 2: 3, 1: 1 } }
      ]},
      { text: '周末下午三点，你最舒服的消磨方式：', options: [
        { label: '独立咖啡馆看书', sub: '静谧留白', art: sceneArt('cafe'), weights: { 1: 2, 3: 3 } },
        { label: '逛先锋展与买手店', sub: '高密审美', art: sceneArt('neon'), weights: { 0: 3, 1: 2 } },
        { label: '公园草坪发呆听风', sub: '慢调生活', art: sceneArt('forest'), weights: { 2: 3 } },
        { label: '旧书店淘冷门绝版', sub: '人文沉醉', art: sceneArt('book'), weights: { 1: 3, 3: 2 } }
      ]},
      { text: '你更偏爱哪种城市人际距离？', options: [
        { label: '礼貌克制互不打扰', sub: '高边界感', art: sceneArt('night'), weights: { 3: 3, 0: 2 } },
        { label: '巷口老板记得你口味', sub: '烟火人情', art: sceneArt('cafe'), weights: { 2: 2, 1: 2 } },
        { label: '随时能遇到怪才同好', sub: '多元碰撞', art: sceneArt('spark'), weights: { 0: 3 } },
        { label: '淡如水却真诚长久', sub: '君子之交', art: sceneArt('mountain'), weights: { 3: 2, 1: 2 } }
      ]},
      { text: '深夜十一点，你希望窗外是：', options: [
        { label: '永不打烊的便利店光', sub: '安全便利', art: sceneArt('neon'), weights: { 0: 3, 3: 2 } },
        { label: '能看见银河的静夜', sub: '远离喧嚣', art: sceneArt('night'), weights: { 2: 3, 3: 2 } },
        { label: '热气腾腾的宵夜摊', sub: '人间鲜活', art: sceneArt('cafe'), weights: { 2: 2, 0: 1 } },
        { label: '偶尔传来的微风树声', sub: '古雅安宁', art: sceneArt('forest'), weights: { 1: 3 } }
      ]},
      { text: '如果这座城市有专属配色，你选：', options: [
        { label: '冰川蓝 × 极简银', sub: '冷冽清醒', art: sceneArt('mountain'), weights: { 3: 3, 0: 2 } },
        { label: '暖陶白 × 抹茶绿', sub: '温润克制', art: sceneArt('forest'), weights: { 1: 3, 2: 2 } },
        { label: '晚霞橘 × 海盐青', sub: '浪漫自由', art: sceneArt('sea'), weights: { 2: 3 } },
        { label: '午夜靛 × 霓虹粉', sub: '鲜活摩登', art: sceneArt('neon'), weights: { 0: 3 } }
      ]},
      { text: '你对一座城市最不能妥协的底线：', options: [
        { label: '公共交通与效率必须稳', sub: '秩序控', art: sceneArt('neon'), weights: { 0: 3, 3: 2 } },
        { label: '必须有自然绿意与好空气', sub: '自然派', art: sceneArt('forest'), weights: { 2: 3 } },
        { label: '审美和文化密度不能太低', sub: '文艺派', art: sceneArt('book'), weights: { 1: 3 } },
        { label: '生活成本与节奏不能压垮人', sub: '松弛派', art: sceneArt('cafe'), weights: { 2: 3 } }
      ]}
    ],
    buildReport(scores) {
      const [metro, culture, chill, bound] = scores;
      const city = metro >= 60 && bound >= 60 ? { n: '东京 · 秩序与微光霓虹', q: '极高边界感、极致便利与隐秘小巷里的温柔，刚好接住你既独立又好奇的灵魂。' }
        : culture >= 62 && chill >= 55 ? { n: '京都 · 细雨与陶釉时间', q: '不急着追赶热潮，你在古雅留白与克制审美里最容易找回内心的笃定。' }
        : chill >= 65 ? { n: '大理 / 成都 · 云海慢活之城', q: '松弛不是躺平，而是把时间还给自己——你在有风、有茶、不催促的地方最有创造力。' }
        : bound >= 62 ? { n: '雷克雅未克 · 清冷星海边城', q: '纯净、低噪、高独立性，你在远离拥挤与寒暄的辽阔里能量满格。' }
        : { n: '台北 / 上海 · 烟火与文艺交界', q: '既有深夜不灭的书店与咖啡香，又有恰到好处的都会密度，让你进退自如。' };
      return {
        avatarKey: 'CITY',
        kicker: '精神原乡 · 本命城市匹配',
        name: city.n,
        quote: city.q,
        tags: [metro >= 55 ? '都会效率' : '慢城留白', bound >= 55 ? '高边界清净' : '烟火人情'],
        artifactName: '城市船票',
        artifactEmoji: '🎫'
      };
    }
  });

  // 15. 影视与动漫灵魂角色锚定 (6题, 图文直觉)
  window.UNSURE_QUIZZES.push({
    id: 'fiction-soul',
    title: '影视与动漫灵魂角色锚定',
    shortTitle: '动漫灵魂角色',
    category: 'anchor',
    categoryLabel: '人格锚定',
    engine: 'visual',
    theme: 'violet',
    avatarKey: 'ENTP',
    duration: '约 1.5 分钟',
    artifactName: '胶片放映机',
    artifactEmoji: '🎬',
    guideIntro: '如果人生是一部高分剧集或动画电影，你在故事里承担的是哪种不可替代的灵魂角色？6 组叙事切片，精准定位你的角色弧光。',
    guideTip: '凭直觉选出最让你心头一震的剧情走向。',
    dims: [
      { name: '智性军师感', short: '军师感', leftLabel: '直觉热血', rightLabel: '幕后谋略' },
      { name: '反叛破局力', short: '破局力', leftLabel: '温柔守护', rightLabel: '改写规则' },
      { name: '宿命浪漫度', short: '浪漫度', leftLabel: '清醒现实', rightLabel: '深情理想' },
      { name: '松弛搞笑魂', short: '松弛魂', leftLabel: '深沉正剧', rightLabel: '自带吐槽' }
    ],
    questions: [
      { text: '故事开场第一幕，你最可能出现在：', options: [
        { label: '堆满笔记的阁楼实验室', sub: '破解谜题', art: sceneArt('book'), weights: { 0: 3 } },
        { label: '海边发呆的漫游列车上', sub: '奔赴未知', art: sceneArt('sea'), weights: { 2: 3, 3: 2 } },
        { label: '霓虹雨夜的高楼天台', sub: '洞悉暗流', art: sceneArt('night'), weights: { 0: 2, 1: 3 } },
        { label: '热气腾腾的深夜小馆', sub: '吐槽人生', art: sceneArt('cafe'), weights: { 3: 3 } }
      ]},
      { text: '团队陷入绝境时，你通常是那个：', options: [
        { label: '三句话点破敌人漏洞', sub: '智商压制', art: sceneArt('spark'), weights: { 0: 3, 1: 2 } },
        { label: '笑着打破僵局带头冲', sub: '破格奇兵', art: sceneArt('neon'), weights: { 1: 3, 3: 2 } },
        { label: '默默守住最后一道防线', sub: '温柔底牌', art: sceneArt('forest'), weights: { 2: 3 } },
        { label: '淡定喝口茶拿出备用计', sub: '深藏不露', art: sceneArt('mountain'), weights: { 0: 2, 3: 3 } }
      ]},
      { text: '你最偏爱哪一类角色台词？', options: [
        { label: '「真相往往藏在最不起眼的细节里。」', sub: '推理智性', art: sceneArt('book'), weights: { 0: 3 } },
        { label: '「规则如果不合理，那就由我重写。」', sub: '燃系破局', art: sceneArt('spark'), weights: { 1: 3 } },
        { label: '「就算世界很吵，我也会为你留一盏灯。」', sub: '治愈深情', art: sceneArt('night'), weights: { 2: 3 } },
        { label: '「别太严肃，先吃完这顿再拯救世界。」', sub: '松弛人间', art: sceneArt('cafe'), weights: { 3: 3 } }
      ]},
      { text: '你的专属角色弱点（反差萌）更像：', options: [
        { label: '脑子极快但生活技能偶尔掉线', sub: '反差天才', art: sceneArt('book'), weights: { 0: 3, 3: 1 } },
        { label: '嘴硬心软，嘴上吐槽手上帮忙', sub: '傲娇靠谱', art: sceneArt('spark'), weights: { 1: 2, 3: 2 } },
        { label: '总把别人的遗憾悄悄背在身上', sub: '温柔共情', art: sceneArt('sea'), weights: { 2: 3 } },
        { label: '平时极度懒散，关键时刻却无敌', sub: '扫地僧', art: sceneArt('mountain'), weights: { 3: 3, 1: 2 } }
      ]},
      { text: '如果可以选一种超能力，你毫不犹豫拿：', options: [
        { label: '时间暂停，用来安静思考和读完所有书', sub: '智者之境', art: sceneArt('night'), weights: { 0: 3 } },
        { label: '任意门，想去哪片海就去哪片海', sub: '绝对自由', art: sceneArt('sea'), weights: { 1: 2, 3: 2 } },
        { label: '听懂情绪微光，治愈最隐秘的伤口', sub: '温柔光环', art: sceneArt('forest'), weights: { 2: 3 } },
        { label: '重写现实 Bug，把荒诞世界调顺手', sub: '造物玩家', art: sceneArt('neon'), weights: { 1: 3, 0: 2 } }
      ]},
      { text: '故事大结局，观众最念念不忘你的画面：', options: [
        { label: '合上笔记，留下一句意味深长的微笑', sub: '传奇智者', art: sceneArt('book'), weights: { 0: 3 } },
        { label: '逆着光走向未知的新大陆', sub: '永远在路上', art: sceneArt('mountain'), weights: { 1: 3, 2: 2 } },
        { label: '在温暖屋檐下和挚友举杯大笑', sub: '人间圆满', art: sceneArt('cafe'), weights: { 2: 2, 3: 3 } },
        { label: '深藏功与名，继续过自己的小日子', sub: '潇洒退场', art: sceneArt('sea'), weights: { 3: 3 } }
      ]}
    ],
    buildReport(scores) {
      const [brain, rebel, rom, chill] = scores;
      const role = brain >= 62 ? { n: '幕后观星军师', q: '像《名侦探》与科幻神作里的智性灵魂——话不多，一开口就让剧情瞬间反转。' }
        : rebel >= 62 ? { n: '破格造梦主角', q: '不按既定剧本走，你是那个把死局掀翻、带着大家看见新天地的野生破局者。' }
        : rom >= 62 ? { n: '新海诚式微光守护者', q: '自带电影滤镜与深情底色，你能把最寻常的黄昏过成让人红眼眶的名场面。' }
        : { n: '银魂式松弛扫地僧', q: '平时嘻嘻哈哈拒绝内耗，真到了护短和守底线的时刻，比谁都帅得毫不讲理。' };
      return {
        avatarKey: 'ENTP',
        kicker: '叙事弧光 · 灵魂角色锚定',
        name: role.n,
        quote: role.q,
        tags: [brain >= 55 ? '智性反转' : '直觉燃感', chill >= 55 ? '反差松弛' : '深情美学'],
        artifactName: '胶片放映机',
        artifactEmoji: '🎬'
      };
    }
  });

  // 16. 七宗罪 VS 七美德天平 (14题, 7维×2题)
  const SINS_DIMS = [
    { name: '傲慢 ⇄ 谦逊', short: '傲慢/谦逊', leftLabel: '克制谦逊', rightLabel: '高傲自持' },
    { name: '嫉妒 ⇄ 欣赏', short: '嫉妒/欣赏', leftLabel: '坦然欣赏', rightLabel: '暗暗较劲' },
    { name: '暴怒 ⇄ 宽容', short: '暴怒/宽容', leftLabel: '温和宽容', rightLabel: '锋芒易燃' },
    { name: '懒惰 ⇄ 精进', short: '懒惰/精进', leftLabel: '自律精进', rightLabel: '极致节能' },
    { name: '贪婪 ⇄ 知足', short: '贪婪/知足', leftLabel: '清淡知足', rightLabel: '野心占有' },
    { name: '暴食 ⇄ 节制', short: '暴食/节制', leftLabel: '清醒节制', rightLabel: '感官沉溺' },
    { name: '色欲 ⇄ 纯粹', short: '情欲/纯粹', leftLabel: '精神纯粹', rightLabel: '热烈迷恋' }
  ];
  window.UNSURE_QUIZZES.push({
    id: 'sins-virtues',
    title: '七宗罪 VS 七美德天平',
    shortTitle: '七宗罪与美德',
    category: 'anchor',
    categoryLabel: '暗面哲学',
    engine: 'likert',
    theme: 'violet',
    avatarKey: 'DARK',
    duration: '约 2.5 分钟',
    artifactName: '光暗天平',
    artifactEmoji: '⚖️',
    guideIntro: '人性的迷人之处从来不是非黑即白，而是暗面欲望与光面克制之间的微妙拉扯。14 题双校验，画出你 7 组光暗天平的真实倾斜度。',
    guideTip: '放心诚实作答，暗面往往藏着你最原始的生命力。',
    dims: SINS_DIMS,
    questions: [
      { dim: 0, text: '在某些我深耕的领域，我内心其实很难真正佩服大多数人。' },
      { dim: 0, text: '就算取得很大成绩，我依然保持低姿态并乐于向任何人学习。', reverse: true },
      { dim: 1, text: '看到原本和我起点差不多的人突然遥遥领先，我心里会闪过一丝不甘。' },
      { dim: 1, text: '别人过得闪闪发光时，我能发自内心地鼓掌而不产生自我比较。', reverse: true },
      { dim: 2, text: '遇到愚蠢的刁难或踩底线的冒犯，我内心的火气会瞬间窜上来。' },
      { dim: 2, text: '大多数冒犯在我看来都不值得动怒，深呼吸一下就能轻轻放下。', reverse: true },
      { dim: 3, text: '如果没有外界死线逼着，我完全可以心安理得地在舒适区里极致节能。' },
      { dim: 3, text: '即使没人监督，我也很难容忍自己虚度一整天而毫无产出。', reverse: true },
      { dim: 4, text: '我对世界充满野心，好东西、好体验、好机会我都想尽可能攥在手里。' },
      { dim: 4, text: '够用、舒服、有余地，就足以让我感到踏实，不必拼命囤积更多。', reverse: true },
      { dim: 5, text: '情绪压力大或特别开心时，我很容易靠美食、买买买或熬夜刷屏来放纵。' },
      { dim: 5, text: '哪怕面对极度诱人的享受，我也能在恰到好处的地方干脆停下。', reverse: true },
      { dim: 6, text: '我对极具张力的感官吸引、热烈氛围与强烈心动几乎没有抵抗力。' },
      { dim: 6, text: '相比感官悸动，我更看重克制、长久且清澈的精神共鸣。', reverse: true }
    ],
    buildReport(scores) {
      let maxI = 0, minI = 0;
      scores.forEach((s, i) => { if (s > scores[maxI]) maxI = i; if (s < scores[minI]) minI = i; });
      const sinName = SINS_DIMS[maxI].short.split('/')[0];
      const virName = SINS_DIMS[minI].short.split('/')[1];
      return {
        avatarKey: 'DARK',
        kicker: `光暗天平 · 主暗面「${sinName}」× 主美德「${virName}」`,
        name: `${sinName}之焰 · ${virName}之盾`,
        quote: `驱动你往前冲的是「${sinName}」的原始生命力，而让你始终不失体面的是「${virName}」的内在护城河。`,
        tags: [`暗面驱动：${sinName}`, `光面护城河：${virName}`, '光暗双生'],
        artifactName: '光暗天平',
        artifactEmoji: '⚖️'
      };
    }
  });

  // 17. 黑暗三角 × 道德九宫格阵营 (12题, 真·二维十字道德阵营象限图!)
  window.UNSURE_QUIZZES.push({
    id: 'dark-moral',
    title: '黑暗三角 × 道德阵营象限',
    shortTitle: '黑暗三角与阵营',
    category: 'anchor',
    categoryLabel: '暗面哲学',
    engine: 'likert',
    theme: 'quiet',
    avatarKey: 'DARK',
    chartType: 'quadrant_spectrum',
    quadrantCfg: {
      xLeft: '守序原则', xRight: '混乱自由',
      yTop: '利他善良', yBottom: '精明利己',
      qTL: '守序善良', qTR: '混乱善良',
      qBL: '守序中立/策略', qBR: '混乱中立/玩家'
    },
    duration: '约 2 分钟',
    artifactName: '阵营九面骰',
    artifactEmoji: '🎲',
    guideIntro: '结合心理学「黑暗三角（策略性/自恋/冷酷理性）」与经典奇幻道德阵营坐标，12 题在二维象限中标出你内心真正的底色与处世锋芒。',
    guideTip: '高分不代表「坏人」，往往意味着更强的边界防御力与现实博弈清醒度。',
    dims: [
      { name: '策略博弈 (马基雅维利)', short: '策略感', leftLabel: '直率透明', rightLabel: '深谋棋手' },
      { name: '自我光芒 (自恋)', short: '自我光芒', leftLabel: '低调内敛', rightLabel: '天生主角' },
      { name: '冷酷理性 (抽离)', short: '冷酷理性', leftLabel: '柔软共情', rightLabel: '绝对冷静' },
      { name: '规则自由度 (混乱轴)', short: '自由叛逆', leftLabel: '守序原则', rightLabel: '打破成规' }
    ],
    questions: [
      { dim: 0, text: '复杂人际局里，我习惯先看清各方利益筹码，而不是只听表面漂亮话。' },
      { dim: 0, text: '为了达成重要目标，我认为适当的策略留白与借力打力完全合理。' },
      { dim: 0, text: '与人打交道时我习惯坦诚直给，不太喜欢算计筹码或刻意保留底牌。', reverse: true },
      { dim: 1, text: '我内心深处相信自己注定与众不同，不应该过平庸随大流的人生。' },
      { dim: 1, text: '当我走进一个房间时，我享受别人把目光和赞叹投向我的感觉。' },
      { dim: 1, text: '我并不觉得自己比普通人更特殊，站在人群聚光灯下反而会让我不太自在。', reverse: true },
      { dim: 2, text: '面对情绪失控的场面，我能迅速抽离情感，只用最冷静的逻辑做切割。' },
      { dim: 2, text: '对于不值得同情的人，我不会因为道德绑架而勉强自己心软。' },
      { dim: 2, text: '即使知道理性切割更划算，我也常常因为心软和不忍心而难以下狠手。', reverse: true },
      { dim: 3, text: '如果一条规则显得僵化愚蠢，我更倾向绕开它或直接挑战它。' },
      { dim: 3, text: '相比「大家都这么做」，我只服从自己内心认可的那一套准则。' },
      { dim: 3, text: '哪怕某条规定略显刻板，我通常还是会老老实实遵守既有秩序和流程。', reverse: true }
    ],
    buildReport(scores) {
      const [mach, narc, cold, chaos] = scores;
      const darkAvg = Math.round((mach + narc + cold) / 3);
      const moralY = Math.max(10, Math.min(90, 100 - Math.round((mach * 0.55 + cold * 0.45))));
      const align = chaos < 45
        ? (moralY >= 52 ? '守序善良 · 清醒骑士' : '守序策略 · 精密棋手')
        : (moralY >= 52 ? '混乱善良 · 浪漫侠客' : '混乱中立 · 绝对自由玩家');
      return {
        avatarKey: 'DARK',
        kicker: `黑暗三角均值 ${darkAvg}% · 阵营坐标`,
        name: align,
        quote: '懂一点黑暗规则不是为了伤害别人，而是为了确保自己的善良长出牙齿。',
        tags: [align.split(' · ')[0], `策略值 ${mach}%`, `抽离度 ${cold}%`],
        quadrantXY: { x: chaos, y: moralY },
        artifactName: '阵营九面骰',
        artifactEmoji: '🎲'
      };
    }
  });
})();
