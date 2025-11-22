import { User } from '../common'

export interface UsersResponse {
  data: User & {
    bio: string
  }
}
