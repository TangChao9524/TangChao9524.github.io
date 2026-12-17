import { asset } from '../lib/asset'
import { extraProjects } from './extraProjects'

const img = (name) => asset(`assets/img/${name}.webp`)

export const categories = [
  {
    slug: 'ecommerce',
    index: '01',
    name: '电商设计',
    en: 'E-COMMERCE DESIGN',
    tagline: '从产品到转化',
    cover: img('cat-ecommerce-2'),
    coverPosition: 'center 55%',
    desc: '围绕平台规范、产品卖点与用户决策路径，建立从主图、详情页到 A+ 与广告素材的完整视觉系统。',
    intro:
      '电商视觉不是把产品修得好看，而是让用户在最短时间内读懂产品、相信产品，并完成点击与转化。',
    projects: ['e-bike', 'pet-supplies', 'car-fridge', 'home-lighting', 'furniture', 'kids-growth'],
  },
  {
    slug: 'packaging',
    index: '02',
    name: '包装设计',
    en: 'PACKAGING DESIGN',
    tagline: '让包装成为媒介',
    cover: img('cat-packaging-2'),
    coverPosition: 'center 40%',
    desc: '从盒型结构、材质工艺到印刷落地，让包装在货架上被拿起，也在社交里被分享。',
    intro:
      '好的包装既要解决运输、陈列与成本，也要在打开之前就完成一次品牌表达。',
    projects: ['dewu-mooncake', 'xiaomi-gift', 'hema-newyear', 'bloomix', 'tianrun-milk', 'uruee'],
  },
  {
    slug: 'branding',
    index: '03',
    name: '品牌设计',
    en: 'BRAND IDENTITY',
    tagline: '从识别到体验',
    cover: img('cat-branding-2'),
    coverPosition: 'center 50%',
    desc: '从品牌定位、标志、色彩到空间与数字触点，建立可长期复用、跨场景一致的品牌资产。',
    intro:
      '品牌不是一张标志，而是一套能被反复识别、持续积累的视觉语言。',
    columns: 2,
    projects: ['newbike', 'funny-art', 'zigong-ip', 'anlovie-parfums'],
  },
  {
    slug: 'vis',
    index: '04',
    name: '视觉识别系统',
    en: 'VISUAL IDENTITY SYSTEM',
    tagline: '让组织拥有一致形象',
    cover: img('cat-vis-2'),
    coverPosition: 'center 40%',
    desc: '面向政企与大型组织，构建覆盖基础系统、应用系统与环境导视的视觉规范与落地手册。',
    intro:
      'VIS 的价值在于统一：让每一次出现，都像来自同一个组织。',
    projects: ['guangzhou-bus', 'shenzhen-court'],
  },
]

