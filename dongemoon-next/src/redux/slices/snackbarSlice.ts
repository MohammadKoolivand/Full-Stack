import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { JSX } from 'react'

export type SnackbarType = 'primary' | 'success' | 'error' | 'warning' | 'info' | 'default'

type SnackbarState = {
  isOpen: boolean
  message: JSX.Element | React.ReactNode
  position?:
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right'
    | 'top-center'
    | 'bottom-center'
  type?: SnackbarType
  duration?: number
}

const initialState: SnackbarState = {
  isOpen: false,
  message: '',
  position: 'bottom-center',
  type: 'default',
  duration: 2000,
}

const snackbarSlice = createSlice({
  name: 'snackbar',
  initialState,
  reducers: {
    showSnackbar: (_state, action: PayloadAction<Omit<SnackbarState, 'isOpen'>>) => {
      return { ...action.payload, isOpen: true }
    },
    hideSnackbar: (state) => {
      state.isOpen = false
    },
  },
})

export const { showSnackbar, hideSnackbar } = snackbarSlice.actions
export default snackbarSlice.reducer
