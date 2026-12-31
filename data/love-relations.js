/**
 * UNSURE LAB 4.0 · 情感与亲密关系矩阵
 * 十二系情感人设(滑卡) / 成人依恋(真二维象限) / 恋爱脑(滑卡) / 这算出轨吗(滑卡) / 占有欲与感情洁癖(滑选)
 */
(function () {
  window.UNSURE_QUIZZES = window.UNSURE_QUIZZES || [];

  // 8. 十二系情感人设 (12题, 左右直觉推卡引擎)
  const TWELVE_TYPES = [
    { name: '月光系 · 温柔分寸', quote: '你的爱像窗台上的清辉，既照亮对方，又从不灼伤彼此的呼吸感。', tags: ['高级分寸感', '静水流深', '清醒浪漫'] },
    { name: '重力系 · 高浓度倾注', quote: '一旦认定一个人，你就会把世界的重心悄悄往对方那边倾斜。', tags: ['极致偏爱', '全情投入', '炽热直球'] },
    { name: '深海系 · 慢热蓄能', quote: '表面风平浪静，水下却是只对极少数人开放的蔚蓝深渊。', tags: ['慢热长情', '灵魂共振', '高门槛真心'] },
    { name: '电波系 · 奇频同振', quote: '比起甜言蜜语，你更沦陷于「我刚抛一个冷门梗你居然接住了」的瞬间。', tags: ['精神同频', '脑洞伴侣', '反套路心动'] },
    { name: '清醒系 · 自洽边界', quote: '爱你是真的，但绝不为了爱丢掉自己的秩序与尊严也是真的。', tags: ['独立清醒', '势均力敌', '低内耗恋爱'] },
    { name: '守护系 · 行动托底', quote: '你很少把爱挂在嘴边，却把对方提过的每件小事都悄悄办妥了。', tags: ['细节暖光', '长情可靠', '行动派温柔'] }
  ];

  window.UNSURE_QUIZZES.push({
    id: 'twelve-love',
    title: '十二系情感人设观测',
    shortTitle: '十二系情感人设',
    category: 'love',
    categoryLabel: '情感关系',
    engine: 'swipe',
    theme: 'coral',
    avatarKey: 'LOVE',
    featured: true,
    badge: '左右滑卡 · 12题',
    duration: '约 1.5 分钟',
    artifactName: '潮汐心动贝',
    artifactEmoji: '🐚',
    guideIntro: '重力、月光、深海、电波、清醒、守护……每个人爱人的方式都有独特频率。用 12 张左右直觉卡片，捕捉你在暧昧、热恋与独处里的真实情感人设。',
    guideTip: '轻点或左右滑动卡片选择最戳你的那一面，越快越准。',
    dims: [
      { name: '浓度与引力', short: '浓度', leftLabel: '轻盈留白', rightLabel: '高浓倾注' },
      { name: '分寸与清醒', short: '清醒', leftLabel: '情绪沉浸', rightLabel: '边界清醒' },
      { name: '电波与脑洞', short: '电波', leftLabel: '烟火实在', rightLabel: '灵魂奇频' },
      { name: '行动守护力', short: '守护', leftLabel: '口头甜度', rightLabel: '行动托底' }
    ],
    questions: [
      { dim: 0, text: '关系刚进入暧昧期时，你内心更偏向：', left: { text: '顺其自然，享受若即若离的微风感' }, right: { text: '信号明确，想尽快确认彼此的心意' } },
      { dim: 0, text: '爱上一个人后，TA 在你生活里的权重：', left: { text: '是并肩看风景的伙伴，各留自留地' }, right: { text: '会迅速变成我每天情绪的主坐标' } },
      { dim: 0, text: '对方一整天忙碌没回消息，你的第一反应：', left: { text: '正好专心做自己的事，晚上再聊' }, right: { text: '嘴上不说，心里其实一直在等提示音' } },
      { dim: 1, text: '当亲密关系让你感到明显内耗时：', left: { text: '会先反复挽留，舍不得轻易松手' }, right: { text: '痛过之后会果断抽离，绝不自我折磨' } },
      { dim: 1, text: '你更欣赏哪种爱情状态？', left: { text: '彼此融化，恨不得分享每一秒心情' }, right: { text: '像两棵并肩的树，亲密却保持独立呼吸' } },
      { dim: 1, text: '吵架上头时，你通常会：', left: { text: '情绪先涌上来，需要对方立刻哄好' }, right: { text: '先按下暂停键，冷静理清再谈' } },
      { dim: 2, text: '哪一瞬间最容易让你瞬间心动？', left: { text: '记住你口味、天冷递外套的踏实细节' }, right: { text: '深夜聊起荒诞脑洞却一拍即合的默契' } },
      { dim: 2, text: '如果伴侣完全不懂你的冷门爱好：', left: { text: '没关系，生活中互相照顾好就够了' }, right: { text: '会觉得少了一块最重要的精神拼图' } },
      { dim: 2, text: '你理想中的约会更接近：', left: { text: '一起买菜做饭、逛街看电影的松弛日常' }, right: { text: '去小众展馆、深夜散步聊宇宙与人生' } },
      { dim: 3, text: '表达喜欢时，你更常通过：', left: { text: '直接夸奖、撒娇和情绪饱满的表达' }, right: { text: '帮对方解决麻烦、默默兜底的行动' } },
      { dim: 3, text: '伴侣生病或遇挫时，你的本能动作：', left: { text: '一直陪着聊天安抚，把情绪接稳' }, right: { text: '买好药、查好方案，把后顾之忧清干净' } },
      { dim: 3, text: '你更容易被哪种人长久留住？', left: { text: '永远能给你新鲜感与情绪火花的人' }, right: { text: '说到做到、让你完全不用猜疑的稳重之人' } }
    ],
    buildReport(scores) {
      const [conc, clear, wave, guard] = scores;
      const pick = conc >= 65 && clear < 50 ? TWELVE_TYPES[1]
        : wave >= 65 ? TWELVE_TYPES[3]
        : clear >= 65 && conc < 55 ? TWELVE_TYPES[4]
        : guard >= 65 ? TWELVE_TYPES[5]
        : conc < 50 ? TWELVE_TYPES[0] : TWELVE_TYPES[2];
      return {
        avatarKey: 'LOVE',
        kicker: '十二系情感人设档案',
        name: pick.name,
        quote: pick.quote,
        tags: pick.tags,
        artifactName: '潮汐心动贝',
        artifactEmoji: '🐚'
      };
    }
  });

  // 9. 成人依恋二维象限图 (12题, 焦虑6题×回避6题, 真·二维十字象限散点图!)
  window.UNSURE_QUIZZES.push({
    id: 'attachment',
    title: '成人依恋二维象限图',
    shortTitle: '成人依恋象限',
    category: 'love',
    categoryLabel: '情感关系',
    engine: 'likert',
    theme: 'coral',
    avatarKey: 'LOVE',
    chartType: 'quadrant_spectrum',
    quadrantCfg: {
      xLeft: '高回避 · 习惯退半步', xRight: '低回避 · 自在靠近',
      yTop: '低焦虑 · 内核安心', yBottom: '高焦虑 · 敏感确认',
      qTL: '疏离回避型', qTR: '安全型 · 晴昼港湾',
      qBL: '恐惧矛盾型', qBR: '焦虑追光型'
    },
    duration: '约 2 分钟',
    artifactName: '双星引力仪',
    artifactEmoji: '🪐',
    guideIntro: '基于经典 ECR 亲密关系双轴模型（依恋焦虑 × 亲密回避），12 题精准定位你在二维象限里的真实坐标，看清你在亲密关系中「靠近」与「退缩」的底层开关。',
    guideTip: '没有好坏对错，依恋模式是可以随着自我觉察和健康关系慢慢流动的。',
    dims: [
      { name: '亲密自在度 (低回避)', short: '自在靠近', leftLabel: '容易退缩', rightLabel: '坦然依赖' },
      { name: '关系安心度 (低焦虑)', short: '内核安心', leftLabel: '敏感担忧', rightLabel: '笃定信任' },
      { name: '情绪表达力', short: '表达力', leftLabel: '藏在心底', rightLabel: '坦诚开口' },
      { name: '边界弹性', short: '边界弹性', leftLabel: '紧绷防御', rightLabel: '松弛流动' }
    ],
    questions: [
      { dim: 0, text: '当一段关系变得非常亲密时，我反而会莫名想往后退半步透透气。', reverse: true },
      { dim: 0, text: '在最信任的伴侣面前展现脆弱或求助，对我来说并不难堪。' },
      { dim: 0, text: '我习惯自己扛下所有事，总觉得太依赖别人迟早会让人失望。', reverse: true },
      { dim: 1, text: '伴侣回复变慢或语气变淡时，我很容易联想到「是不是对我冷淡了」。', reverse: true },
      { dim: 1, text: '即使彼此暂时各忙各的，我内心也笃定我们的联结依然稳固。' },
      { dim: 1, text: '我需要高频的确认与回应，才能彻底安抚心里那点隐隐的不安。', reverse: true },
      { dim: 2, text: '心里有委屈或介意的小事时，我能温和直接地说出来，而不是冷战生闷气。' },
      { dim: 2, text: '比起直说「我想你了」，我更常等对方先主动试探。', reverse: true },
      { dim: 2, text: '我相信健康的亲密允许双方摊开真实需求，而不必靠猜。' },
      { dim: 3, text: '伴侣拥有独立的社交圈和独处时间，会让我觉得这段关系更健康。' },
      { dim: 3, text: '一旦察觉关系里有一丝失控迹象，我就会立刻拉响警报。', reverse: true },
      { dim: 3, text: '发生分歧后，我通常相信我们能通过沟通修复，而不是立刻想到最坏结局。' }
    ],
    buildReport(scores) {
      const [comfort, calm] = scores;
      const name = comfort >= 52 && calm >= 52 ? '安全型 · 晴昼港湾'
        : comfort >= 52 && calm < 52 ? '焦虑追光型 · 敏感天线'
        : comfort < 52 && calm >= 52 ? '疏离回避型 · 孤岛灯塔'
        : '恐惧矛盾型 · 又想靠近又怕痛';
      return {
        avatarKey: 'LOVE',
        kicker: 'ECR 成人依恋二维坐标',
        name,
        quote: '看清自己保护自己的旧方式，就是关系开始变松弛的第一步。',
        tags: [comfort >= 52 ? '乐于靠近' : '珍视独处安全距离', calm >= 52 ? '内核笃定' : '高敏需要确认'],
        quadrantXY: { x: comfort, y: calm },
        artifactName: '双星引力仪',
        artifactEmoji: '🪐'
      };
    }
  });

  // 10. 恋爱脑与理性边界 (12题, 滑卡)
  window.UNSURE_QUIZZES.push({
    id: 'love-brain',
    title: '恋爱脑与理性边界指数',
    shortTitle: '恋爱脑指数',
    category: 'love',
    categoryLabel: '情感关系',
    engine: 'swipe',
    theme: 'coral',
    avatarKey: 'LOVE',
    duration: '约 1.5 分钟',
    artifactName: '清醒温度计',
    artifactEmoji: '🌡️',
    guideIntro: '你是在爱里依然手握方向盘的清醒玩家，还是容易为了心动把理智一键静音的浪漫派？12 张情景卡测出你的真实恋爱脑含糖量。',
    guideTip: '按你「真的谈恋爱时」的本能选择，别选理智教科书答案。',
    dims: [
      { name: '情绪卷入度', short: '卷入度', leftLabel: '独立稳定', rightLabel: '随TA起伏' },
      { name: '自我保留度', short: '自我保留', leftLabel: '容易让渡', rightLabel: '主线稳固' },
      { name: '滤镜厚度', short: '滤镜厚度', leftLabel: '火眼金睛', rightLabel: '自带美颜' },
      { name: '止损果断度', short: '止损力', leftLabel: '心软拉扯', rightLabel: '干净利落' }
    ],
    questions: [
      { dim: 0, text: '对方一句随口的冷淡回复，能影响你心情多久？', left: { text: '最多五分钟，该干嘛干嘛' }, right: { text: '整个下午都在脑内复盘哪里出了问题' } },
      { dim: 0, text: '热恋期里，手机消息提示音对你的支配力：', left: { text: '忙正事时照样静音，忙完再回' }, right: { text: '几乎秒回，还会忍不住反复看聊天框' } },
      { dim: 0, text: '你更容易因为恋爱变得：', left: { text: '能量更足，生活主线更清晰' }, right: { text: '情绪起伏变大，喜怒全系在对方身上' } },
      { dim: 1, text: '如果伴侣希望你放弃一个很喜欢的爱好或城市规划：', left: { text: '为了在一起，我会认真考虑妥协' }, right: { text: '绝不轻易让渡，真正爱我的人会尊重我主线' } },
      { dim: 1, text: '恋爱之后，你和老朋友见面的频率：', left: { text: '明显减少，大部分时间都围着伴侣转' }, right: { text: '基本不变，友情和独处同样不可替代' } },
      { dim: 1, text: '当两人作息或消费习惯冲突时：', left: { text: '我常常先默默迁就对方' }, right: { text: '摊开协商，找到双方都舒服的折中线' } },
      { dim: 2, text: '朋友提醒你对方有个明显缺点时，你更常想：', left: { text: '冷静观察，把朋友的话放进验证清单' }, right: { text: '他只是不善表达，其实对我挺好的' } },
      { dim: 2, text: '对方偶尔做到一件本分小事（比如按时赴约）：', left: { text: '这是基本尊重，挺好但不会过度感动' }, right: { text: '瞬间心动，觉得他细节满分' } },
      { dim: 2, text: '遇到明显敷衍的借口时：', left: { text: '一眼看穿，内心悄悄扣分' }, right: { text: '忍不住帮他找理由「可能真的太忙了」' } },
      { dim: 3, text: '如果对方踩中你明确说过的底线：', left: { text: '心软再给一次机会，看看会不会改' }, right: { text: '原则问题零容忍，痛也会果断转身' } },
      { dim: 3, text: '一段已经明显消耗你的关系，你平均会拖多久？', left: { text: '拉扯很久，直到攒够彻底的失望' }, right: { text: '沟通无效确认无解后，干脆利落收尾' } },
      { dim: 3, text: '分手后如果前任回头求和：', left: { text: '只要对方态度诚恳，很容易心软动摇' }, right: { text: '好马不吃回头草，旧问题不会凭空消失' } }
    ],
    buildReport(scores) {
      const idx = Math.round((scores[0] + (100 - scores[1]) + scores[2] + (100 - scores[3])) / 4);
      const name = idx >= 70 ? `高糖浪漫派 (${idx}%)` : idx >= 45 ? `微醺半清醒 (${idx}%)` : `人间清醒掌舵者 (${idx}%)`;
      return {
        avatarKey: 'LOVE',
        kicker: `恋爱脑含糖量 · ${idx}%`,
        name,
        quote: idx >= 60 ? '你不是盲目，只是在爱里习惯把真诚押到满仓。' : '你把爱当成锦上添花，而不是交出人生方向盘的筹码。',
        tags: [idx >= 60 ? '高投入心动' : '低内耗恋爱', scores[3] >= 55 ? '止损果断' : '重情心软'],
        artifactName: '清醒温度计',
        artifactEmoji: '🌡️'
      };
    }
  });

  // 11. 这算出轨吗？亲密边界探测 (12题, 滑卡)
  window.UNSURE_QUIZZES.push({
    id: 'cheating-line',
    title: '「这算出轨吗？」边界探测',
    shortTitle: '这算出轨吗',
    category: 'love',
    categoryLabel: '情感关系',
    engine: 'swipe',
    theme: 'violet',
    avatarKey: 'DARK',
    duration: '约 1.5 分钟',
    artifactName: '边界刻度尺',
    artifactEmoji: '📏',
    guideIntro: '发朋友圈屏蔽伴侣、深夜给异性讲心事、留着前任照片……每个人的亲密红线完全不同。12 个极具争议的真实灰色场景，测出你的边界洁癖度与最不能碰的雷区。',
    guideTip: '左滑「能接受 / 不算」，右滑「越界了 / 绝对不行」。',
    dims: [
      { name: '精神边界敏感度', short: '精神红线', leftLabel: '松弛信任', rightLabel: '严守唯一' },
      { name: '透明知情需求', short: '透明需求', leftLabel: '各自留白', rightLabel: '清晰报备' },
      { name: '前任与过往介意度', short: '过往介意', leftLabel: '既往不咎', rightLabel: '彻底清零' },
      { name: '社交分寸洁癖', short: '社交分寸', leftLabel: '大方随和', rightLabel: '界限分明' }
    ],
    questions: [
      { dim: 0, text: '伴侣每天和一位固定异性聊心事，但从不见面：', left: { text: '只要坦荡不隐瞒，可以理解' }, right: { text: '情绪依赖转移，已经算精神越界' } },
      { dim: 0, text: '伴侣在心底一直藏着一个忘不掉的白月光：', left: { text: '回忆属于过去，当下对我好就行' }, right: { text: '无法接受心里住着另一个人' } },
      { dim: 0, text: '伴侣在游戏/社交软件里和异性组 CP 玩暧昧梗：', left: { text: '线上娱乐不走心，提醒一下即可' }, right: { text: '明确越界，本质是在试探边界' } },
      { dim: 1, text: '伴侣单独和异性吃饭，事前没说事后才顺口提起：', left: { text: '如果是正常朋友，解释清楚就翻篇' }, right: { text: '隐瞒本身就破坏了信任底线' } },
      { dim: 1, text: '伴侣发日常动态时偶尔对特定分组可见或隐藏：', left: { text: '每人都有表达空间，不必全盘监控' }, right: { text: '对伴侣设防隐藏非常减分' } },
      { dim: 1, text: '伴侣把手机密码改了且从不让你碰手机：', left: { text: '尊重隐私，我也不会去翻对方手机' }, right: { text: '突然设防会让我瞬间警觉' } },
      { dim: 2, text: '伴侣相册里还留着前任的合照和纪念礼物：', left: { text: '懒得整理而已，不代表还放不下' }, right: { text: '留着旧物说明心里没彻底清空' } },
      { dim: 2, text: '前任发消息求助，伴侣二话不说去帮忙：', left: { text: '提前告知我且保持距离，可以接受' }, right: { text: '前任就该像合格的过去一样保持静音' } },
      { dim: 2, text: '伴侣和前任依然保持点赞评论的「和平朋友」关系：', left: { text: '体面分手做普通熟人很正常' }, right: { text: '绝不接受，边界必须干干净净' } },
      { dim: 3, text: '伴侣顺路载异性同事回家，对方坐了副驾驶：', left: { text: '顺手帮忙而已，没必要上纲上线' }, right: { text: '副驾有专属感，应该自觉避嫌' } },
      { dim: 3, text: '聚会喝多时，伴侣和异性朋友勾肩搭背拍照：', left: { text: '熟人闹着玩，下次注意就行' }, right: { text: '肢体分寸是底线，完全不能接受' } },
      { dim: 3, text: '伴侣私下给颜值博主频繁打赏或夸奖私信：', left: { text: '当成追星看乐子，金额不大无所谓' }, right: { text: '直接越界，非常下头' } }
    ],
    buildReport(scores) {
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / 4);
      const name = avg >= 72 ? '绝对纯粹 · 高洁癖守界者' : avg >= 48 ? '清晰坦荡 · 对等分寸派' : '松弛高信任 · 留白自由派';
      return {
        avatarKey: 'DARK',
        kicker: `亲密边界洁癖度 · ${avg}%`,
        name,
        quote: '没有所谓「太敏感」或「太心大」，好的关系只是刚好两个人的边界刻度能对齐。',
        tags: [avg >= 65 ? '高纯度唯一感' : '信任优先', scores[0] >= 65 ? '精神红线极严' : '看重现实行动'],
        artifactName: '边界刻度尺',
        artifactEmoji: '📏'
      };
    }
  });

  // 12. 占有欲与感情洁癖光谱 (12题, 5点滑选)
  window.UNSURE_QUIZZES.push({
    id: 'possessive',
    title: '占有欲与感情洁癖光谱',
    shortTitle: '占有欲与洁癖',
    category: 'love',
    categoryLabel: '情感关系',
    engine: 'likert',
    theme: 'coral',
    avatarKey: 'LOVE',
    duration: '约 2 分钟',
    artifactName: '琉璃锁扣',
    artifactEmoji: '🔐',
    guideIntro: '占有欲有时是浓烈偏爱的影子，感情洁癖则是对「唯一感」的执念。12 题温和拆解你的排他浓度、过往介意度与安全感缓冲带。',
    guideTip: '滑动 5 点光带，诚实面对内心那一丝微妙的吃醋与执着。',
    dims: [
      { name: '排他偏爱度', short: '排他度', leftLabel: '大度松弛', rightLabel: '极致专属' },
      { name: '掌控与同步欲', short: '同步欲', leftLabel: '各自自由', rightLabel: '同频报备' },
      { name: '感情纯度洁癖', short: '纯度洁癖', leftLabel: '包容灰色', rightLabel: '容不得沙' },
      { name: '安全感缓冲', short: '安全缓冲', leftLabel: '容易吃醋', rightLabel: '从容自洽' }
    ],
    questions: [
      { dim: 0, text: '我希望自己在伴侣心里拥有绝对不可替代的「第一顺位」。' },
      { dim: 0, text: '看到伴侣对别人展现和我一样的温柔耐心，心里会悄悄冒酸。' },
      { dim: 0, text: '就算深爱一个人，我也觉得彼此完全没必要成为对方世界的绝对中心。', reverse: true },
      { dim: 1, text: '知道伴侣大概的行程和身边有谁，会让我安心很多。' },
      { dim: 1, text: '哪怕在热恋期，我也完全不介意对方周末独自消失半天去放空。', reverse: true },
      { dim: 1, text: '我希望伴侣的社交圈里，大家都清楚知道我的存在。' },
      { dim: 2, text: '一旦发现对方在感情里有过欺骗，就算后来弥补我心里也很难真正复原。' },
      { dim: 2, text: '我宁可高质量单身，也绝不接受将就或带一点敷衍的亲密关系。' },
      { dim: 2, text: '只要整体相处舒服，感情里偶尔出现一点小瑕疵或敷衍我也能大度翻篇。', reverse: true },
      { dim: 3, text: '就算伴侣身边有很多优秀异性，我也相信自己的独特不可替代。' },
      { dim: 3, text: '我很少因为伴侣的正常社交而胡思乱想或暗自较劲。' },
      { dim: 3, text: '伴侣回复消息变慢或和异性多聊两句时，我很容易忍不住胡思乱想。', reverse: true }
    ],
    buildReport(scores) {
      const heat = Math.round((scores[0] + scores[1] + scores[2]) / 3);
      const name = heat >= 70 ? '琉璃偏执 · 极纯占有系' : heat >= 48 ? '微酸守界 · 专属偏爱系' : '清风自洽 · 低占有松弛系';
      return {
        avatarKey: 'LOVE',
        kicker: `占有与纯度指数 · ${heat}%`,
        name,
        quote: '适度的占有欲是热爱的体温，真正的成熟是既敢要偏爱、也给得起自由。',
        tags: [scores[2] >= 65 ? '高纯度洁癖' : '温和包容', scores[3] >= 60 ? '安全感足' : '微酸易吃醋'],
        artifactName: '琉璃锁扣',
        artifactEmoji: '🔐'
      };
    }
  });
})();
