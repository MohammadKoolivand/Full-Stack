import { configureStore } from '@reduxjs/toolkit'
import configReducer from './slices/configSlice'
import userReducer from './slices/userSlice'
import snackbarReducer from './slices/snackbarSlice'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'

export const store = configureStore({
  reducer: {
    appConfigs: configReducer,
    userInfo: userReducer,
    snackbar: snackbarReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector
