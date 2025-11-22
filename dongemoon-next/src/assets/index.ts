import logoIcon from './vectors/logo.svg'

import telegramIcon from './icons/telegram.svg'
import instagramIcon from './icons/instagram.svg'
import whatsappIcon from './icons/whatsapp.svg'
import youtubeIcon from './icons/youtube.svg'
import logoutIcon from './icons/logout.svg'
import notificationIcon from './icons/notification.svg'
import postsIcon from './icons/post.svg'
import profileIcon from './icons/profile.svg'

import avatar1 from './avatars/default_avatar_1.svg'
import avatar2 from './avatars/default_avatar_2.svg'
import avatar3 from './avatars/default_avatar_3.svg'
import avatar4 from './avatars/default_avatar_4.svg'
import avatar5 from './avatars/default_avatar_5.svg'
import avatar6 from './avatars/default_avatar_6.svg'

export const IconsSet = {
  telegram: telegramIcon,
  instagram: instagramIcon,
  whatsapp: whatsappIcon,
  youtube: youtubeIcon,
  logout: logoutIcon,
  notification: notificationIcon,
  post: postsIcon,
  profile: profileIcon,
} as const

export type Icons = keyof typeof IconsSet

export const VectorSet = {
  logo: logoIcon,
} as const

export type Vectors = keyof typeof VectorSet

export const AvatarSet = {
  avatar1,
  avatar2,
  avatar3,
  avatar4,
  avatar5,
  avatar6,
} as const

export type Avatars = keyof typeof AvatarSet
