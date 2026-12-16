import { asset } from '../lib/asset'

const img = (name) => asset(`assets/img/${name}.webp`)

export const extraProjects = [
  {
    slug: 'home-lighting',
    category: 'ecommerce',
    index: '04',
    featured: false,
    title: 'SUNPIE LIGHTING',
    cn: '居家照明系列视觉全案',
    en: 'SUNPIE / HOME LIGHTING VISUAL SYSTEM',
    client: 'SUNPIE',
    year: '2025',
    role: '视觉设计主管 / 全案设计',
    cover: img('cover-lighting'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-lighting'),
    summary:
      '面向日本市场的居家照明视觉系统：覆盖 33 款产品，把风扇灯、落地灯、吊灯与货架灯放回真实居住场景，以光、材质与留白建立统一识别。',
    intro:
      '照明不只是亮度，而是空间的情绪。系列需要同时呈现产品功能、使用方式与生活感，让日本消费者在浏览详情页时，先感受到家的温度。',
    challenge:
      '两款产品功能差异很大：风扇灯强调送风、导光、调光与遥控，竹编落地灯强调材质、光线和氛围。如何在同一个视觉体系里，既讲清结构，又保留安静克制的日式生活感？',
    approach:
      '以「光与空间的留白」为主线，统一暖木、米白与柔和金光。详情页先建立场景情绪，再逐层展开结构、操作方式与参数，让理性信息被生活画面自然带出。',
    scope: ['视觉定位', '产品矩阵', '详情页', 'A+ 页面', '广告素材'],
    facts: [
      { label: 'CLIENT', value: 'SUNPIE' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '视觉设计主管 / 全案设计' },
      { label: 'PLATFORM', value: 'Amazon JP / 楽天' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '把参数，放回生活里',
        body: [
          '一款是带导光板的 360° 摇头室内风扇灯，一款是竹编灯罩直杆落地台灯。它们分别解决空气循环与局部氛围照明，但共同指向同一种居住体验：光线柔和、操作简单、空间保持安静。',
          '视觉先从真实生活场景开始，再进入产品结构。暖木、米白与低饱和绿构成统一的色彩环境，让产品像家具一样自然地待在房间里。',
        ],
      },
      {
        type: 'gallery',
        images: [
          { src: img('lighting-37'), caption: '产品详情页 / 风扇灯结构、模式与参数' },
          { src: img('lighting-38'), caption: '系列场景 / 氛围灯与家居搭配' },
        ],
      },
      {
        type: 'mosaic',
        layout: 'column',
        images: [
          { src: img('lighting-fan-03'), caption: '风扇灯 / 双灯模式' },
          { src: img('lighting-fan-04'), caption: '风扇灯 / 记忆功能' },
          { src: img('lighting-bamboo-10'), caption: '竹编落地灯 / 结构细节' },
          { src: img('lighting-bamboo-13'), caption: '竹编落地灯 / 尺寸' },
          { src: img('lighting-fan-00'), caption: '风扇灯 / 主视觉与遥控交互' },
          { src: img('lighting-fan-05'), caption: '风扇灯 / 室内场景' },
          { src: img('lighting-bamboo-01'), caption: '竹编落地灯 / 客厅场景' },
          { src: img('lighting-bamboo-11'), caption: '竹编落地灯 / 夜间氛围' },
        ],
      },
      {
        type: 'mosaic',
        layout: 'grid',
        images: [
          { src: img('lighting-extra-01'), caption: '货架台灯 / 系列补充' },
          { src: img('lighting-extra-02'), caption: '摇头风扇灯 / 空间场景' },
          { src: img('lighting-extra-03'), caption: '四头吊灯 / 客厅照明' },
          { src: img('lighting-extra-04'), caption: '落地灯 / 夜间氛围' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '从详情页到品牌记忆',
        body: [
          '日本平台重视信息透明与使用安全感。详情页用统一的模块顺序组织内容：场景、产品、结构、操作、参数与套装内容，让第一次接触产品的用户也能快速理解。',
          '同一套摄影、色彩与版式语言继续延展到 A+ 页面与广告素材，构成可持续复用的照明视觉组件库。',
          '这套体系不是只为两款主推产品而做。它已经覆盖照明目录中的 33 款产品，从风扇灯、落地灯到吊灯与货架灯，保持同一套光影与版式逻辑。',
        ],
      },
    ],
    results: [
      { value: '33 款', label: '同一套照明视觉模块覆盖 33 款产品' },
      { value: '双平台', label: 'Amazon JP / 楽天内容结构可复用' },
      { value: '长周期', label: '以光、材质与留白为核心，不追逐短期风格' },
    ],
  },
  {
    slug: 'furniture',
    category: 'ecommerce',
    index: '05',
    featured: false,
    title: 'SUNPIE FURNITURE',
    cn: '家具桌椅系列视觉全案',
    en: 'SUNPIE / FURNITURE VISUAL SYSTEM',
    client: 'SUNPIE',
    year: '2025',
    role: '视觉设计主管 / 全案设计',
    cover: img('cover-furniture'),
    coverPosition: 'center 50%',
    coverAspect: '908 / 566',
    cardCover: img('card-furniture'),
    summary:
      '从一张猫抓面软包椅到可伸缩茶几、升降桌与郁金香椅，覆盖 50+ 款桌椅产品；用材质、尺度与日常场景建立可复用的家具视觉系统。',
    intro:
      '家具的视觉不应该只是产品白底图。用户购买的是一段生活：一把能安心窝着的椅子，一张能在待客与独处之间切换的茶几。',
    challenge:
      'A09 猫抓面软包椅有四种颜色、圆脚与方脚两种配置；拉伸茶几需要在 80cm 与 143cm 之间讲清伸缩机制。信息多、结构复杂，如何让详情页保持轻盈？',
    approach:
      '用「自然、时间感与不完美」的材质语气建立主调，把椅子放回阅读、用餐、桌面办公与客厅场景；茶几则用 Before / After 的使用对比与尺寸图，把功能讲得直观。',
    scope: ['视觉定位', '产品矩阵', '详情页', 'A+ 页面', '场景摄影'],
    facts: [
      { label: 'CLIENT', value: 'SUNPIE' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '视觉设计主管 / 全案设计' },
      { label: 'PLATFORM', value: 'Amazon JP / 楽天' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '家具，是生活尺度的容器',
        body: [
          '软包椅以猫抓面料、包裹式靠背和轻巧椅脚为核心卖点，四种颜色对应不同空间气质；拉伸茶几用超薄的桌面和金属框架，照顾小户型从日常到待客的切换。',
          '视觉上尽量降低背景的干扰，让木纹、织物与身体的关系成为主角。场景图保留真实的生活痕迹，而不是过度布景。',
        ],
      },
      {
        type: 'full',
        src: img('furniture-board'),
      },
      {
        type: 'mosaic',
        layout: 'feature',
        images: [
          { src: img('furniture-table-01'), caption: '拉伸茶几 / 客厅使用场景' },
          { src: img('furniture-chair-01'), caption: 'A09 猫抓面软包椅 / 产品视图' },
          { src: img('furniture-chair-02'), caption: 'A09 软包椅 / 细节与比例' },
          { src: img('furniture-chair-06'), caption: 'A09 软包椅 / 多场景与配色' },
          { src: img('furniture-table-05'), caption: '拉伸茶几 / 伸缩结构与日常' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '让细节自己说话',
        body: [
          '详情页不急着把所有卖点堆在第一屏。先用完整场景建立「我想把它放进家里」的感觉，再用材质细节、尺寸图和真实使用状态回答「它是否适合我」。',
          '统一的摄影色温、版式网格与信息字号，让不同品类的家具产品在同一个店铺里保持家族感，也为后续扩展桌椅、灯具与储物产品留出空间。',
          '目前 50+ 款桌椅产品沿用同一套材质、场景与信息模板，新增款式只需要替换产品图与尺寸信息。',
        ],
      },
      {
        type: 'mosaic',
        layout: 'grid',
        images: [
          { src: img('furniture-extra-01'), caption: '郁金香椅 / 轻量单椅系列' },
          { src: img('furniture-extra-02'), caption: '升降桌 / 小户型工作场景' },
          { src: img('furniture-extra-03'), caption: '沙发茶几 / 客厅收纳' },
          { src: img('furniture-extra-04'), caption: 'PU 软包单椅 / 材质延展' },
        ],
      },
    ],
    results: [
      { value: '50+', label: '50+ 款桌椅共用材质、版式与场景模板' },
      { value: '跨场景', label: '椅子 / 茶几 / 新桌面可延展同一视觉骨架' },
      { value: '长周期', label: '自然材质与生活场景不过时' },
    ],
  },
  {
    slug: 'kids-growth',
    category: 'ecommerce',
    index: '06',
    featured: false,
    title: 'SUNPIE KIDS',
    cn: '儿童成长产品视觉全案',
    en: 'SUNPIE / KIDS GROWTH VISUAL SYSTEM',
    client: 'SUNPIE',
    year: '2025',
    role: '视觉设计主管 / 全案设计',
    cover: img('cover-toys'),
    coverPosition: 'center 50%',
    coverAspect: '996 / 706',
    cardCover: img('card-toys'),
    summary:
      '面向日本家庭的儿童成长产品视觉：从增高梯、攀爬架到滑梯、平衡石、平衡板与篮球架，为儿童成长品类定调视觉体系，把安全性、成长尺度与玩耍状态转化为可信的日文详情页。',
    intro:
      '儿童产品首先解决的是家长的担心，其次才是孩子的喜欢。视觉需要让安全、承重、尺寸与安装方式被看见，同时保留孩子玩耍时的自然状态。',
    challenge:
      '增高梯和攀爬架都属于低关注度、强决策型产品。家长会反复确认承重、防滑、折叠、适用年龄和收纳；如何在可爱的同时，把理性信息讲清楚？',
    approach:
      '以奶油黄、浅灰与低饱和绿构成温和的儿童空间，用孩子真实使用时的动作说明功能；每个卖点都对应一个具体场景，避免空泛的形容词。',
    scope: ['视觉定位', '产品矩阵', '详情页', 'A+ 页面', '使用场景'],
    facts: [
      { label: 'CLIENT', value: 'SUNPIE' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '视觉设计主管 / 全案设计' },
      { label: 'PLATFORM', value: 'Amazon JP / 楽天' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '让孩子的高度，刚刚好',
        body: [
          '儿童增高梯有 2 段 / 3 段两种使用高度，可折叠收纳，承重与防滑结构是家长最关心的部分。视觉用孩子洗手、如厕、拿取物品的实际动作，建立「它每天都会被用到」的感知。',
          '室内攀爬架则把运动、平衡与想象力放在同一个产品里。三色框架、圆角连接件和室内外场景，让家长看到它既有运动量，也能安全地待在家里。',
        ],
      },
      {
        type: 'mosaic',
        layout: 'feature',
        images: [
          { src: img('toys-climb-02'), caption: '攀爬架 / 多童使用' },
          { src: img('toys-step-03'), caption: '儿童增高梯 / 产品视图' },
          { src: img('toys-step-04'), caption: '儿童增高梯 / 使用场景' },
          { src: img('toys-climb-01'), caption: '攀爬架 / 室内玩耍场景' },
          { src: img('toys-climb-03'), caption: '攀爬架 / 运动能力与结构' },
        ],
      },
      {
        type: 'mosaic',
        layout: 'feature',
        images: [
          { src: img('kids-scene-05'), caption: '折叠滑梯 / 亲子互动场景' },
          { src: img('kids-scene-02'), caption: '平衡板 / 平衡练习' },
          { src: img('kids-scene-04'), caption: '儿童篮球架 / 投篮场景' },
          { src: img('kids-scene-01'), caption: '平衡石 / 宅家踏步' },
          { src: img('kids-scene-03'), caption: '折叠滑梯 / 客厅使用场景' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '把安心感做进画面',
        body: [
          '从圆角加工、落地稳定性到承重结构，详情页把每一个安全细节都配上一张大图；日文版式则以短句、图标和分栏信息降低阅读负担。',
          '同一套柔和的配色与摄影光线延续到滑梯、平衡板与篮球架等不同品类，形成一个关于「儿童成长空间」的系列，而不是一组互不相关的产品页。',
          '从增高梯、滑梯、平衡石、平衡板到篮球架，安全、承重与使用阶段被整理成可重复套用的信息模块，让新品上架不必从零开始。',
        ],
      },
    ],
    results: [
      { value: '可复用', label: '定调视觉体系，覆盖多款儿童成长产品' },
      { value: '成长', label: '从学步到运动，覆盖不同年龄与空间' },
      { value: '安全可视', label: '安全信息模板化，降低家长决策成本' },
    ],
  },
  {
    slug: 'bloomix',
    category: 'packaging',
    index: '04',
    featured: false,
    title: 'BLOOMIX',
    cn: '美妆蛋包装提案',
    en: 'BLOOMIX / BEAUTY BLENDER PACKAGING',
    client: 'BLOOMIX',
    year: '2025',
    role: '包装设计 / 提案设计',
    cover: img('cover-bloomix'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-bloomix'),
    summary:
      '围绕美妆蛋的柔软触感，提出「云朵 / 水滴」两种包装结构方向，用奶油黄、豆沙粉与开窗展示，把产品形态变成包装的第一识别。',
    intro:
      '美妆蛋本身是柔软、圆润、需要被看见的产品。包装既要在货架上快速表达品类，也要让消费者在打开之前就感受到轻盈、亲肤的触感。',
    challenge:
      '提案需要同时解决「展示产品」与「保护产品」：开窗太大容易失去结构感，太封闭又看不到产品。品牌还需要在 Plan 01 与 Plan 02 两个方向里保持一致的可延展性。',
    approach:
      '以云朵和水滴为基本符号，用奶油黄底纹、豆沙粉标签与圆角开窗建立柔软触感；提供两种开合结构，分别面向单只与多只装，并通过单盒、礼盒与系列陈列把包装逻辑讲清楚。',
    scope: ['包装概念', '结构与开窗', '色彩系统', '陈列效果', '系列延展'],
    facts: [
      { label: 'CLIENT', value: 'BLOOMIX' },
      { label: 'YEAR', value: '2025' },
      { label: 'ROLE', value: '包装设计 / 提案设计' },
      { label: 'CATEGORY', value: '美妆工具包装' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '从产品形状长出的包装',
        body: [
          'Plan 01 以云朵为主，用一个不规则的圆角开窗把美妆蛋的柔软轮廓露出来；Plan 02 将结构做得更规整，适合系列化与多只装陈列。',
          '奶油黄作为大面积的底色，豆沙粉承担品牌与香型信息。整体尽量少用硬朗的边角，让包装的触感与产品本身保持一致。',
        ],
      },
      {
        type: 'gallery',
        images: [
          { src: img('bloomix-03'), caption: '方案 A / 单盒展示' },
          { src: img('bloomix-04'), caption: '方案 A / 系列陈列' },
          { src: img('bloomix-09'), caption: '品牌纹理 / 菱格与云朵' },
          { src: img('bloomix-11'), caption: '方案 B / 多盒陈列' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '两套方案，为下一次上架留出空间',
        body: [
          '提案没有把包装做成一个孤立的外观，而是同时给出盒型比例、开窗位置、品牌信息与系列色块，方便后续从提案进入打样与量产。',
          '统一的圆点底纹和标签系统可以继续延展到不同规格，让品牌在增加 SKU 时仍保持清楚的产品梯队。',
        ],
      },
    ],
    results: [
      { value: '双结构', label: '两套盒型可复用到不同规格与系列' },
      { value: '货架识别', label: '云朵 / 水滴与豆沙粉形成品类记忆' },
      { value: '可生产', label: '结构、开窗与信息模块可直接进入生产' },
    ],
  },
  {
    slug: 'tianrun-milk',
    category: 'packaging',
    index: '05',
    featured: false,
    title: 'TIANRUN MILK',
    cn: '天润牛奶包装系统',
    en: 'TIANRUN / MILK PACKAGING',
    client: '天润',
    year: '2022',
    role: '包装设计',
    cover: img('cover-tianrun'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-tianrun'),
    summary:
      '以蓝白为主色，围绕「纯牛奶」建立理性、干净的包装语言；通过屋顶线、奶滴与清晰的信息层级，兼容单盒、多盒与礼盒场景。',
    intro:
      '乳制品包装首先需要建立信任：干净、纯粹、容易辨认。品牌同时需要一套能在货架、礼赠和家庭分享场景中灵活组合的视觉系统。',
    challenge:
      '牛奶包装的版式空间有限，却要同时容纳品牌、产品名、规格、卖点与说明。如何让「PURE MILK」成为第一眼记忆，而不是被信息淹没？',
    approach:
      '用大面积蓝色建立品类领地，白色屋顶线与奶滴图形提供识别；核心信息集中在上半部，底部保留规格与说明，礼盒与多连包沿用同一套蓝白关系。',
    scope: ['包装概念', '包装系统', '系列陈列', '信息层级', '礼盒场景'],
    facts: [
      { label: 'CLIENT', value: '天润' },
      { label: 'YEAR', value: '2022' },
      { label: 'ROLE', value: '包装设计' },
      { label: 'CATEGORY', value: '乳制品包装' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '干净，是乳制品的第一种信任',
        body: [
          '蓝白配色让产品在货架上拥有清晰的品类感，屋顶线与奶滴图形负责把「牛奶」从一个抽象词变成可识别的视觉资产。',
          '单盒、四连包与礼盒共享同一套比例与信息位置，用户在换规格时不需要重新理解品牌。',
        ],
      },
      {
        type: 'gallery',
        images: [
          { src: img('tianrun-02'), caption: 'PURE MILK / 单盒视觉' },
          { src: img('tianrun-03'), caption: 'PURE MILK / 箱体与提手结构' },
          { src: img('tianrun-04'), caption: 'PURE MILK / 礼盒与组合' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '从一盒奶，到一套系列',
        body: [
          '包装把品牌名与「PURE MILK / 纯牛奶」放在同一视觉重心，规格与卖点作为第二层级；礼盒则通过组合与大面积留白强化礼赠属性。',
          '整体避免过度的插画与装饰，把「纯」留给色彩和比例去表达，也为后续风味奶与不同容量留出扩展空间。',
        ],
      },
    ],
    results: [
      { value: '蓝白系统', label: '单盒 / 多连 / 礼盒共用识别，降低换 SKU 成本' },
      { value: '双场景', label: '家庭与礼赠共享视觉，延长货架生命周期' },
      { value: '长期', label: '不追逐流行，保持乳品基础信任感' },
    ],
  },
  {
    slug: 'uruee',
    category: 'packaging',
    index: '06',
    featured: false,
    title: 'URUEE',
    cn: '美妆工具系列包装',
    en: 'URUEE / BEAUTY TOOL PACKAGING',
    client: 'URUEE',
    year: '2024',
    role: '包装设计 / 系列包装',
    cover: img('uruee/cover'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('uruee/rizz-03'),
    summary:
      '为 URUEE 的四款美妆工具建立一套有温度、可延展的包装语言：保留品牌明亮的暖色与圆润符号，同时让每一款单品在电商缩略图与开盒体验里都能被一眼认出。',
    intro:
      '四件日常小工具，四种触感。\n包装不替产品说话，而是把柔软、轻便与快乐，转译成可以被看见、被拿在手里的形状。',
    challenge:
      '同一品牌下的四款单品，形态、材质与使用方式各不相同。包装要在统一的品牌温度里保留各自的主角，同时适应东南亚电商的运输、陈列与上架节奏。',
    approach:
      '从品牌既有的暖橙色、圆润比例与微笑符号出发，以「软、光、圆」为共同语法。用圆窗、透明袋、提手与唱片图形为每一款单品建立一个清晰的动作；每一款只保留一个明确方向，让系列与个性同时成立。',
    scope: ['包装视觉', '盒型与结构', '开窗与封套', '材质呈现', '东南亚电商上线'],
    story: [
      {
        type: 'text',
        index: '01',
        title: '美妆蛋 / RIZZ',
        body: [
          '奶油黄从产品延伸到盒身，让包装与海绵共享同一份柔软的色温。提手与撕口将开盒变成轻巧的揭幕动作；正面只用细线描出蛋形轮廓，把注意力留给产品本身。四种切面适配底妆、遮瑕、腮红与修容。',
        ],
      },
      {
        type: 'gallery',
        layout: 'lead',
        images: [
          { src: img('uruee/rizz-01'), alt: '美妆蛋 / 四切面海绵' },
          { src: img('uruee/rizz-02'), alt: '美妆蛋 / 包装与产品' },
          { src: img('uruee/rizz-03'), alt: '美妆蛋 / 系列陈列' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '棉花糖厚粉扑 / CHEZ MOI',
        body: [
          '暖橙底色上，酒红色粉扑被放大成一枚圆窗；星芒、爱心与圆点像糖纸上的印花。双片装以天地盖结构叠放，外放的颜色与内敛的酒红形成对比，让开盒的瞬间像揭开一颗甜点。',
        ],
      },
      {
        type: 'gallery',
        layout: 'lead',
        images: [
          { src: img('uruee/chezmoi-01'), alt: '棉花糖厚粉扑 / 场景与开盒' },
          { src: img('uruee/chezmoi-02'), alt: '棉花糖厚粉扑 / 系列陈列' },
          { src: img('uruee/chezmoi-03'), alt: '棉花糖厚粉扑 / 开窗结构' },
        ],
      },
      {
        type: 'text',
        index: '03',
        title: '音乐飞碟 / OUT TO GO',
        body: [
          '唱片纹路、同心圆与「NEW」标记，让超薄粉扑在平面上先有节奏。橙色双插盒像一张待拆的专辑；圆润的粉扑被轻轻收进方形盒中，轻薄与随身感在盒盖上就被提前听见。',
        ],
      },
      {
        type: 'gallery',
        layout: 'lead',
        images: [
          { src: img('uruee/outtogo-01'), alt: '音乐飞碟 / 圆形盒盖' },
          { src: img('uruee/outtogo-02'), alt: '音乐飞碟 / 结构分解' },
          { src: img('uruee/outtogo-03'), alt: '音乐飞碟 / 系列延展' },
        ],
      },
      {
        type: 'text',
        index: '04',
        title: '植绒面粉扑 / CHIVES',
        body: [
          '透明三边封袋保留长绒粉扑的白色绒感，暖橙印花只轻轻一裹。顶部挂孔让它在电商货架上更轻盈、更自由；正面的微笑符号环绕重复，背面的信息层级克制而清楚，干用抓粉的产品特性一眼可读。',
        ],
      },
      {
        type: 'gallery',
        layout: 'lead',
        images: [
          { src: img('uruee/chives-01'), alt: '植绒面粉扑 / 粉扑与包装' },
          { src: img('uruee/chives-02'), alt: '植绒面粉扑 / 袋型与正反面' },
          { src: img('uruee/chives-03'), alt: '植绒面粉扑 / 透明三边封袋' },
        ],
      },
      {
        type: 'text',
        index: '05',
        title: '四种表情，一种签名',
        body: [
          '四款包装共享同一个暖橙色家族、圆润比例与微笑符号，却在盒型、材质与开盒方式上各自展开。系列已面向东南亚电商渠道上线，并为主图、详情页与开箱体验提供同一套视觉语言。',
        ],
      },
    ],
    facts: [
      { label: 'CLIENT', value: 'URUEE' },
      { label: 'YEAR', value: '2024' },
      { label: 'ROLE', value: '包装设计 / 系列包装' },
      { label: 'CATEGORY', value: '美妆工具包装' },
    ],
    results: [
      { value: '市场验证', label: '系列包装面向东南亚电商渠道上线' },
      { value: '已上线', label: '主图 / 详情页 / 开箱体验' },
      { value: '有个性', label: '四种触感与盒型各自成立' },
    ],
  },
  {
    slug: 'funny-art',
    category: 'branding',
    index: '02',
    featured: false,
    title: 'FUNNY ART',
    cn: '绘有趣美术品牌视觉系统',
    en: 'FUNNY ART / BRAND IDENTITY SYSTEM',
    client: '绘有趣美术',
    year: '2021',
    role: '品牌视觉 / 全案设计',
    cover: img('cover-huiyouqu'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-huiyouqu'),
    summary:
      '为儿童美术教育品牌绘有趣建立「Funny Art」视觉系统：以蓝、黄、粉、绿的高饱和色与自由手绘字体，传递「超有趣绘画 × 就在绘有趣」。',
    intro:
      '儿童美术教育不是把孩子训练成小画家，而是保护他们自由表达的能力。品牌需要让家长信任、让孩子一眼喜欢，并且在门店、校园与线上都能成立。',
    challenge:
      '客户希望品牌既专业又不失童趣。过于幼稚会降低家长信任，过于理性又会丢失儿童美术的想象力；品牌还需要一套足够灵活的标志系统，覆盖不同教学场景与物料。',
    approach:
      '把「艺术是一颗发光的星子」作为品牌内核，设计带有画笔轨迹感的「Funny Art」手写标志，配合可延展的彩色圆点与不规则色块；蓝色作为主色，黄色、粉色和绿色作为活动与课程的识别色。',
    scope: ['品牌策略', '标志设计', '色彩系统', '视觉规范', '空间与物料'],
    facts: [
      { label: 'CLIENT', value: '绘有趣美术' },
      { label: 'YEAR', value: '2021' },
      { label: 'ROLE', value: '品牌视觉 / 全案设计' },
      { label: 'INDUSTRY', value: '儿童美术教育' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '把艺术课，变成一场游戏',
        body: [
          '「Funny Art」不是一句口号，而是品牌对绘画的态度：每个孩子都可以用自己的方式留下痕迹。标志保留了手写的抖动感，像是刚从画笔下长出来。',
          '彩色圆点从标志中分离出来，成为可无限组合的图形资产。它们可以出现在墙面、围裙、包装与海报上，让品牌在不同尺度都保持活泼。',
        ],
      },
      {
        type: 'gallery',
        images: [
          { src: img('huiyouqu-60'), caption: '品牌释义 / 让艺术成为发光的星子' },
          { src: img('huiyouqu-61'), caption: '品牌主视觉 / Funny Art' },
          { src: img('huiyouqu-62'), caption: '标志网格 / 绘有趣美术' },
          { src: img('huiyouqu-63'), caption: '物料应用 / 吊牌与色卡' },
          { src: img('huiyouqu-64'), caption: '色彩系统 / 蓝黄粉绿' },
          { src: img('huiyouqu-65'), caption: '品牌海报 / 超有趣绘画' },
          { src: img('huiyouqu-66'), caption: '空间应用 / 海报与展陈' },
          { src: img('huiyouqu-67'), caption: '服装应用 / T 恤背面' },
          { src: img('huiyouqu-68'), caption: '校园应用 / 围裙与 T 恤' },
          { src: img('huiyouqu-69'), caption: '图形系统 / 彩色圆点' },
          { src: img('huiyouqu-70'), caption: '空间应用 / 门店入口' },
          { src: img('huiyouqu-71'), caption: '物料系统 / 文具与衍生品' },
          { src: img('huiyouqu-72'), caption: '空间应用 / 门店空间' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '从一张标志，到孩子身处的现场',
        body: [
          '品牌视觉从纸面延伸到校园现场：围裙、T 恤、画袋、胸牌与墙面导视都被纳入同一套系统，让孩子在进入教室之前就感受到「这里可以自由地画」。',
          '物料保持大色块与少量信息，把注意力留给孩子和作品。不同校区可以在统一框架里调整空间尺度与活动主题。',
        ],
      },
    ],
    results: [
      { value: '品牌资产', label: '手写标识与彩色圆点可跨校区复用' },
      { value: '多触点', label: '校园 / 门店 / 物料统一，降低扩张成本' },
      { value: '长期', label: '儿童美术的成长感不依赖短期风格' },
    ],
  },
  {
    slug: 'zigong-ip',
    category: 'branding',
    index: '03',
    featured: false,
    title: 'AOAO',
    cn: '自贡城市IP「小灯龙」',
    en: 'ZIGONG / AOAO CITY IP',
    client: '自贡城市 IP',
    year: '2024',
    role: 'IP 设计 / 视觉延展',
    cover: img('cover-zigong'),
    coverPosition: 'center 50%',
    coverAspect: '16 / 9',
    cardCover: img('card-zigong'),
    summary:
      '把自贡的灯会与恐龙两张城市名片，转译成一只头上带灯、身上带盐的小恐龙 AOAO，用年轻、可爱的角色语言重新讲述城市文化。',
    intro:
      '自贡同时拥有「彩灯之乡」与「恐龙之乡」两张名片。城市 IP 需要把这两种看似不同的文化重新组合，变成年轻人愿意带走、分享和使用的角色。',
    challenge:
      '既要有城市辨识度，又不能变成生硬的旅游吉祥物；既要可爱，也要能承接灯会、美食、方言与文创的延展。角色需要拥有一个可以被不断加戏的世界观。',
    approach:
      '选取「小灯龙」作为角色设定：恐龙的身体、头顶的灯、随身携带的盐。用明黄、橙红与奶油白建立主色，通过三视图、动作、表情、城市装置与文创把角色放入自贡的日常。',
    scope: ['城市IP概念', '角色设定', '三视图', '动作表情', '文创延展'],
    facts: [
      { label: 'CLIENT', value: '自贡城市 IP' },
      { label: 'YEAR', value: '2024' },
      { label: 'ROLE', value: 'IP 设计 / 视觉延展' },
      { label: 'CULTURE', value: '灯会 × 恐龙 × 盐' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '一只小恐龙，背着一座城',
        body: [
          'AOAO 的形象从自贡最鲜明的两个文化符号出发：灯会的灯、恐龙的牙齿与尾巴。头顶的灯不只是装饰，它让角色在夜晚也能被看见；盐罐则把「食在四川，味在自贡」带进角色设定。',
          '角色保留了幼态比例与圆润轮廓，表情和动作则围绕吃、玩、逛灯会展开，方便后续做短视频、周边与城市活动。',
        ],
      },
      {
        type: 'gallery',
        images: [
          { src: img('zigong-04'), caption: '文化母题 / 自贡灯会 ＋ 恐龙' },
          { src: img('zigong-05'), caption: '角色设定 / 三视图' },
          { src: img('zigong-07'), caption: 'AOAO / 角色主视觉' },
          { src: img('zigong-08'), caption: '角色动态 / 延展姿态' },
          { src: img('zigong-13'), caption: '应用延展 / 自贡好物' },
          { src: img('zigong-17'), caption: '城市装置 / 灯会场景' },
          { src: img('zigong-21'), caption: '文创延展 / 麻将与盐' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '让城市文化变成可分享的角色',
        body: [
          '从表情包到冰箱贴、从海报到灯会装置，AOAO 的视觉延展始终围绕三个关键词：灯、盐、恐龙。不同载体保留同一套角色比例与色彩关系，避免变成一组互不相关的插画。',
          '提案还给出了城市限定周边与活动现场的应用方式，让 IP 不只是「被看见」，而是能被游客带回家、被社交媒体再次传播。',
        ],
      },
    ],
    results: [
      { value: '角色资产', label: 'AOAO 可持续授权与延展，不只一张海报' },
      { value: '内容主题', label: '灯 / 恐龙 / 盐可反复生产城市内容' },
      { value: '文旅场景', label: '适配灯会、文创、空间等多个商业触点' },
    ],
  },
  {
    slug: 'anlovie-parfums',
    category: 'branding',
    index: '04',
    featured: false,
    title: 'ANLOVIE',
    cn: '安洛薇中东香氛视觉',
    en: 'ANLOVIE / MIDDLE EAST FRAGRANCE VISUAL',
    client: '安洛薇 ANLOVIE',
    year: '2026',
    role: '品牌视觉 / 包装与宣发',
    cover: img('cover-anluowei'),
    coverPosition: 'center 50%',
    coverAspect: '918 / 574',
    cardCover: img('card-anluowei'),
    summary:
      '面向中东市场的安洛薇香氛，以 Crowned Scent 与 Royal Oud Court 两条产品线，建立从瓶型、礼盒、香型色到线下宣发的完整视觉。',
    intro:
      '香氛是高度依赖视觉与想象中的产品。中东市场对金色、宝石色、沉香与仪式感有清晰的审美偏好，品牌需要在当地语境里显得熟悉，同时保留自己的克制。',
    challenge:
      'Crowned Scent 以蓝、粉、金三色对应三种香型，Royal Oud Court 则以黑、琥珀与深棕表达沉香与皮革的厚度。两条线的气质不同，却需要被识别为同一个品牌。',
    approach:
      '用简洁的瓶型、克制的衬线字和具有东方感的礼盒结构统一两条产品线；色彩承担香型识别，金色细节与材质感承担礼品属性，线下宣发则用人物与沙漠色调把中东市场语境放大。',
    scope: ['品牌视觉', '瓶型与礼盒', '香型色彩', '线下宣发', '社媒物料'],
    facts: [
      { label: 'CLIENT', value: '安洛薇 ANLOVIE' },
      { label: 'YEAR', value: '2026' },
      { label: 'ROLE', value: '品牌视觉 / 包装与宣发' },
      { label: 'MARKET', value: '中东市场' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '两条产品线，一种克制的华丽',
        body: [
          'Crowned Scent 以皇冠瓶盖、修长瓶身与白瓷感礼盒为主，用柠木松、绯色甜心、鎏金玫瑰三种香型色建立清晰的系列。',
          'Royal Oud Court 则用深色瓶身与木质、皮革色的香型表达沉香的厚度。',
          '两条线共享同一套字体、图形比例与金色细节，让品牌能在同一货架上形成系列感，而不会互相抢走识别。',
        ],
      },
      {
        type: 'full',
        src: img('anluowei-story'),
        caption: 'Crowned Scent / 品牌香氛视觉与氛围场景',
      },
      {
        type: 'text',
        index: '02',
        title: '从一瓶香水，到线下的完整呈现',
        body: [
          '除了瓶身与礼盒，视觉还延伸到灯箱、海报与柜台物料。沙漠、拱门、黑曜石与金色的意象把中东市场语境放到画面中，但不过度堆砌装饰。',
          '对安洛薇来说，线下物料不是把电商详情页放大，而是让消费者在真实光线下先感受到瓶身的重量与礼盒的质感，再用香型色和海报完成选择。',
        ],
      },
    ],
    results: [
      { value: '双产品线', label: 'Crowned Scent / Royal Oud Court 共享识别' },
      { value: '中东市场', label: '材质、色彩与礼赠感适配当地审美' },
      { value: '线下资产', label: '瓶 / 礼盒 / 海报 / 终端形成长期触点' },
    ],
  },
  {
    slug: 'shenzhen-court',
    category: 'vis',
    index: '02',
    featured: false,
    title: 'SHENZHEN COURT',
    cn: '深圳市中级人民法院 VI',
    en: 'SHENZHEN INTERMEDIATE PEOPLE’S COURT / VIS',
    client: '深圳市中级人民法院',
    year: '2018',
    role: '视觉识别系统 / VI 设计',
    cover: img('cover-shenzhen-court'),
    coverPosition: 'center 50%',
    coverAspect: '4 / 3',
    cardCover: img('card-shenzhen-court'),
    summary:
      '以「窗口 / 天平 / 纽带」为核心图形，用深蓝与荧光绿构成严谨清晰的司法视觉系统，覆盖基础规范、办公应用与导视场景。',
    intro:
      '司法机关的视觉系统需要建立信任与秩序。标志、字体、色彩与应用规范不仅是形象工程，更是让公众在每一个触点上都感受到一致、可依靠的专业性。',
    challenge:
      '法院视觉往往容易停留在徽章与传统司法符号上。项目需要保留庄重感，但也要有现代性，能够适应数字屏幕、办公物料、空间导视与不同尺寸的载体。',
    approach:
      '从「窗口」与「天平」的对称关系提取几何图形，深蓝代表秩序与信任，荧光绿作为识别点；建立 A 基础系统、B 应用系统、C 导视系统三级规范，用网格、比例与禁用示例保证落地一致。',
    scope: ['标志设计', '基础系统', '办公应用', '导视系统', 'VI 手册'],
    facts: [
      { label: 'CLIENT', value: '深圳市中级人民法院' },
      { label: 'YEAR', value: '2018' },
      { label: 'ROLE', value: '视觉识别系统 / VI 设计' },
      { label: 'SYSTEM', value: 'A 基础 / B 应用 / C 导视' },
    ],
    story: [
      {
        type: 'text',
        index: '01',
        title: '把秩序感，做成一套系统',
        body: [
          '标志由对称的几何块组成，像一个被打开的窗口，也像天平的两端。深蓝与荧光绿的关系既有司法机关的稳重，也保留清晰的现代识别。',
          '基础系统规范了标志比例、组合方式、字体、色彩和安全距离；应用系统则把同一套语言放进工作证、胸牌、信封、手册与宣传物料。',
        ],
      },
      {
        type: 'gallery',
        images: [
          { src: img('szcourt-07'), caption: '基础系统 / 标志组合' },
          { src: img('szcourt-15'), caption: '基础系统 / 中文字体规范' },
          { src: img('szcourt-26'), caption: '基础系统 / 禁用规范' },
          { src: img('szcourt-app-04'), caption: '应用系统 / 工作证与胸牌' },
          { src: img('szcourt-app-16'), caption: '应用系统 / 宣传册与信封' },
          { src: img('szcourt-sign-01'), caption: '导视系统 / C 系统总览' },
          { src: img('szcourt-sign-10'), caption: '导视系统 / 楼层索引' },
          { src: img('szcourt-sign-25'), caption: '导视系统 / 消防示意' },
        ],
      },
      {
        type: 'text',
        index: '02',
        title: '从纸面规范，到空间里的每一次抬头',
        body: [
          '导视系统把标志的几何关系放大成楼层牌、方向牌、窗口号与消防示意。深蓝负责识别，荧光绿负责引导，信息层级在远距离也能被快速读懂。',
          '整套 VI 手册同时提供材质、尺寸与禁用示例，让不同供应商在制作时仍能保持统一，避免「设计稿很好看、落地却变形」的问题。',
        ],
      },
    ],
    results: [
      { value: '三级规范', label: 'A / B / C 系统支持长期运维' },
      { value: '多供应商', label: '模板化规范降低落地偏差' },
      { value: '公共信任', label: '庄重与现代平衡，适配不同媒介与任期' },
    ],
  },
]
