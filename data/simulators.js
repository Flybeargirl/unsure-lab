/**
 * UNSURE LAB 5.0 · Engine 5: Live Reactive Reality Simulators (5 Cockpits)
 * 1. 打工人性价比（牛马指数）实时推演器
 * 2. 理想伴侣现实概率推演器
 * 3. 人生轨迹与阶段能量推演器 (NEW)
 * 4. 职业赛道与转型可行性推演器 (NEW)
 * 5. 家庭与亲密关系温度推演器 (NEW)
 */
window.UNSURE_SIMULATORS = [
  {
    id: 'sim-work-worth',
    title: '打工人性价比（牛马指数）推演器',
    shortTitle: '打工人性价比',
    badge: '职场回报模型',
    theme: 'amber',
    avatarKey: 'SIM',
    artifactName: '工位沙漏',
    artifactEmoji: '☕',
    desc: '拖动月薪、通勤、加班、老板含糖量与摸鱼自由度，实时算出这份班到底值不值得上。',
    sliders: [
      { key: 'salary', label: '月到手薪资（千元）', min: 3, max: 60, step: 1, val: 15, unit: 'k' },
      { key: 'hours', label: '日均真实工时（含隐形加班）', min: 5, max: 14, step: 0.5, val: 9, unit: '小时' },
      { key: 'commute', label: '单程通勤耗时', min: 0, max: 120, step: 5, val: 35, unit: '分钟' },
      { key: 'boss', label: '领导/团队正常度（10分=神仙）', min: 1, max: 10, step: 1, val: 7, unit: '分' },
      { key: 'freedom', label: '摸鱼与自主支配空间', min: 1, max: 10, step: 1, val: 6, unit: '分' },
      { key: 'growth', label: '个人履历/技能复利感', min: 1, max: 10, step: 1, val: 6, unit: '分' }
    ],
    evaluate(v) {
      const hourly = (v.salary * 1000) / (21.75 * (v.hours + (v.commute * 2) / 60));
      const base = Math.min(45, hourly * 0.42);
      const env = (v.boss * 2.4) + (v.freedom * 1.8) + (v.growth * 1.8);
      const score = Math.max(8, Math.min(99, Math.round(base + env - Math.max(0, v.hours - 8) * 3.5)));
      const tier = score >= 80 ? '神仙养老 / 复利局'
        : score >= 62 ? '体面稳健 · 值得继续攒钱'
        : score >= 44 ? '微妙拉扯 · 建议骑驴找马'
        : '高危牛马预警 · 保护发际线';
      const quote = score >= 75
        ? `折合真实时薪约 ¥${Math.round(hourly)}/h，情绪损耗低、时间有余地，这份班上得相当体面。`
        : score >= 50
          ? `真实时薪约 ¥${Math.round(hourly)}/h，不算血亏但隐性消耗偏高，记得把下班后的精力留给自己。`
          : `折算通勤与加班后真实时薪仅约 ¥${Math.round(hourly)}/h，你的时间和情绪正在被明显低估。`;
      return {
        score, unit: '分', tier, quote,
        metrics: [
          { k: '真实时薪', v: `¥${Math.round(hourly)}/h` },
          { k: '每日时间成本', v: `${(v.hours + (v.commute * 2) / 60).toFixed(1)}h` },
          { k: '情绪含糖量', v: `${v.boss * 10}%` }
        ],
        scores: [
          Math.min(98, Math.round(hourly * 0.8)),
          Math.max(10, Math.round(100 - v.hours * 6.5)),
          Math.max(10, Math.round(100 - v.commute * 0.75)),
          v.boss * 10,
          v.freedom * 10
        ],
        dims: [
          { name: '薪资回报', short: '薪资' },
          { name: '工时友好', short: '工时' },
          { name: '通勤舒适', short: '通勤' },
          { name: '团队氛围', short: '团队' },
          { name: '自由度', short: '自由' }
        ]
      };
    }
  },
  {
    id: 'sim-partner-prob',
    title: '理想伴侣现实概率推演器',
    shortTitle: '理想伴侣概率',
    badge: '现实条件漏斗',
    theme: 'coral',
    avatarKey: 'LOVE',
    artifactName: '缘分滤镜',
    artifactEmoji: '🔮',
    desc: '调整你对情绪稳定、眼缘审美、财务契合、精神同频与边界感的门槛，实时算出命中概率。',
    sliders: [
      { key: 'eq', label: '情绪稳定与高情商沟通', min: 1, max: 10, step: 1, val: 8, unit: '级' },
      { key: 'look', label: '颜值/眼缘与清爽审美', min: 1, max: 10, step: 1, val: 7, unit: '级' },
      { key: 'income', label: '经济独立与财务契合度', min: 1, max: 10, step: 1, val: 7, unit: '级' },
      { key: 'soul', label: '精神同频与兴趣共鸣', min: 1, max: 10, step: 1, val: 8, unit: '级' },
      { key: 'bound', label: '边界清晰、不内耗不控制', min: 1, max: 10, step: 1, val: 8, unit: '级' }
    ],
    evaluate(v) {
      const factor = (x) => Math.max(0.18, 1.08 - x * 0.088);
      const rawProb = factor(v.eq) * factor(v.look) * factor(v.income) * factor(v.soul) * factor(v.bound) * 100;
      const prob = Math.max(0.12, Math.min(48, Number(rawProb.toFixed(2))));
      const tier = prob >= 12 ? '高遇合率 · 务实舒展型'
        : prob >= 3.5 ? '稀有但真实 · 精准筛选型'
        : prob >= 0.8 ? '百里挑一 · 宁缺毋滥派'
        : 'SSR 隐藏款 · 先抓 2 条底线';
      const quote = prob >= 4
        ? `在适龄同城人群中约有 ${prob}% 的潜在契合池——标准清晰又不失弹性，重点是走进高频高质量圈子。`
        : `多重高门槛叠加后匹配率约 ${prob}%，说明你极看重灵魂质感。把非核心项放宽 1–2 格，候选池会扩大 4 倍。`;
      return {
        score: prob, unit: '%', tier, quote,
        metrics: [
          { k: '理论命中率', v: `${prob}%` },
          { k: '最硬核门槛', v: v.soul >= v.eq ? '精神同频' : '情绪稳定' },
          { k: '择偶风格', v: prob < 2 ? '极高纯度' : '均衡务实' }
        ],
        scores: [v.eq * 10, v.look * 10, v.income * 10, v.soul * 10, v.bound * 10],
        dims: [
          { name: '情绪稳定', short: '情绪' },
          { name: '眼缘审美', short: '眼缘' },
          { name: '财务契合', short: '财务' },
          { name: '精神同频', short: '同频' },
          { name: '边界清晰', short: '边界' }
        ]
      };
    }
  },
  {
    id: 'sim-life-path',
    title: '人生轨迹与阶段能量推演器',
    shortTitle: '人生阶段推演',
    badge: '3–5年成长模型',
    theme: 'blue',
    avatarKey: 'MBTI',
    artifactName: '人生罗盘',
    artifactEmoji: '🧭',
    desc: '输入当前年龄、储蓄安全垫、体能作息、学习复利与人际支点，推演未来 3–5 年的人生跃迁势能。',
    sliders: [
      { key: 'age', label: '当前人生坐标（年龄）', min: 18, max: 55, step: 1, val: 27, unit: '岁' },
      { key: 'reserve', label: '抗风险现金流安全垫（月数）', min: 0, max: 24, step: 1, val: 6, unit: '个月' },
      { key: 'health', label: '体能精力与睡眠恢复度', min: 1, max: 10, step: 1, val: 7, unit: '分' },
      { key: 'compound', label: '技能/作品长期复利投入', min: 1, max: 10, step: 1, val: 7, unit: '分' },
      { key: 'support', label: '高质量关系与情绪后盾', min: 1, max: 10, step: 1, val: 6, unit: '分' },
      { key: 'clarity', label: '对未来 3 年主线的清晰度', min: 1, max: 10, step: 1, val: 6, unit: '分' }
    ],
    evaluate(v) {
      const stage = v.age < 25 ? '探索试错期' : v.age < 33 ? '主线起飞期' : v.age < 43 ? '复利跃迁期' : '通透掌舵期';
      const score = Math.max(15, Math.min(98, Math.round(
        Math.min(25, v.reserve * 1.4) + v.health * 2.0 + v.compound * 2.4 + v.support * 1.6 + v.clarity * 1.8
      )));
      const tier = score >= 78 ? `${stage} · 高势能起飞`
        : score >= 60 ? `${stage} · 稳态积蓄中`
        : `${stage} · 建议先补底盘`;
      const quote = score >= 75
        ? `你正处在「${stage}」，底盘与复利感兼备。未来 3 年最适合押注一个可积累个人品牌或核心资产的长线项目。`
        : `你在「${stage}」具备不错潜力，但精力恢复或安全垫仍有拉扯。先把最低那一项短板抬高 2 格，节奏会立刻顺畅。`;
      return {
        score, unit: '分', tier, quote,
        metrics: [
          { k: '人生阶段', v: stage },
          { k: '抗风险底盘', v: `${v.reserve}个月` },
          { k: '跃迁势能', v: score >= 75 ? '高弹性' : '蓄力期' }
        ],
        scores: [
          Math.min(100, Math.round((v.reserve / 18) * 100)),
          v.health * 10,
          v.compound * 10,
          v.support * 10,
          v.clarity * 10
        ],
        dims: [
          { name: '财务底盘', short: '底盘' },
          { name: '体能精力', short: '精力' },
          { name: '复利积累', short: '复利' },
          { name: '关系支点', short: '支点' },
          { name: '主线清晰', short: '主线' }
        ]
      };
    }
  },
  {
    id: 'sim-career-pivot',
    title: '职业赛道与转型可行性推演器',
    shortTitle: '职业转型推演',
    badge: '赛道切换决策',
    theme: 'violet',
    avatarKey: 'DEPTH',
    artifactName: '赛道棱镜',
    artifactEmoji: '🚀',
    desc: '量化行业景气度、可迁移技能、热爱燃料与试错资金，推演你此刻适合「稳守 / 副业验证 / 果断转型」。',
    sliders: [
      { key: 'trend', label: '目标赛道未来 5 年景气度', min: 1, max: 10, step: 1, val: 7, unit: '分' },
      { key: 'skill', label: '已有技能的可迁移匹配度', min: 1, max: 10, step: 1, val: 6, unit: '分' },
      { key: 'passion', label: '真实兴趣与内驱燃料', min: 1, max: 10, step: 1, val: 8, unit: '分' },
      { key: 'runway', label: '转型空窗期可支撑时长', min: 1, max: 18, step: 1, val: 6, unit: '个月' },
      { key: 'network', label: '目标领域人脉或作品背书', min: 1, max: 10, step: 1, val: 5, unit: '分' }
    ],
    evaluate(v) {
      const score = Math.max(12, Math.min(98, Math.round(
        v.trend * 2.4 + v.skill * 2.4 + v.passion * 1.8 + Math.min(20, v.runway * 1.4) + v.network * 1.6
      )));
      const tier = score >= 76 ? '绿灯窗口 · 可果断切换'
        : score >= 56 ? '黄灯试水 · 副业/MVP先跑通'
        : '红灯蓄力 · 先攒筹码与作品';
      const quote = score >= 76
        ? '你的赛道趋势、技能迁移与试错底盘已经对齐，拖延的机会成本高于行动风险，可以直接启动切轨计划。'
        : score >= 56
          ? '方向有戏但筹码还差临门一脚：最聪明的走法是用 90 天业余时间跑出一个最小作品或首笔收入，再正式转身。'
          : '现在裸辞或硬转压力偏大，建议先在当前岗位悄悄补齐作品集与 6 个月现金垫。';
      return {
        score, unit: '分', tier, quote,
        metrics: [
          { k: '建议策略', v: score >= 76 ? '果断切轨' : score >= 56 ? '副业验证' : '蓄力攒牌' },
          { k: '安全跑道', v: `${v.runway}个月` },
          { k: '迁移优势', v: `${v.skill * 10}%` }
        ],
        scores: [v.trend * 10, v.skill * 10, v.passion * 10, Math.min(100, v.runway * 6), v.network * 10],
        dims: [
          { name: '行业趋势', short: '趋势' },
          { name: '技能迁移', short: '技能' },
          { name: '热爱燃料', short: '热爱' },
          { name: '安全跑道', short: '跑道' },
          { name: '作品人脉', short: '背书' }
        ]
      };
    }
  },
  {
    id: 'sim-family-bond',
    title: '家庭与亲密关系温度推演器',
    shortTitle: '家庭关系温度',
    badge: '关系健康诊断',
    theme: 'mint',
    avatarKey: 'ANCHOR',
    artifactName: '暖灯茶杯',
    artifactEmoji: '🏡',
    desc: '调节有效沟通、边界尊重、分工公平感、情绪兜底与共同期待，实时推演家庭/伴侣关系的健康温度。',
    sliders: [
      { key: 'comm', label: '不带指责的有效沟通质量', min: 1, max: 10, step: 1, val: 7, unit: '分' },
      { key: 'bound', label: '彼此独立空间与边界尊重', min: 1, max: 10, step: 1, val: 7, unit: '分' },
      { key: 'fair', label: '家务/经济/责任分工公平感', min: 1, max: 10, step: 1, val: 6, unit: '分' },
      { key: 'warm', label: '脆弱时刻的情绪兜底能力', min: 1, max: 10, step: 1, val: 8, unit: '分' },
      { key: 'future', label: '对未来生活节奏的一致度', min: 1, max: 10, step: 1, val: 7, unit: '分' }
    ],
    evaluate(v) {
      const score = Math.max(10, Math.min(99, Math.round(
        v.comm * 2.4 + v.bound * 2.0 + v.fair * 1.8 + v.warm * 2.2 + v.future * 1.6
      )));
      const tier = score >= 80 ? '恒温港湾 · 高滋养关系'
        : score >= 62 ? '微温平稳 · 可小步升温'
        : score >= 44 ? '摩擦预警 · 需对齐边界'
        : '高内耗警报 · 优先止损修复';
      const quote = score >= 78
        ? '这段关系具备难得的「既亲密又松弛」质感，彼此既是队友也是情绪后盾，记得继续保持日常小仪式感。'
        : '关系底色仍在，但分工或沟通里藏着未说破的委屈。选一个安静晚上用「我感到…我希望…」做一次温和对齐，升温最快。';
      return {
        score, unit: '℃', tier, quote,
        metrics: [
          { k: '关系温度', v: `${score}℃` },
          { k: '安全兜底', v: `${v.warm * 10}%` },
          { k: '磨合状态', v: score >= 75 ? '顺畅同频' : '需轻量对齐' }
        ],
        scores: [v.comm * 10, v.bound * 10, v.fair * 10, v.warm * 10, v.future * 10],
        dims: [
          { name: '有效沟通', short: '沟通' },
          { name: '边界尊重', short: '边界' },
          { name: '分工公平', short: '分工' },
          { name: '情绪兜底', short: '兜底' },
          { name: '未来同频', short: '同频' }
        ]
      };
    }
  }
];
