// EXPORTS: IProject, MOCK_PROJECTS
export interface IProject {
  id: string
  name: string
  description: string
  tags: string[]
  stats: { label: string; value: number }[]
  url: string
}

export const MOCK_PROJECTS: IProject[] = [
  {
    id: '1',
    name: 'Clover 博客主题',
    description: '极简清新的 Typecho 博客主题，支持深色模式',
    tags: ['Typecho', 'PHP', 'CSS'],
    stats: [
      { label: 'Star', value: 328 },
      { label: 'Fork', value: 56 },
    ],
    url: 'https://github.com/idealclover/Clover',
  },
  {
    id: '2',
    name: 'Douban Board',
    description: '豆瓣书单/影单展示插件，支持自定义样式',
    tags: ['Plugin', 'JavaScript', 'API'],
    stats: [
      { label: 'Star', value: 156 },
      { label: '访问量', value: 12000 },
    ],
    url: 'https://github.com/idealclover/DoubanBoard',
  },
  {
    id: '3',
    name: 'ExSearch 搜索',
    description: '静态化全文搜索插件，极速响应体验',
    tags: ['Search', 'TypeScript', 'Cache'],
    stats: [
      { label: 'Star', value: 245 },
      { label: 'Fork', value: 38 },
    ],
    url: 'https://github.com/idealclover/ExSearch',
  },
  {
    id: '4',
    name: 'Meting Music',
    description: '音乐播放器插件，支持多平台音源切换',
    tags: ['Player', 'Vue', 'API'],
    stats: [
      { label: 'Star', value: 892 },
      { label: '访问量', value: 35000 },
    ],
    url: 'https://github.com/idealclover/Meting',
  },
  {
    id: '5',
    name: 'Another Like',
    description: '文章点赞功能插件，带 Cookie 防重复',
    tags: ['Plugin', 'jQuery', 'PHP'],
    stats: [
      { label: 'Star', value: 78 },
      { label: 'Fork', value: 15 },
    ],
    url: 'https://github.com/idealclover/AnotherLike',
  },
]