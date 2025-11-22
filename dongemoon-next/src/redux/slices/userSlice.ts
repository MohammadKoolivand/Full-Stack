import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from '../store'

export interface UserState {
  token: string
  user: {
    _id: string
    role: 'admin' | 'user' | 'cultural' | 'natural' | 'experienced'
    bio: string
    profileUrl?: string
    defaultAvatar: number
    firstName: string
    lastName: string
  }
}

const initialState: UserState = {
  token: '',
  user: {
    _id: '',
    role: 'user',
    bio: '',
    profileUrl: undefined,
    defaultAvatar: 0,
    firstName: '',
    lastName: '',
  },
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    doLogin: (state, action: PayloadAction<UserState['token']>) => {
      state.token = action.payload
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', action.payload)
      }
    },
    doLogout: (state) => {
      state.token = ''
      state.user = {
        _id: '',
        role: 'user',
        bio: '',
        profileUrl: undefined,
        defaultAvatar: 0,
        firstName: '',
        lastName: '',
      }
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token')
      }
    },
    updateUserInfo: (state, action: PayloadAction<UserState['user']>) => {
      state.user = action.payload
    },
    loadTokenFromStorage: (state) => {
      if (typeof window !== 'undefined') {
        const savedToken = localStorage.getItem('token')
        if (savedToken) state.token = savedToken
      }
    },
  },
})

export const { doLogin, doLogout, updateUserInfo, loadTokenFromStorage } = userSlice.actions

export const userInfo = (state: RootState) => state.userInfo

export default userSlice.reducer
