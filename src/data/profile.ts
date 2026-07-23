// EXPORTS: IProfile, MOCK_PROFILE
export interface IProfile {
  /** 昵称 */
  name: string
  /** 头像 URL */
  avatar: string
  /** 一句话简介 */
  bio: string
  /** 身份标签数组 */
  tags: string[]
  /** 教育/工作背景 */
  background: string
}

export const MOCK_PROFILE: IProfile = {
  name: '林清尘',
  avatar: '/spark/app/app_17apq5v2uvu/runtime/api/v1/storage/object/bucket_aadkmhkojfkao_static/static%2Faadkmhhqsb2fs_ve_miaoda',
  bio: 'Stay simple, stay naive.',
  tags: ['前端开发者', '独立开发者', '个人博主'],
  background: '某 985 高校计算机硕士，前大厂前端工程师，现自由职业，专注于 Web 技术与开源项目。',
}