export type Location = {
  longitude: string
  latitude: string
}

export type Coordinate = {
  lat: number
  lng: number
}

type Rate = {
  sum: number
  userCount: number
  rate: number
}

type CaseFeature = {
  index: number
  title: string
  value: string
}

export type Attraction = {
  _id?: string
  cover?: string
  content: string
  title: string
  provinceId: Province[]
  countyId: County[]
  rate: Rate
  location?: Location
  relatedPosts?: string[]
  userId?: string
  generalId?: string | null
  attractionType: AttractionType[]
  moreImages?: string[]
  lang?: string
  caseFeatures?: CaseFeature[]
  createdAt?: Date
  updatedAt?: Date
}

export type AttractionType = {
  _id?: string
  title: string
  parentId?: string | null
  lang?: string
  createdAt?: Date
  updatedAt?: Date
}

export type ChangeRole = {
  _id?: string
  userId: string
  role: number
  nationalCode: string
  cardNumber: string
  phoneNumber: string
  status?: 'pending' | 'approved' | 'rejected'
  decisionDate?: Date | null
  lang?: string
  createdAt?: Date
  updatedAt?: Date
}

interface GetCommentsResponse {
  comments: CommentItem[]
  currentPage: number
  totalPages: number
  totalCount: number
  message: string
}

export interface CommentItem {
  _id: string // MongoDB ObjectId
  text: string // متن کامنت
  createdAt: string // تاریخ ایجاد کامنت (ISO format)
  user: {
    _id: string
    firstName: string
    lastName: string
    defaultAvatar: number // URL یا مسیر آواتار پیش‌فرض
    profileUrl: string // لینک پروفایل
  }
  childs: ChildCommentItem[] // لیست ریپلای‌ها
}

interface ChildCommentItem {
  _id: string
  text: string
  createdAt: string
  user: {
    _id: string
    firstName: string
    lastName: string
    defaultAvatar: string
    profileUrl: string
  }
}

export type County = {
  _id?: string
  row?: number
  name_en?: string
  name_fa?: string
  provinceId: string
  url?: string
  points?: string
  symbol?: string
  cover?: string
  createdAt?: Date
  updatedAt?: Date
}

export type Follow = {
  _id?: string
  followerId: string
  followingId: string
  createdAt?: Date
  updatedAt?: Date
}

export type Gallery = {
  _id?: string
  title: string
  url: string
  type:
    | 'user-profile'
    | 'province-cover'
    | 'post-cover'
    | 'post-content'
    | 'attraction-cover'
    | 'attraction-content'
  relatedId?: string
  refModel?: 'User' | 'Post' | 'Attraction'
  uploadedBy?: string
  alt?: string
  size?: number
  mimeType?: string
  isPublic?: boolean
  isActive?: boolean
  createdAt?: Date
  updatedAt?: Date
}

export type Language = {
  _id?: string
  countryName?: string
  title: string
  value: string
  flagUrl?: string
  isRTL?: boolean
  createdAt?: Date
  updatedAt?: Date
}

export type LeaderFeature = {
  _id?: string
  userId?: string
  onQuoteDescription?: string
  cardNumber?: string
  bio?: string
  nationalCode?: string
  scope: ('nature' | 'cultural' | 'history' | 'adventure' | 'art' | 'food' | 'local_experience')[]
  workRecords?: string
  educationRecords?: string
  cardType?: number[]
  cardLanguage?: string[]
  managedCities?: string[]
  cvUrl?: string
  socials?: Record<string, string>
  level?: number
  createdAt?: Date
  updatedAt?: Date
}

export type Like = {
  _id?: string
  userId: string
  postId: string
  createdAt?: Date
  updatedAt?: Date
}
export type Message = {
  _id?: string
  ticketId: string
  from: 'user' | 'admin'
  isRead?: boolean
  userId?: string
  message: string
  attachments?: string[]
  createdAt: Date
  updatedAt: Date
}

export type Post = {
  _id: string
  title: string
  writer: User & {
    bio?: string
  }
  attraction?: { cover: string; title: string; _id: string }[]
  cover?: string
  lang?: string
  content: string
  likes?: number
  saves?: number
  tags: Tag[]
  createdAt?: Date
  updatedAt?: Date
}
export type Province = {
  _id?: string
  row?: number
  name_en?: string
  name_fa?: string
  url?: string
  points?: string
  symbol?: string
  description?: string
  cover?: string
  createdAt?: Date
  updatedAt?: Date
}

export type SavePost = {
  _id?: string
  userId: string
  postId: string
  createdAt?: Date
  updatedAt?: Date
}
export type Tag = {
  _id?: string
  name: string
  lang?: string
  usageCount?: number
  createdAt?: Date
  updatedAt?: Date
}
export type Ticket = {
  _id: string
  userId: string
  subject: string
  message: string
  isOpen: boolean
  priority?: 'low' | 'medium' | 'high'
  department?: string
  createdAt?: Date
  updatedAt?: Date
}
export type User = {
  _id: string
  firstName: string
  lastName: string
  birthday?: Date
  phoneNumber?: string
  job: string
  profileUrl?: string
  password?: string
  role: 'admin' | 'user' | 'natural' | 'cultural' | 'experienced'
  isActive: boolean
  defaultAvatar: number
  email: string
  gender?: 'male' | 'female' | 'other' | null

  education?: string
  features?: LeaderFeature

  visiteds?: string[]
  favorites?: string[]
  wishVisits?: string[]
  relatedAttractions?: string[]

  createdAt?: Date
  updatedAt?: Date
}

export interface Leader {
  _id: string
  firstName: string
  lastName: string
  profileUrl?: string
  defaultAvatar?: number
  role: 'natural' | 'cultural' | 'experienced' | 'user' | 'admin'
  gender?: 'male' | 'female' | 'other' | null
  lang?: string
  birthday?: string
  createdAt: string
  updatedAt: string

  bio: string
  postsCount: number
  followersCount: number
  isFollowed: boolean
}

interface GetAllLeadersResponse {
  message: string
  lists: Leader[]
  totalCount: number
  pagesCount: number
}

export type UserAttraction = {
  _id?: string
  userId: string
  attractionId: string
  type: 'visited' | 'wish' | 'favorite' | 'suggest' | 'rated'
  ratingValue?: number
  createdAt?: Date
  updatedAt?: Date
}