export const projects = [
  {
    slug: 'e-bike',
    category: 'ecommerce',
    index: '01',
    title: 'SPOWER E-BIKE',
    cn: '日本市场电动出行视觉全案',
    en: 'SPOWER / JAPAN E-COMMERCE VISUAL SYSTEM',
    client: 'SPOWER',
    year: '2025 — 2026',
    role: '资深视觉设计 / 全案设计',
    cover: img('cover-ebike-05'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-ebike'),
    summary:
      '面向日本市场的多款电助力单车与滑板车产品视觉全案。以统一的产品视觉骨架，适配 Amazon Japan / 乐天平台规范，强化「合规、安全、便携、节能」的产品认知。',
    intro:
      '多款电助力单车与滑板车、多个使用场景、一个品牌。需要在日本电商平台复杂的规范下，把系列感与单品差异同时说清楚。',
    challenge:
      '日本市场对合规、安全与参数呈现有严格要求，同时用户对「便携、节能、城市轻出行」的感知需要被快速建立。多个车型并行开发，视觉语言容易失控。',
    approach:
      '以极简科技与日系精致为基调，先统一产品摄影、信息层级与版式骨架，再用场景与功能可视化区分单品。系列统一、单品差异，降低重复沟通成本。',
    scope: ['视觉定位', '产品矩阵', '详情页', 'A+ 页面', '广告素材'],
    facts: [
      { label: 'CLIENT', value: 'SPOWER' },
      { label: 'YEAR', value: '2025 — 2026' },
      { label: 'ROLE', value: '资深视觉设计 / 全案设计' },
      { label: 'PLATFORM', value: 'Amazon JP / 乐天' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '四款产品，一套视觉骨架',
        body: [
          '多款电助力单车覆盖不同的通勤距离与收纳场景，滑板车补足短途便携需求。视觉系统从产品摄影的机位、光线、背景开始统一，再通过场景与配件区分车型。',
          '这一套骨架让后续新车型可以快速套用，也让日本用户在搜索、比较与决策时，始终看到同一个品牌的表达。',
        ],
      },
      {
        type: 'gallery',
        images: [
          { src: img('eb-new-01'), caption: '产品矩阵 / 四款车型' },
          { src: img('eb-new-02'), caption: '视觉特效 / 结构与性能可视化' },
          { src: img('eb-new-03'), caption: '产品视觉 / SPOWER 系列' },
          { src: img('eb-new-04'), caption: '产品视觉 / 城市通勤' },
          { src: img('eb-new-05'), caption: '卖点可视化 / 电池与续航' },
          { src: img('eb-new-06'), caption: '场景视觉 / 森林骑行' },
          { src: img('eb-new-07'), caption: '产品视觉 / TOB12 折叠车' },
          { src: img('eb-new-08'), caption: '产品视觉 / 城市限定' },
          { src: img('eb-new-09'), caption: '视觉特效 / 电机细节' },
          { src: img('eb-new-10'), caption: '场景视觉 / 产品展示' },
          { src: img('eb-new-11'), caption: '滑板车系列 / 产品展示' },
          { src: img('eb-new-12'), caption: '滑板车系列 / 细节' },
          { src: img('eb-new-13'), caption: '视觉特效 / 滑板车结构' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '从平台规范，到详情页转化',
        body: [
          '针对 Amazon Japan 与乐天的展示规则，重新设计信息优先级：首屏解决「是什么、适合谁」，中段用结构图与参数解释「为什么可信」，尾段用场景与配件完成搭配联想。',
          '系列化模板让详情页从设计到上线的时间显著缩短，也为广告素材、A+ 页面提供了可延展的视觉组件。',
        ],
      },
      {
        type: 'duo',
        images: [
          { src: img('eb-detail-13'), caption: 'Amazon 详情页 / 产品矩阵与信息层级' },
          { src: img('eb-detail-23'), caption: 'Amazon 详情页 / 滑板车系列' },
        ],
      },
    ],
    results: [
      { value: '500+', label: 'X8 单品累计销量（上线 2 个月）' },
      { value: '系列化', label: '主图 / 详情 / A+ 模块可复用至同系列车型' },
      { value: '日本市场', label: '场景与参数结构可迁移，降低新品上新成本' },
    ],
  },
  {
    slug: 'pet-supplies',
    category: 'ecommerce',
    index: '02',
    title: 'PET SUPPLIES',
    cn: '宠物用品系列视觉优化',
    en: 'PET SUPPLIES / VISUAL OPTIMIZATION',
    client: '宠物用品品牌',
    year: '2025',
    role: '视觉设计 / 详情页优化',
    cover: img('cover-pet-26'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-pet'),
    summary:
      '围绕宠物智能用品与出行场景，重构产品视觉与详情页信息层级，让功能卖点在首屏被读懂，也让品牌更有温度。',
    intro:
      '宠物用品的产品功能往往比外观更重要。视觉要先把「它如何让养宠更轻松」讲清楚，再谈好看。',
    challenge:
      '品类同质化严重、功能点密集，用户很难在短时间内理解产品差异；同时宠物用品需要兼顾专业感与情感连接。',
    approach:
      '以真实养宠场景为视觉主轴，重建产品图、卖点图与详情页层级。用宠物与人的互动制造信任，用结构图与使用步骤解释功能。',
    scope: ['视觉优化', '产品图', '详情页', 'A+ 页面'],
    facts: [
      { label: 'CLIENT', value: '宠物用品品牌' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '视觉设计 / 详情页优化' },
      { label: 'SCOPE', value: '宠物电器 / 出行系列' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '先把功能讲清楚',
        body: [
          '从智能猫砂盆、宠物烘干箱到出行推车，每一类产品都对应不同的决策门槛。视觉先做减法：把最影响购买的核心功能提炼成一句可被记住的卖点，再用一组场景图与结构图把它讲透。',
        ],
      },
      { type: 'image', src: img('pet-27'), caption: '智能宠物用品 / 产品视觉' },
      { type: 'image', src: img('pet-28'), caption: 'Amazon 详情页 / 信息层级' },
      {
        type: 'text',
        index: '02',
        title: '从用户痛点，到视觉重构',
        body: [
          '原团队上线的宠物推车视觉方案，在用户反馈与数据表现上未达预期。核心问题集中在：产品卖点传递模糊、场景代入感弱，未能匹配养宠人群的审美偏好与使用需求。',
          '优化从目标用户的购买痛点出发，结合同类爆款宠物推车的设计共性，提炼出「安全性、舒适度、便携性」三大核心卖点。',
          '随后重构主图与详情页逻辑，强化产品结构细节与户外遛宠、车载出行等真实场景，同时调整配色与排版节奏，提升视觉高级感与信息传递效率。',
          '项目复盘：跳出「纯视觉美化」，从用户痛点和转化目标出发，让设计真正服务于商业目标；通过「调研—提炼卖点—重构叙事—落地优化」的流程，解决原方案的根因，而不是做表面修改。',
          '用户反馈明显改善，「卖点模糊、场景无感」的问题被逐步化解，为后续销量增长提供了有力的视觉支撑。',
        ],
      },
      {
        type: 'text',
        index: '03',
        title: '形成可复用的系列语言',
        body: [
          '将产品摄影、字体、图标与版式整理成一套可复用的系列模板，让不同 SKU 在保持差异的同时，仍然属于同一个品牌。',
        ],
      },
      { type: 'image', src: img('pet-4'), caption: 'PET SUPPLIES / 系列视觉' },
    ],
    results: [
      { value: '同系列', label: '推车 / 护理 / 收纳共用视觉模块，缩短上新周期' },
      { value: '场景化', label: '以出行安全与使用场景组织卖点，降低理解成本' },
      { value: '跨平台', label: '同一详情页结构适配不同平台与规格' },
    ],
  },
  {
    slug: 'car-fridge',
    category: 'ecommerce',
    index: '03',
    title: 'CAR FRIDGE',
    cn: '车载冰箱户外产品全案',
    en: 'OUTDOOR / CAR REFRIGERATOR',
    client: '户外出行品牌',
    year: '2025 — 2026',
    role: '视觉设计 / 产品视觉全案',
    cover: img('cover-fridge-31'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-car-fridge'),
    summary:
      '以户外露营、海岸与公路旅行为场景，将车载冰箱的容量、制冷、便携卖点转译为可感知的生活方式视觉。',
    intro:
      '车载冰箱不是一个孤立的产品，它属于一整套户外生活方式。视觉的任务，是把参数变成出发的理由。',
    challenge:
      '产品参数专业且密集，用户难以在详情页中快速建立信任；同时户外品类的视觉同质化严重，缺少生活方式的想象力。',
    approach:
      '用海岸、营地、碎石与天光建立统一的户外场景语言；用产品矩阵图呈现容量与型号差异，用 A+ 页面完成从情感到参数的过渡。',
    scope: ['场景视觉', '产品矩阵', 'A+ 页面', '广告素材'],
    facts: [
      { label: 'CLIENT', value: '户外出行品牌' },
      { label: 'YEAR', value: '2025 — 2026' },
      { label: 'ROLE', value: '视觉设计 / 产品视觉全案' },
      { label: 'SCOPE', value: '车载冰箱 / 户外电源' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '把参数翻译成场景',
        body: [
          '容量、制冷速度、耗电量、便携结构——这些参数只有放进真实的使用场景里，才会变成用户能理解的价值。',
          '视觉从「一次周末露营需要带什么」出发，把产品放进海岸、营地和车尾箱，让用户在想象中使用产品。',
        ],
      },
      { type: 'image', src: img('fridge-34'), caption: '产品视觉 / 车载冰箱' },
      {
        type: 'duo',
        images: [
          { src: img('fridge-32'), caption: 'A+界面' },
          { src: img('fridge-33'), caption: 'A+ 页面 / 参数与场景' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '从产品矩阵到购买理由',
        body: [
          '用统一的产品角度、光影与背景呈现不同容量型号，让用户在比较时把注意力放在「适合哪种出行」，而不是复杂的参数表。',
        ],
      },
      { type: 'image', src: img('fridge-4'), caption: '海岸场景 / 产品矩阵' },
    ],
    results: [
      { value: '亿元', label: '单品类销售规模（项目复盘）' },
      { value: '可延展', label: '容量 / 配色共用 A+ 内容骨架，系列可扩展' },
      { value: '户外场景', label: '车载 / 露营 / 家庭场景可持续延展' },
    ],
  },
  {
    slug: 'dewu-mooncake',
    category: 'packaging',
    index: '01',
    title: '得物 · 中秋礼盒',
    cn: '无限冲击力 / 中秋限定包装',
    en: 'DEWU / MID-AUTUMN PACKAGING',
    client: '得物',
    year: '2025',
    role: '包装设计 / 结构创意',
    cover: img('cover-dewu'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 10',
    cardCover: img('card-dewu'),
    summary:
      '以「无限冲击力」为主题，把潮玩、棋盘游戏与中秋礼盒结合，让包装成为可玩、可收藏、可分享的社交媒介。',
    intro:
      '中秋礼盒不只是一盒月饼，它也是品牌与年轻人发生关系的一次机会。',
    challenge:
      '礼盒市场高度同质化，传统中秋视觉难以触达得物的潮流用户。需要在不脱离节日语境的前提下，做出得物式的表达。',
    approach:
      '把「无限冲击力」做成一个可玩的棋盘游戏：外盒展开即棋盘，内部结构可以组合，包装在打开之后仍然被保留、被拍照、被二次传播。',
    scope: ['礼盒结构', '主视觉', '插画', '印刷工艺'],
    facts: [
      { label: 'CLIENT', value: '得物' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '包装设计 / 结构创意' },
      { label: 'SCOPE', value: '中秋礼盒 / 棋盘游戏' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '包装即媒介',
        body: [
          '以「无限冲击力」为主题，用高饱和的青蓝与黑色建立强烈的潮流识别，把得物的闪电符号、棋盘、卡牌与月饼盒组合成一个完整的开箱体验。',
          '礼盒的内外结构被设计成可展开的棋盘，用户打开之后得到的不只是产品，而是一段可以参与的互动。',
        ],
      },
      { type: 'image', src: img('dewu-1'), caption: '中秋礼盒 / 无限冲击力' },
      { type: 'image', src: img('dewu-2'), caption: '外盒展开 / 棋盘结构' },
      { type: 'image', src: img('dewu-3'), caption: '包装细节 / 组合玩法' },
    ],
    results: [
      { value: '节庆资产', label: '中秋主题可年度复用，换肤不换系统' },
      { value: '结构复用', label: '棋盘结构可二次利用，延长包装生命周期' },
      { value: '可量产', label: '从概念到工艺形成可复用模板' },
    ],
  },
  {
    slug: 'xiaomi-gift',
    category: 'packaging',
    index: '02',
    title: '小米 · 新春礼盒',
    cn: '龙纹金线 / 新春卷轴与红包系统',
    en: 'XIAOMI / NEW YEAR GIFT SET',
    client: '小米',
    year: '2025',
    role: '包装设计 / 视觉执行',
    cover: img('cover-xiaomi-16'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-xiaomi'),
    summary:
      '以中国红与金色线描龙纹为底，围绕「福」与「热爱生活」构建春联、卷轴、红包与礼盒统一的新春视觉系统；在传统年味中保留小米的现代科技气质。',
    intro:
      '春节礼赠不只是红与金，更是品牌如何在新年里说一句恰到好处的祝福。',
    challenge:
      '传统年味与科技品牌的现代感如何共存？大量新春符号容易落入同质化，如何在红与金之间保持清晰的小米识别，并让卷轴、红包、春联与礼盒形成统一而不堆砌的视觉语言？',
    approach:
      '从金色线描龙纹与书法「福」字出发，以大面积中国红建立节庆情绪，用留白、细金线与现代网格控制信息节奏；把春联、红包、卷轴与礼盒做成可组合的模块系统，既保留手写年味，也延续小米克制、精准的科技气质。',
    scope: ['新春主视觉', '春联 / 卷轴', '红包系统', '礼盒包装', '烫金工艺'],
    facts: [
      { label: 'CLIENT', value: '小米' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '包装设计 / 视觉执行' },
      { label: 'SCOPE', value: '新春礼盒 / 卷轴红包 / 烫金' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '把年味，写进一张新的红',
        body: [
          '以大面积中国红铺底，金色龙纹以细线贯穿卷轴、红包与礼盒。',
          '龙戏珠的曲线从传统纹样中抽离，用更轻、更精确的线条重绘；龙首、鳞片与祥云在红底上形成连续暗纹，既保留新春的仪式感，也让画面具有可近看、可细读的层次。',
          '「福」「热爱生活」等书法字样保留手写温度，与烫金、留白、细字排版形成对比；红色负责情绪，金线负责秩序。',
          '成长、澎湃、真诚、热爱的品牌语汇，也被拆进红包与祝福文字里，让传统年味与小米的现代科技感在同一张红上相遇。',
        ],
      },
      { type: 'image', src: img('xiaomi-7'), caption: '设计理念 / 龙纹底纹与烫金细节' },
      {
        type: 'text',
        index: '02',
        title: '从卷轴到红包，一套可延展的新春系统',
        body: [
          '红包、春联、卷轴与菱形福字共享同一套龙纹与书法骨架，祝福语按不同礼赠场景延展；外包装以极简红面承载大面积留白，让「甲辰龙年」与「HYPER」成为视觉记忆点。',
          '金色线描在红色上形成轻盈的浮雕感，既保留传统年味的层次，也避免符号堆砌；从单件物料到整套组合，视觉始终统一而不过度喧闹，把科技品牌的克制带进春节的喧闹场。',
        ],
      },
      { type: 'image', src: img('xiaomi-8'), caption: '红包与礼盒 / 甲辰龙年视觉' },
      { type: 'image', src: img('xiaomi-9'), caption: '卷轴与贴纸 / 新春物料组合' },
    ],
    results: [
      { value: '跨年可用', label: '新春龙纹与礼赠结构可沉淀为年度资产' },
      { value: '多 SKU', label: '礼盒 / 红包 / 卷轴共用一套图形系统' },
      { value: '品牌一致', label: '礼赠场景延续小米的品牌识别' },
    ],
  },
  {
    slug: 'hema-newyear',
    category: 'packaging',
    index: '03',
    title: '盒马 · 上海限定麻将',
    cn: '上海城市限定 / 品牌创意周边',
    en: 'FRESHIPPO / SHANGHAI LIMITED MAHJONG',
    client: '盒马鲜生',
    year: '2025',
    role: '品牌周边 / 包装设计',
    cover: img('cover-hema-10'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-hema'),
    summary:
      '以盒马鲜生上海城市限定麻将为核心，将品牌 LOGO 的无限符号拆解进麻将牌面，并结合应季果蔬花牌与海派城市气质，打造兼具收藏与送礼属性的品牌创意周边。',
    intro:
      '当品牌符号进入麻将方寸之间，它不再只是一个标记，而成为一种可玩、可收藏的城市文化。',
    challenge:
      '如何让品牌 LOGO 自然融入传统麻将结构，而不破坏麻将本身的规则与审美？同时避免把城市限定做成简单的图案贴皮，让海派文化与盒马生鲜属性同时成立。',
    approach:
      '以盒马 LOGO 的「无限」符号为设计内核，从筒子、汉字牌与花牌三套牌面分别建立一套可阅读的图形语法；花牌以应季时令果蔬为题材，把生鲜零售的品牌属性转译成可感知的日常。',
    scope: ['上海城市限定', '麻将礼盒', '牌面系统', 'IP 应用', '包装设计'],
    facts: [
      { label: 'CLIENT', value: '盒马鲜生' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '品牌周边 / 包装设计' },
      { label: 'SCOPE', value: '城市限定 / 麻将礼盒' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '把品牌符号藏进牌面',
        body: [
          '以盒马 LOGO 的无限符号为设计内核，把这一源自品牌嘴巴造型的符号拆解进麻将牌面：筒子的鸟身纹样、筒子牌的相连图形、汉字牌的「口」部细节，处处呼应同一条品牌语言。',
          '这既保留了麻将本身的牌面结构，也让盒马的品牌识别不再停留在盒盖或一张贴纸上，而是成为每一次摸牌、出牌时的细节。',
        ],
      },
      { type: 'image', src: img('hema-11'), caption: '麻将礼盒 / 牌面与收纳' },
      {
        type: 'text',
        index: '02',
        title: '从生鲜到海派，一套会讲故事的牌',
        body: [
          '花牌图案选用应季时令果蔬生鲜，紧扣盒马生鲜零售的品牌属性；红盒、无限符号与潮玩化的盒马 IP 一起，把上海城市限定、品牌基因与传统麻将文化放进同一套收藏级周边。',
          '红盒质感兼顾收藏与送礼，牌面细节让品牌可以被反复使用、分享与记住，也让一套麻将同时承担娱乐、礼赠与城市记忆的多重角色。',
        ],
      },
      { type: 'image', src: img('hema-12'), caption: '字体与图形 / 品牌符号延展' },
      { type: 'image', src: img('hema-13'), caption: '牌面系统 / 麻将全系列' },
      { type: 'image', src: img('hema-14'), caption: '花牌与细节 / 应季果蔬主题' },
      { type: 'image', src: img('hema-15'), caption: '红盒与盒马 IP / 城市限定' },
    ],
    results: [
      { value: '城市 IP', label: '上海限定模式可复制到更多城市场景' },
      { value: '跨界', label: '麻将符号把零售商品变成可分享周边' },
      { value: '符号复用', label: '盒马形象与红盒可跨节点持续使用' },
    ],
  },
  {
    slug: 'newbike',
    category: 'branding',
    index: '01',
    title: 'NEWBIKE',
    cn: '澳洲城市电助力单车品牌设计',
    en: 'NEWBIKE / AUSTRALIA BRAND IDENTITY',
    client: 'NEWBIKE · Australia',
    year: '2025',
    role: '品牌设计 / 视觉系统',
    cover: img('cover-newbike'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 10',
    cardCover: img('card-newbike'),
    summary:
      '为澳洲城市电助力单车品牌 NEWBIKE 建立从标志、色彩、字体到门店空间与数字触点的视觉系统，让绿色科技与轻松骑行成为一致的品牌感受。',
    intro:
      '一个面向澳洲市场的城市电助力单车品牌，需要同时表达科技感、环保与轻松的骑行体验。',
    challenge:
      '电助力单车品类视觉普遍偏运动或偏工业，NEWBIKE 希望在专业感之外，建立更城市、更友好的品牌气质。',
    approach:
      '以蓝色为主色，结合流线型标志与简洁的无衬线字体，建立清晰、可信、年轻的品牌识别；从门店、包装到 App 与社交媒体，保持统一的蓝色体验。',
    scope: ['品牌定位', '标志系统', '色彩系统', '门店空间', '数字触点'],
    facts: [
      { label: 'CLIENT', value: 'NEWBIKE · Australia' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '品牌设计 / 视觉系统' },
      { label: 'SCOPE', value: '品牌 / 空间 / 数字' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: 'New Bike, Green Tech, Easy Ride',
        body: [
          '品牌以「New Bike, Green Tech, Easy Ride」为核心主张，标志将车轮与骑行动势抽象成一条连续的曲线，蓝色传递科技与信任，留白保留城市的轻盈感。',
          '视觉系统从标志、字体、色彩延伸到门店招牌、车身、包装与 App 界面，让品牌在每一个触点都保持同一种节奏。',
        ],
      },
      { type: 'image', src: img('newbike-3'), caption: '品牌应用 / 车身与标志' },
      {
        type: 'duo',
        images: [
          { src: img('newbike-1'), caption: '门店空间 / 品牌体验' },
          { src: img('newbike-2'), caption: '数字触点 / App 界面' },
        ],
      },
      { type: 'image', src: img('newbike-4'), caption: 'NEWBIKE / 澳洲门店' },
    ],
    results: [
      { value: '海外市场', label: '澳洲本地化表达，适配品牌落地' },
      { value: '全渠道', label: '线上 / 门店 / 空间共用一套视觉资产' },
      { value: '长期', label: '骑行场景与蓝绿识别不依赖短期风格' },
    ],
  },
  {
    slug: 'guangzhou-bus',
    category: 'vis',
    index: '01',
    title: '广州公交',
    cn: '公交集团 VIS 视觉识别系统',
    en: 'GUANGZHOU PUBLIC TRANSPORT / VIS',
    client: '广州公交集团',
    year: '2018',
    role: 'VIS 设计执行',
    cover: img('cover-bus'),
    coverPosition: 'center 45%',
    coverAspect: '16 / 10',
    cardCover: img('card-guangzhou-bus'),
    summary:
      '参与广州公交集团视觉识别系统搭建，从标志、标准色、辅助图形到应用系统，建立覆盖全场景的统一规范。',
    intro:
      '一个每天服务数百万人的公共交通品牌，需要一套足够稳定、足够清晰的视觉系统。',
    challenge:
      '广州公交集团覆盖车辆、站点、票务、办公与导视等多个场景，参与方众多，视觉执行容易碎片化。',
    approach:
      '以「珠江水韵」为辅助图形，结合蓝、橙、灰的标准色系统，建立从基础系统到应用系统的完整规范；用可复制的模板保证不同场景下的一致落地。',
    scope: ['VIS 手册', '标志规范', '色彩系统', '应用系统', '环境导视'],
    facts: [
      { label: 'CLIENT', value: '广州公交集团' },
      { label: 'YEAR', value: '2018' },
      { label: 'ROLE', value: 'VIS 设计执行' },
      { label: 'SCOPE', value: '基础系统 / 应用系统 / 导视' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '一套系统，覆盖一座城市',
        body: [
          'VIS 以广州地域文化为根基，以公共交通的行业属性为骨架：标志取珠江水韵与车流的意象，辅助图形则把水的曲线延伸到站台、票务、办公与导视。',
          '规范手册将标志、字体、色彩、辅助图形与应用场景逐一拆解，让不同供应商、不同场景都能按照同一套语言执行。',
        ],
      },
      { type: 'image', src: img('bus-1'), caption: 'VIS 视觉识别系统 / 手册' },
      {
        type: 'duo',
        images: [
          { src: img('bus-2'), caption: '企业标志 / A-01' },
          { src: img('bus-3'), caption: '标准色 / 辅助图形' },
        ],
      },
      { type: 'image', src: img('bus-4'), caption: '环境导视 / 站点应用' },
      { type: 'image', src: img('bus-5'), caption: 'A 基础系统 / B 应用系统' },
    ],
    results: [
      { value: '三级系统', label: 'A / B / C 覆盖基础、应用与导视' },
      { value: '多载体', label: '公交 / 站台 / 办公 / 数字触点统一' },
      { value: '可运维', label: '规范与模板支持长期更新与供应商落地' },
    ],
  },
  ...extraProjects,
]

export const featuredProjects = projects.filter((project) => project.featured !== false)

export const getCategory = (slug) => categories.find((category) => category.slug === slug)

export const getProject = (slug) => projects.find((project) => project.slug === slug)

export const getProjectByCategory = (categorySlug, { featuredOnly = false } = {}) =>
  (featuredOnly ? featuredProjects : projects).filter((project) => project.category === categorySlug)

export const getNextProject = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug)
  return projects[(index + 1) % projects.length]
}

export const getCategoryProjectCount = (categorySlug) =>
  projects.filter((project) => project.category === categorySlug).length

export const getCategoryYearRange = (categorySlug) => {
  const years = projects
    .filter((project) => project.category === categorySlug)
    .flatMap((project) => project.year?.match(/\d{4}/g) || [])
    .map(Number)
  if (!years.length) return ''
  const first = Math.min(...years)
  const last = Math.max(...years)
  return first === last ? `${first}` : `${first}—${last}`
}
