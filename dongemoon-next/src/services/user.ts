import { UsersResponse } from '@/types'
import { API } from './api'
import fetchRequest from './service'

export const getUserInfo = async (): Promise<{ status: number; data: UsersResponse }> => {
  return await fetchRequest<UsersResponse>({
    url: API.User.userInfo,
    method: 'GET',
  })
}
