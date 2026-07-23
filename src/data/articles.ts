// EXPORTS: IArticle, MOCK_ARTICLES
export interface IArticle {
  id: string
  title: string
  date: string
  category: 'tech' | 'life' | 'thinking' | 'review'
  summary: string
  content: string
  readingTime: number
}

export const MOCK_ARTICLES: IArticle[] = [
  {
    id: '1',
    title: 'React 18 并发特性深度解析',
    date: '2024-03-15',
    category: 'tech',
    summary: '深入理解 React 18 的并发渲染机制，探索 Suspense 和 Transitions 的实际应用场景。',
    content: 'React 18 带来了革命性的并发特性。本文将从原理出发，结合实际案例，讲解如何利用并发特性提升应用性能。\n\n## 并发渲染\n并发渲染允许 React 同时准备多个版本的 UI...\n\n## Suspense 的妙用\nSuspense 让数据获取变得更加优雅...',
    readingTime: 8,
  },
  {
    id: '2',
    title: '春日京都漫步指南',
    date: '2024-03-10',
    category: 'life',
    summary: '樱花季的京都，每一条小巷都藏着惊喜。分享我在京都七日的慢行路线。',
    content: '三月底的京都，樱花刚刚开始绽放。从哲学之道的漫步行程开始，一路走到银阁寺...\n\n## 推荐路线\n第一天：清水寺 - 二年坂 - 八坂神社...',
    readingTime: 6,
  },
  {
    id: '3',
    title: '关于独立开发的一些思考',
    date: '2024-03-05',
    category: 'thinking',
    summary: '做独立开发者一年了，聊聊这段时间的收获、迷茫以及对未来的期许。',
    content: '不知不觉做独立开发已经一年了。从最开始的兴奋，到中间的焦虑，再到现在的平和...\n\n## 为什么选择独立开发\n对自由的向往，对产品的热爱...',
    readingTime: 10,
  },
  {
    id: '4',
    title: 'TypeScript 类型体操入门',
    date: '2024-02-28',
    category: 'tech',
    summary: '从基础到进阶，带你玩转 TypeScript 的高级类型系统。',
    content: 'TypeScript 的类型系统非常强大，掌握类型体操能让你的代码更加健壮...\n\n## 条件类型\nT extends U ? X : Y...',
    readingTime: 12,
  },
  {
    id: '5',
    title: 'MacBook Air M3 使用体验',
    date: '2024-02-20',
    category: 'review',
    summary: '从 Intel 换到 M3，聊聊一个月来的真实使用感受和性能表现。',
    content: '用了一个月的 MacBook Air M3，最大的感受就是——安静。风扇从来没转过...\n\n## 性能表现\n日常开发完全够用，编译速度提升明显...',
    readingTime: 7,
  },
  {
    id: '6',
    title: '极简生活实践一年记',
    date: '2024-02-15',
    category: 'life',
    summary: '断舍离之后，我收获的不仅仅是整洁的房间，还有更清晰的生活节奏。',
    content: '开始极简生活正好一年了。从最开始扔东西的快感，到现在对物品的珍惜...\n\n## 我的极简原则\n一进一出，物尽其用...',
    readingTime: 5,
  },
  {
    id: '7',
    title: '时间都去哪儿了',
    date: '2024-02-10',
    category: 'thinking',
    summary: '记录时间开销一个月后，我发现了自己效率低下的真正原因。',
    content: '你有没有觉得一天什么都没做就过去了？我决定用一个月时间，精确记录每一分钟的去向...\n\n## 记录方法\n使用时间块记录法，每 30 分钟记录一次...',
    readingTime: 6,
  },
  {
    id: '8',
    title: '索尼 WH-1000XM5 降噪耳机测评',
    date: '2024-02-05',
    category: 'review',
    summary: '旗舰降噪耳机的标杆之作？详细对比前代和竞品的优缺点。',
    content: '索尼最新旗舰降噪耳机 WH-1000XM5，外观变化很大，佩戴更轻更舒适...\n\n## 降噪效果\n顶级水准，飞机地铁场景表现优异...',
    readingTime: 8,
  },
  {
    id: '9',
    title: 'CSS 容器查询完全指南',
    date: '2024-01-28',
    category: 'tech',
    summary: '响应式设计的新范式，容器查询将彻底改变组件化开发方式。',
    content: '容器查询（Container Queries）终于在主流浏览器中得到支持了...\n\n## 基本用法\n@container (min-width: 300px) { ... }',
    readingTime: 9,
  },
  {
    id: '10',
    title: '我的 2023 年度书单',
    date: '2024-01-20',
    category: 'life',
    summary: '去年读了 30 本书，精选 10 本推荐给你。',
    content: '2023 年读了 30 本书，涵盖小说、科普、哲学、商业等多个领域...\n\n## 文学类\n《百年孤独》重读，每次都有新感受...',
    readingTime: 7,
  },
  {
    id: '11',
    title: '远程工作的利与弊',
    date: '2024-01-15',
    category: 'thinking',
    summary: '远程工作三年，从向往到习惯，再到开始思考它的边界。',
    content: '远程工作已经三年了。最开始觉得这是最理想的工作方式，现在慢慢看到了它的两面性...\n\n## 好处\n时间自由，省去通勤，效率更高...',
    readingTime: 8,
  },
  {
    id: '12',
    title: 'iPad Pro 真的能替代电脑吗',
    date: '2024-01-10',
    category: 'review',
    summary: '用 iPad Pro 作为主力设备一周的真实体验报告。',
    content: '一直好奇 iPad 能不能当主力机用，于是我做了一个实验——整整一周只用 iPad Pro 工作...\n\n## 能做的事\n文档写作、邮件、会议、设计...',
    readingTime: 6,
  },
]