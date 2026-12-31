/**
 * UNSURE LAB 4.0 · 静默观测室（专业自评代表量表：PSQI 睡眠质量 / MEQ 昼夜节律）
 */
(function () {
  window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];

  // 23. PSQI 睡眠质量自评 (8题, scale 引擎)
  window.UNSURE_QUIZZES.push({
    id: 'scale-psqi',
    title: 'PSQI 睡眠质量自评观测',
    shortTitle: 'PSQI 睡眠质量',
    category: 'scale',
    categoryLabel: '静默量表',
    engine: 'scale',
    theme: 'quiet',
    avatarKey: 'QUIET',
    duration: '约 1.5 分钟',
    artifactName: '静夜微光灯',
    artifactEmoji: '🕯️',
    guideIntro: '参考匹兹堡睡眠质量指数（PSQI）核心维度设计的轻量自评。回顾最近 1 个月的真实睡眠节律，看清是「入睡难」「易醒浅睡」还是「白天精力透支」。',
    guideTip: '本量表用于日常自我觉察与作息调优，不替代专业医疗诊断。',
    dims: [
      { name: '入睡顺畅度', short: '入睡顺畅', leftLabel: '辗转难眠', rightLabel: '沾枕即睡' },
      { name: '睡眠连续性', short: '深度连续', leftLabel: '易醒多梦', rightLabel: '一觉天亮' },
      { name: '晨起恢复感', short: '晨起恢复', leftLabel: '疲惫昏沉', rightLabel: '神清气爽' },
      { name: '日间清醒度', short: '日间精力', leftLabel: '频频犯困', rightLabel: '专注充沛' }
    ],
    questions: [
      { dim: 0, maxScore: 3, text: '近一个月，你躺下后通常需要多久才能真正睡着？', options: [
        { label: '超过 60 分钟，常常越躺越清醒', score: 0 },
        { label: '约 30–60 分钟，需要刷手机或发呆过渡', score: 1 },
        { label: '约 15–30 分钟，节奏还算平稳', score: 2 },
        { label: '15 分钟以内，很快进入睡眠', score: 3 }
      ]},
      { dim: 0, maxScore: 3, text: '睡前脑海里「忍不住回放白天琐事或胡思乱想」的频率：', options: [
        { label: '几乎每晚都在脑内开复盘会', score: 0 },
        { label: '每周 3 次以上', score: 1 },
        { label: '偶尔每周 1–2 次', score: 2 },
        { label: '极少，关灯就能关机', score: 3 }
      ]},
      { dim: 1, maxScore: 3, text: '夜间中途醒来或凌晨过早醒来后难以再睡的频率：', options: [
        { label: '几乎每晚都会醒', score: 0 },
        { label: '每周 3–4 次', score: 1 },
        { label: '偶尔 1–2 次', score: 2 },
        { label: '基本一觉睡到闹钟响', score: 3 }
      ]},
      { dim: 1, maxScore: 3, text: '你对最近一个月整体「深睡踏实感」的主观评价：', options: [
        { label: '很差，像一直浮在水面上', score: 0 },
        { label: '一般偏浅，醒来记得一堆梦', score: 1 },
        { label: '还不错，大多时候挺踏实', score: 2 },
        { label: '非常好，睡得很沉很香', score: 3 }
      ]},
      { dim: 2, maxScore: 3, text: '早上睁开眼那一刻，身体的真实体感更接近：', options: [
        { label: '像通宵刚结束，极度想继续睡', score: 0 },
        { label: '沉重发懵，需要咖啡强行开机', score: 1 },
        { label: '洗漱完就能恢复正常节奏', score: 2 },
        { label: '头脑清亮，自然苏醒', score: 3 }
      ]},
      { dim: 2, maxScore: 3, text: '最近一个月你实际每晚的有效睡眠时长大多在：', options: [
        { label: '不足 5.5 小时', score: 0 },
        { label: '5.5 – 6.5 小时', score: 1 },
        { label: '6.5 – 7.5 小时', score: 2 },
        { label: '7.5 小时以上且规律', score: 3 }
      ]},
      { dim: 3, maxScore: 3, text: '白天工作、学习或独处时感到「难以集中注意力/犯困」的频率：', options: [
        { label: '每天下午都会严重断电', score: 0 },
        { label: '每周好几天需要硬撑', score: 1 },
        { label: '偶尔午后小困一下', score: 2 },
        { label: '全天精力保持稳定在线', score: 3 }
      ]},
      { dim: 3, maxScore: 3, text: '你对作息的自我掌控感（是否常常报复性熬夜）：', options: [
        { label: '明知困了却依然停不下手刷手机', score: 0 },
        { label: '经常比计划晚睡 1–2 小时', score: 1 },
        { label: '多数工作日能守住入睡线', score: 2 },
        { label: '作息边界非常稳定', score: 3 }
      ]}
    ],
    buildReport(scores) {
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / 4);
      const name = avg >= 75 ? '深海安眠 · 优质修复型' : avg >= 52 ? '潮汐微波动 · 轻度透支型' : '夜间高敏 · 急需温和降噪型';
      return {
        avatarKey: 'QUIET',
        kicker: `PSQI 睡眠修复指数 · ${avg}/100`,
        name,
        quote: avg >= 70 ? '你的夜间修复系统运转得很稳，这是对抗一切白天噪音的隐形护盾。' : '睡不着往往不是你不累，而是白天没给大脑留出真正属于自己的空白时间。',
        tags: [avg >= 70 ? '深睡充沛' : '作息待温和校准', scores[0] < 50 ? '睡前思绪活跃' : '入睡顺畅'],
        advice: '今晚睡前 30 分钟把手机放到伸手够不到的地方，用 3 分钟写下脑子里还在转的 3 件小事，告诉大脑「明天再处理」。',
        artifactName: '静夜微光灯',
        artifactEmoji: '🕯️'
      };
    }
  });

  // 24. MEQ 昼夜节律与最佳精力节拍 (8题, scale 引擎)
  window.UNSURE_QUIZZES.push({
    id: 'scale-meq',
    title: 'MEQ 昼夜节律与黄金专注时段',
    shortTitle: 'MEQ 昼夜节律',
    category: 'scale',
    categoryLabel: '静默量表',
    engine: 'scale',
    theme: 'quiet',
    avatarKey: 'QUIET',
    duration: '约 1.5 分钟',
    artifactName: '日晷沙漏',
    artifactEmoji: '⏳',
    guideIntro: '基于霍恩-奥斯特伯格晨型/夜型问卷（MEQ）提炼。每个人的生物钟基因天生不同，8 题找出你的自然黄金专注窗口，告别和自己身体对着干的内耗。',
    guideTip: '请想象「完全没有上班/上课闹钟约束的自由假期」里你的自然节拍。',
    dims: [
      { name: '清晨启动力', short: '清晨启动', leftLabel: '慢热赖床', rightLabel: '早起清亮' },
      { name: '午后续航力', short: '午后续航', leftLabel: '容易低谷', rightLabel: '平稳在线' },
      { name: '深夜灵感力', short: '深夜灵感', leftLabel: '早早犯困', rightLabel: '越夜越亮' },
      { name: '节律规律度', short: '节律稳定', leftLabel: '弹性漂移', rightLabel: '精准时钟' }
    ],
    questions: [
      { dim: 0, maxScore: 3, text: '如果明天完全自由安排，你最舒服的自然起床时间是：', options: [
        { label: '上午 10:30 以后', score: 0 },
        { label: '上午 8:30 – 10:30', score: 1 },
        { label: '上午 7:00 – 8:30', score: 2 },
        { label: '清晨 7:00 之前', score: 3 }
      ]},
      { dim: 0, maxScore: 3, text: '起床后最初半小时里，你的清醒程度如何？', options: [
        { label: '灵魂还在离线状态，极度困倦', score: 0 },
        { label: '略微迷糊，需要缓一阵', score: 1 },
        { label: '比较清醒，能顺畅开启日常', score: 2 },
        { label: '立刻满血清醒、思维敏锐', score: 3 }
      ]},
      { dim: 1, maxScore: 3, text: '如果必须参加一场耗时 2 小时的高强度烧脑测试，你最想约在：', options: [
        { label: '晚上 19:00 – 22:00', score: 0 },
        { label: '下午 15:00 – 18:00', score: 1 },
        { label: '上午 10:00 – 12:00', score: 2 },
        { label: '清晨 8:00 – 10:00', score: 3 }
      ]},
      { dim: 1, maxScore: 3, text: '下午 2 点到 4 点这段时间，你的真实状态更像：', options: [
        { label: '严重低谷，只想闭眼放空', score: 0 },
        { label: '效率微降，适合做机械杂事', score: 1 },
        { label: '还算平稳，能正常推进任务', score: 2 },
        { label: '手感极佳，效率不输上午', score: 3 }
      ]},
      { dim: 2, maxScore: 3, text: '晚上 11 点钟，你的大脑和身体通常处于什么状态？', options: [
        { label: '早已困得睁不开眼', score: 0 },
        { label: '有明显睡意，准备收尾休息', score: 1 },
        { label: '还挺精神，刚好进入私享时间', score: 2 },
        { label: '灵感爆发！这才是真正属于我的黄金时段', score: 3 }
      ]},
      { dim: 2, maxScore: 3, text: '你最容易产出深度思考或神来之笔的时段是：', options: [
        { label: '清晨安静无人的时候', score: 0 },
        { label: '上午阳光正好的时候', score: 1 },
        { label: '傍晚到晚间九点', score: 2 },
        { label: '夜深人静十点之后', score: 3 }
      ]},
      { dim: 3, maxScore: 3, text: '工作日和周末，你的入睡时间通常会相差多少？', options: [
        { label: '相差 3 小时以上，周末彻底放飞', score: 0 },
        { label: '相差 1.5 – 3 小时', score: 1 },
        { label: '相差 1 小时以内', score: 2 },
        { label: '几乎完全一致，自带生物闹钟', score: 3 }
      ]},
      { dim: 3, maxScore: 3, text: '如果用一种动物形容你的昼夜节拍，你直觉是：', options: [
        { label: '彻底的午夜猫头鹰', score: 0 },
        { label: '偏夜行的黄昏孤狼', score: 1 },
        { label: '随日光运转的均衡白鸽', score: 2 },
        { label: '迎着朝阳苏醒的清晨云雀', score: 3 }
      ]}
    ],
    buildReport(scores) {
      const [morn, aft, night] = scores;
      const type = night >= 68 && morn < 45
        ? { n: '午夜猫头鹰型 · 深夜高光脑', peak: '21:00 – 01:00', q: '你不是懒散，而是你的创造力基因天生在世界安静下来后才全功率点亮。' }
        : morn >= 65
          ? { n: '清晨云雀型 · 晨光先发脑', peak: '07:30 – 11:30', q: '清晨的清澈空气就是你最好的咖啡，把最难的事放在上午你能事半功倍。' }
          : { n: '白昼均衡型 · 弹性双峰脑', peak: '10:00 – 12:00 & 16:00 – 19:00', q: '你的生物钟弹性极佳，既能跟上社会常规节奏，也能偶尔在夜晚捕捉灵感。' };
      return {
        avatarKey: 'QUIET',
        kicker: `黄金专注窗口 · ${type.peak}`,
        name: type.n,
        quote: type.q,
        tags: [`黄金窗口 ${type.peak}`, morn >= 60 ? '晨间高效' : '晚间发力'],
        advice: `把每天最耗脑力的核心任务排进「${type.peak}」，把回消息和机械事务丢进低谷期，你会立刻感觉轻松一半。`,
        artifactName: '日晷沙漏',
        artifactEmoji: '⏳'
      };
    }
  });
})();
