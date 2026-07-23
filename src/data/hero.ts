// EXPORTS: IHero, MOCK_HERO
export interface IHero {
  id: string
  name: string
  avatar: string
  bio: string
  tags: string[]
  background: string
}

export const MOCK_HERO: IHero = {
  id: '1',
  name: '青禾',
  avatar: 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ylcylz_fsph_ryhs/ljhwZthlaukjlkulzlp/feisuda/avatar/base/1.jpg',
  bio: 'Stay simple, stay naive.',
  tags: ['前端开发者', '独立开发者', '个人博主'],
  background: '某互联网公司前端工程师 / 热爱代码与生活'
}