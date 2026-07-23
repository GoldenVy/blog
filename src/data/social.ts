// EXPORTS: ISocial, MOCK_SOCIALS

export interface ISocial {
  /** 平台唯一标识 */
  id: string
  /** 平台名称 */
  platform: string
  /** 图标标识（用于匹配 icon 组件） */
  icon: string
  /** 粉丝数 */
  followers: number
  /** 平台主页链接 */
  url: string
}

export const MOCK_SOCIALS: ISocial[] = [
  {
    id: '1',
    platform: 'GitHub',
    icon: 'github',
    followers: 1280,
    url: 'https://github.com/idealclover'
  },
  {
    id: '2',
    platform: '知乎',
    icon: 'zhihu',
    followers: 3560,
    url: 'https://www.zhihu.com/people/idealclover'
  },
  {
    id: '3',
    platform: 'B站',
    icon: 'bilibili',
    followers: 892,
    url: 'https://space.bilibili.com/idealclover'
  },
  {
    id: '4',
    platform: '微博',
    icon: 'weibo',
    followers: 2150,
    url: 'https://weibo.com/idealclover'
  },
  {
    id: '5',
    platform: '即刻',
    icon: 'jike',
    followers: 634,
    url: 'https://web.okjike.com/u/idealclover'
  }
]