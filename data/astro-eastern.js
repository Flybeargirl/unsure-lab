/**
 * UNSURE LAB 5.0 · Astrology (Zodiac / 4 Elements / Mercury Retrograde)
 * & Eastern Almanac Engine (Chinese Zodiac / Heavenly Stems & Branches / 5 Elements / 24 Solar Terms / I-Ching)
 * Pure local mathematical & cultural calculation — zero external API, strictly for self-reflection & fun.
 */
(function () {
  const ZODIACS = [
    { id: 'capricorn', name: '摩羯座', en: 'Capricorn', el: '土象', elKey: 'earth', dates: '12.22–01.19', start: [12, 22], ruler: '土星', color: '#059669', traits: ['长期主义', '克制野心', '延迟满足'], desc: '表面波澜不惊，内心早已排好三年路线图。你不迷信口号，只相信亲手搭出来的确定性。', retroTip: '水逆期避免硬扛所有责任，把「必须完美」降级为「先交付 80%」，反而效率翻倍。' },
    { id: 'aquarius', name: '水瓶座', en: 'Aquarius', el: '风象', elKey: 'air', dates: '01.20–02.18', start: [1, 20], ruler: '天王星', color: '#2563EB', traits: ['抽离观测', '反共识直觉', '精神自由'], desc: '你在人群中自带一层透明结界，既能温和寒暄，又能瞬间切到上帝视角审视规则。', retroTip: '水逆期容易出现电子设备抽风或旧友突然冒泡，顺手做好备份，聊天别急着下结论。' },
    { id: 'pisces', name: '双鱼座', en: 'Pisces', el: '水象', elKey: 'water', dates: '02.19–03.20', start: [2, 19], ruler: '海王星', color: '#7C3AED', traits: ['高频共情', '造梦直觉', '柔和边界'], desc: '你的感受力像高感光胶片，能捕捉到别人没说出口的微弱情绪，也需要定期独处显影。', retroTip: '水逆期情绪容易被环境放大，先分清「这是我的焦虑还是别人的焦虑」，少做重大情感决定。' },
    { id: 'aries', name: '白羊座', en: 'Aries', el: '火象', elKey: 'fire', dates: '03.21–04.19', start: [3, 21], ruler: '火星', color: '#E11D48', traits: ['先动再调', '赤诚直球', '高燃启动'], desc: '你最大的天赋是「零内耗启动」。当别人还在反复权衡，你已经跑出半条街并拿到真实反馈。', retroTip: '水逆期最怕脱口而出的直球被误读，发重要消息前默数 3 秒再点发送。' },
    { id: 'taurus', name: '金牛座', en: 'Taurus', el: '土象', elKey: 'earth', dates: '04.20–05.20', start: [4, 20], ruler: '金星', color: '#059669', traits: ['感官审美', '稳态复利', '慢热长情'], desc: '你对质感、安全感与真实价值有极高嗅觉。节奏慢从来不是迟钝，而是你拒绝被廉价焦虑推着走。', retroTip: '水逆期容易遇到物流延迟或计划改期，多留 20% 时间缓冲，用一顿好饭稳住内核。' },
    { id: 'gemini', name: '双子座', en: 'Gemini', el: '风象', elKey: 'air', dates: '05.21–06.21', start: [5, 21], ruler: '水星', color: '#2563EB', traits: ['多线程好奇', '语言灵动', '快速转场'], desc: '你的大脑像同时开着 12 个标签页的浏览器，总能在看似无关的信息之间连出绝妙的梗。', retroTip: '作为水星守护星座，水逆期反而适合「复盘旧坑、重启搁置灵感」，别急着开新坑。' },
    { id: 'cancer', name: '巨蟹座', en: 'Cancer', el: '水象', elKey: 'water', dates: '06.22–07.22', start: [6, 22], ruler: '月亮', color: '#7C3AED', traits: ['情绪雷达', '深层护短', '记忆留温'], desc: '外壳礼貌克制，内里极其柔软重情。你把安全感藏在熟悉的日常细节与少数可信赖的人身上。', retroTip: '水逆期容易翻旧账或怀旧情绪上头，把情绪写下来而不是反复在脑内重播。' },
    { id: 'leo', name: '狮子座', en: 'Leo', el: '火象', elKey: 'fire', dates: '07.23–08.22', start: [7, 23], ruler: '太阳', color: '#E11D48', traits: ['聚光气场', '慷慨担当', '自尊骄傲'], desc: '你天生渴望活得热烈且体面。只要被真诚认可，你会把十倍的温暖与底气回馈给身边人。', retroTip: '水逆期沟通遇阻别立刻当成「针对我」，退一步幽默化解，气场反而更稳。' },
    { id: 'virgo', name: '处女座', en: 'Virgo', el: '土象', elKey: 'earth', dates: '08.23–09.22', start: [8, 23], ruler: '水星', color: '#059669', traits: ['秩序美学', '细节校准', '务实温柔'], desc: '你的挑剔本质上是对生活与他人的负责——你比谁都希望把混乱的事整理出清晰的脉络。', retroTip: '水逆期是你的天然「系统体检期」，整理文件、清理日程比强推新项目更顺手。' },
    { id: 'libra', name: '天秤座', en: 'Libra', el: '风象', elKey: 'air', dates: '09.23–10.23', start: [9, 23], ruler: '金星', color: '#2563EB', traits: ['审美平衡', '体面斡旋', '关系感知'], desc: '你在意空气里的和谐与美感，看似纠结其实是在同时照顾多方感受，内心自有底线标尺。', retroTip: '水逆期少替别人做决定，把注意力收回自己身上，选那个让你最轻松的选项。' },
    { id: 'scorpio', name: '天蝎座', en: 'Scorpio', el: '水象', elKey: 'water', dates: '10.24–11.22', start: [10, 24], ruler: '冥王星', color: '#7C3AED', traits: ['洞察本质', '极致专注', '破局重生'], desc: '你一眼就能看穿表面的客套与动机。你不轻易交底，但一旦认准目标或人，专注力近乎恐怖。', retroTip: '水逆期直觉虽然敏锐但容易过度解读，拿事实核对一次再做判断，省心一半。' },
    { id: 'sagittarius', name: '射手座', en: 'Sagittarius', el: '火象', elKey: 'fire', dates: '11.23–12.21', start: [11, 23], ruler: '木星', color: '#E11D48', traits: ['远方视野', '乐观钝感', '热爱探索'], desc: '你需要呼吸感与远方坐标。比起被困在琐碎细节里，你更擅长在宏大视角里找到新的出路。', retroTip: '水逆期出行与行程最易变动，提前核对车票/时间，把意外当成临时支线任务。' }
  ];

  const ELEMENTS = {
    fire:  { name: '火象星座', signs: '白羊 / 狮子 / 射手', motto: '先点燃，再校准', match: '与风象互相助燃，与土象互补稳盘' },
    earth: { name: '土象星座', signs: '金牛 / 处女 / 摩羯', motto: '把时间变成复利', match: '与水象彼此滋养，与火象一稳一冲' },
    air:   { name: '风象星座', signs: '双子 / 天秤 / 水瓶', motto: '在流动中看见全局', match: '与火象同频共振，与水象思维碰撞' },
    water: { name: '水象星座', signs: '巨蟹 / 天蝎 / 双鱼', motto: '用直觉触摸深海', match: '与土象最有安全感，与同频水象灵魂共振' }
  };

  const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  const STEM_EL = ['木', '木', '火', '火', '土', '土', '金', '金', '水', '水'];
  const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  const BRANCH_EL = ['水', '土', '木', '木', '土', '火', '火', '土', '金', '金', '土', '水'];
  const ANIMALS = ['鼠', '牛', '虎', '兔', '龙', '蛇', '马', '羊', '猴', '鸡', '狗', '猪'];

  const SHICHEN = [
    { idx: 0, label: '子时 (23:00–01:00)', el: '水' },
    { idx: 1, label: '丑时 (01:00–03:00)', el: '土' },
    { idx: 2, label: '寅时 (03:00–05:00)', el: '木' },
    { idx: 3, label: '卯时 (05:00–07:00)', el: '木' },
    { idx: 4, label: '辰时 (07:00–09:00)', el: '土' },
    { idx: 5, label: '巳时 (09:00–11:00)', el: '火' },
    { idx: 6, label: '午时 (11:00–13:00)', el: '火' },
    { idx: 7, label: '未时 (13:00–15:00)', el: '土' },
    { idx: 8, label: '申时 (15:00–17:00)', el: '金' },
    { idx: 9, label: '酉时 (17:00–19:00)', el: '金' },
    { idx: 10, label: '戌时 (19:00–21:00)', el: '土' },
    { idx: 11, label: '亥时 (21:00–23:00)', el: '水' }
  ];

  // Approximate Gregorian date anchors for 24 Solar Terms
  const SOLAR_TERMS = [
    { m: 1, d: 5, name: '小寒', el: '水', trait: '外冷内韧，擅长在低谷期默默蓄力。' },
    { m: 1, d: 20, name: '大寒', el: '土', trait: '沉稳守拙，越临近破晓越能稳住定力。' },
    { m: 2, d: 4, name: '立春', el: '木', trait: '破土先锋，自带重启局面与开局灵感。' },
    { m: 2, d: 19, name: '雨水', el: '木', trait: '润物无声，沟通柔和却有极强渗透力。' },
    { m: 3, d: 5, name: '惊蛰', el: '木', trait: '直觉敏锐，关键节点敢于一鸣惊人。' },
    { m: 3, d: 20, name: '春分', el: '木', trait: '昼夜均平，天生懂得拿捏分寸与平衡。' },
    { m: 4, d: 4, name: '清明', el: '土', trait: '头脑清透，擅长拨开迷雾看清本质。' },
    { m: 4, d: 20, name: '谷雨', el: '土', trait: '厚积薄发，播下的种子总能结出实果。' },
    { m: 5, d: 5, name: '立夏', el: '火', trait: '热忱坦荡，生命力旺盛且极易感染他人。' },
    { m: 5, d: 21, name: '小满', el: '火', trait: '清醒克制，深谙「满招损，小满即安」。' },
    { m: 6, d: 5, name: '芒种', el: '火', trait: '行动力满格，一边耕耘一边收获成果。' },
    { m: 6, d: 21, name: '夏至', el: '火', trait: '高光炽烈，气场耀眼但也需适时留白降温。' },
    { m: 7, d: 7, name: '小暑', el: '土', trait: '外热内稳，在高压环境里依然耐得住性子。' },
    { m: 7, d: 22, name: '大暑', el: '土', trait: '能量丰沛，敢于直面最难啃的硬骨头。' },
    { m: 8, d: 7, name: '立秋', el: '金', trait: '条理清晰，自带秋风扫叶般的决断力。' },
    { m: 8, d: 23, name: '处暑', el: '金', trait: '由燥入静，懂得及时收拢分散的精力。' },
    { m: 9, d: 7, name: '白露', el: '金', trait: '细腻清朗，对审美、分寸与秩序有高要求。' },
    { m: 9, d: 23, name: '秋分', el: '金', trait: '公正通透，能在感性与理性间从容切换。' },
    { m: 10, d: 8, name: '寒露', el: '土', trait: '深沉内敛，不爱浮华而重真实长久的质感。' },
    { m: 10, d: 23, name: '霜降', el: '土', trait: '去伪存真，经历淬炼后反而越发通透从容。' },
    { m: 11, d: 7, name: '立冬', el: '水', trait: '善于沉淀，在安静独处中长出深层智慧。' },
    { m: 11, d: 22, name: '小雪', el: '水', trait: '温柔克制，情绪稳定且自带治愈底色。' },
    { m: 12, d: 7, name: '大雪', el: '水', trait: '思考深邃，擅长在复杂局面下冷静布局。' },
    { m: 12, d: 21, name: '冬至', el: '水', trait: '一阳复生，越在低点越藏着逆风翻盘的势能。' }
  ];

  const WUXING_DESC = {
    木: '生发与创意能量强，适合开拓新方向、学习成长与自由表达。',
    火: '热忱与表现力突出，自带感染力，适合推进落地与连接人群。',
    土: '承托与稳定感十足，擅长长期主义沉淀、资源整合与稳扎稳打。',
    金: '秩序与决断力清晰，擅长删繁就简、建立标准与精准取舍。',
    水: '智慧与流动性极佳，直觉敏锐、共情力强，擅长灵活破局。'
  };

  const HEXAGRAMS = [
    { id: 'qian', name: '乾为天', symbol: '䷀', lines: [1,1,1,1,1,1], tag: '刚健自强 · 顺势起飞', verdict: '上上签 · 主动出击', modern: '眼下正是精力与底气最足的窗口期。别再反复试探，把你筹备已久的想法直接亮出来，顺势推进会有正向回响。', advice: '先定大方向，再微调细节；忌自我设限。' },
    { id: 'kun', name: '坤为地', symbol: '䷁', lines: [0,0,0,0,0,0], tag: '厚德载物 · 以柔克刚', verdict: '中上签 · 蓄力承托', modern: '此刻不是硬碰硬的时机，而是借力、倾听与深耕基本盘的阶段。稳住节奏、先配合再主导，结果会比强推更稳。', advice: '多听少争，把根基扎稳。' },
    { id: 'tai', name: '地天泰', symbol: '䷊', lines: [1,1,1,0,0,0], tag: '上下贯通 · 诸事顺遂', verdict: '上上签 · 能量同频', modern: '你与周围环境、合作者或心仪对象的频道正在对齐。之前卡住的沟通或项目，最近非常适合主动破冰。', advice: '趁顺风把关键约定落成文字或行动。' },
    { id: 'qian_modest', name: '地山谦', symbol: '䷎', lines: [0,0,1,0,0,0], tag: '低调藏锋 · 稳赢长局', verdict: '上吉签 · 谦逊生财', modern: '把功劳分一点给别人、把锋芒收进袖子里，反而能让你在复杂局势里拿到最大筹码。', advice: '少立 Flag，用交付结果说话。' },
    { id: 'ji_ji', name: '水火既济', symbol: '䷾', lines: [1,0,1,0,1,0], tag: '阶段收官 · 居安思危', verdict: '中吉签 · 善始善终', modern: '一件事已经走到即将水到渠成的尾声。最关键的不是冲刺，而是收尾时的细节检查，防止最后一步松懈。', advice: '把已到手的成果先锁死，再想下一局。' },
    { id: 'wei_ji', name: '火水未济', symbol: '䷿', lines: [0,1,0,1,0,1], tag: '未完待续 · 充满变数', verdict: '中平签 · 慢即是快', modern: '事情尚未完全明朗，眼前的卡顿并不是失败，而是提醒你换一条路径或再观察几天。', advice: '别急着定终局，给自己留一个 B 计划。' },
    { id: 'feng', name: '雷火丰', symbol: '䷶', lines: [1,0,1,1,0,0], tag: '盛大丰盈 · 高光绽放', verdict: '上吉签 · 抓住高光', modern: '你的能力与准备已经足够成熟，适合公开展示、谈判或扩大影响力。享受高光的同时记得做好精力管理。', advice: '聚焦最核心的一件事，别被琐事稀释。' },
    { id: 'guan', name: '风地观', symbol: '䷓', lines: [0,0,0,0,1,1], tag: '退步观局 · 洞察先机', verdict: '中吉签 · 冷静复盘', modern: '先别急着下场表态，像旁观者一样把整盘棋看三分钟，你会发现一个之前被情绪遮住的关键线索。', advice: '今日宜复盘、读长文、聊深天，忌冲动拍板。' },
    { id: 'ge', name: '泽火革', symbol: '䷰', lines: [1,0,1,1,1,0], tag: '破旧立新 · 主动迭代', verdict: '上中签 · 升级换代', modern: '旧方法已经带不动新阶段了。哪怕有点不习惯，也要果断剪掉消耗你的旧习惯或无效社交，换套新打法。', advice: '选一件拖了很久的改变，今天先迈出 10%。' },
    { id: 'sui', name: '泽雷随', symbol: '䷐', lines: [1,0,0,1,1,0], tag: '随顺自然 · 借风而行', verdict: '中吉签 · 松弛破局', modern: '过度用力反而容易拧巴。顺着当下的灵感与人际流向走，不刻意强求，意外的惊喜往往就在转角。', advice: '今天允许自己「不按原计划」走一段。' },
    { id: 'jin', name: '火地晋', symbol: '䷢', lines: [0,0,0,1,0,1], tag: '旭日东升 · 步步高升', verdict: '上上签 · 进阶提速', modern: '你的付出正在被看见，非常适合争取新机会、提案或向上沟通。保持坦荡与专业，好运会顺势加码。', advice: '主动发一封/一条关键消息，别等机会自己敲门。' },
    { id: 'fu', name: '地雷复', symbol: '䷗', lines: [1,0,0,0,0,0], tag: '一阳来复 · 触底反弹', verdict: '上中签 · 重启生机', modern: '低谷期正在悄悄过去，哪怕现在只冒出一点点好转的苗头，也是拐点已至的信号。好好休息，迎接回暖。', advice: '早睡一小时，把能量留给即将到来的上升期。' }
  ];

  function getZodiac(month, day) {
    const md = month * 100 + day;
    if (md >= 1222 || md <= 119) return ZODIACS[0];
    if (md <= 218) return ZODIACS[1];
    if (md <= 320) return ZODIACS[2];
    if (md <= 419) return ZODIACS[3];
    if (md <= 520) return ZODIACS[4];
    if (md <= 621) return ZODIACS[5];
    if (md <= 722) return ZODIACS[6];
    if (md <= 822) return ZODIACS[7];
    if (md <= 922) return ZODIACS[8];
    if (md <= 1023) return ZODIACS[9];
    if (md <= 1122) return ZODIACS[10];
    return ZODIACS[11];
  }

  function getSolarTerm(month, day) {
    const md = month * 100 + day;
    let picked = SOLAR_TERMS[SOLAR_TERMS.length - 1];
    for (let i = 0; i < SOLAR_TERMS.length; i++) {
      if (md >= SOLAR_TERMS[i].m * 100 + SOLAR_TERMS[i].d) picked = SOLAR_TERMS[i];
    }
    return picked;
  }

  function computeEasternProfile(year, month, day, shichenIdx) {
    const y = Math.max(1940, Math.min(2035, Number(year) || 1998));
    const m = Math.max(1, Math.min(12, Number(month) || 6));
    const d = Math.max(1, Math.min(31, Number(day) || 15));
    const sc = SHICHEN[Math.max(0, Math.min(11, Number(shichenIdx) || 6))];

    // Adjust GanZhi year boundary around Lichun (Feb 4)
    const gzYear = (m < 2 || (m === 2 && d < 4)) ? y - 1 : y;
    const stemIdx = (gzYear - 4) % 10;
    const branchIdx = (gzYear - 4) % 12;
    const ganZhi = STEMS[(stemIdx + 10) % 10] + BRANCHES[(branchIdx + 12) % 12];
    const animal = ANIMALS[(branchIdx + 12) % 12];
    const zodiac = getZodiac(m, d);
    const term = getSolarTerm(m, d);

    // Deterministic 5-element energy balance from Year Stem/Branch + Month Solar Term + Day + Shichen
    const counts = { 金: 12, 木: 12, 水: 12, 火: 12, 土: 12 };
    counts[STEM_EL[(stemIdx + 10) % 10]] += 24;
    counts[BRANCH_EL[(branchIdx + 12) % 12]] += 18;
    counts[term.el] += 22;
    counts[sc.el] += 18;
    const dayEl = ['木', '火', '土', '金', '水'][(y + m * 3 + d) % 5];
    counts[dayEl] += 16;

    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    const wuxing = {};
    Object.keys(counts).forEach(k => { wuxing[k] = Math.round((counts[k] / total) * 100); });

    const sortedEl = Object.entries(wuxing).sort((a, b) => b[1] - a[1]);
    const dominant = sortedEl[0][0];
    const lackingEl = sortedEl[sortedEl.length - 1][0];

    return {
      zodiac,
      elementInfo: ELEMENTS[zodiac.elKey],
      ganZhi,
      animal,
      term,
      shichen: sc,
      wuxing,
      dominant,
      lacking: lackingEl,
      dominantDesc: WUXING_DESC[dominant],
      balanceTip: `你的底色中「${dominant}」能量最旺，「${lackingEl}」能量偏柔。日常多接触一点「${lackingEl}」系节奏，能让状态更松弛平衡。`
    };
  }

  function drawHexagram(questionText) {
    const seed = Date.now() + (questionText ? questionText.split('').reduce((a, c) => a + c.charCodeAt(0), 0) : Math.floor(Math.random() * 999));
    return HEXAGRAMS[Math.abs(seed) % HEXAGRAMS.length];
  }

  window.UNSURE_ASTRO = {
    ZODIACS,
    ELEMENTS,
    SHICHEN,
    HEXAGRAMS,
    computeEasternProfile,
    drawHexagram,
    getZodiac
  };
})();
