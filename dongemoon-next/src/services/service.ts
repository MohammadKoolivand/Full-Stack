/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios'
import { store } from '@/redux/store'
// import { showSnackbar } from '@/redux/slices/snackbarSlice'

const axiosInstance: AxiosInstance = axios.create({
  timeout: 80000,
})

// ✅ فقط در کلاینت اجرا کن
axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const state = store.getState()
      const token = state?.userInfo.token
    //   config.headers['localization'] = lang ?? 'fa'
      if (token) {
        config.headers['Authorization'] = token
      }
    }
    return config
  },
  (error) => Promise.reject(error),
)

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (typeof window !== 'undefined' && error.code === 'ECONNABORTED') {
    //   store.dispatch(
        // showSnackbar({
        //   message: 'درخواست بیش از حد طول کشید',
        //   type: 'error',
        //   duration: 3000,
        //   position: 'bottom-center',
        // }),
    //   )
    }
    return Promise.reject(error)
  },
)

type FetchOptions = {
  showSuccessMessage?: boolean
}

type FetchRequestArgs<T = any> = {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: T
  file?: File | null
  fileFieldName?: string
  options?: FetchOptions
}

type FetchResponse<T = any> = {
  status: number
  data: T
}

const fetchRequest = async <T = any>({
  url,
  method = 'GET',
  fileFieldName = 'file',
  data = null,
  file = null,
  options = {},
}: FetchRequestArgs): Promise<FetchResponse<T>> => {
  const controller = new AbortController()
  const signal = controller.signal

  let requestData = data
  const headers: Record<string, string> = {}

  if (file) {
    const formData = new FormData()
    formData.append(fileFieldName, file)
    requestData = formData
    headers['Content-Type'] = 'multipart/form-data'
  }

  try {
    const config: AxiosRequestConfig = {
      url,
      method,
      data: requestData,
      signal,
      headers,
    }

    if (method === 'GET' && data) {
      config.params = data
      delete config.data
    }

    const response: AxiosResponse<T> = await axiosInstance(config)

    if (typeof window !== 'undefined' && options?.showSuccessMessage && (response.data as any).message) {
    //   store.dispatch(
    //     showSnackbar({
    //       message: <Text variant='body'>{(response.data as any).message}</Text>,
    //       type: 'success',
    //       duration: 3000,
    //       position: 'bottom-center',
    //     }),
    //   )
    }

    return { status: response.status, data: response.data }
  } catch (error: any) {
    const errorMessage = error.response?.data?.message || error.message || 'خطایی رخ داده است'
    if (typeof window !== 'undefined') {
    //   store.dispatch(
    //     showSnackbar({
    //       message: <Text variant='body'>{errorMessage}</Text>,
    //       type: 'error',
    //       duration: 3000,
    //       position: 'bottom-center',
    //     }),
    //   )
    }
    return { status: error.response?.status || 500, data: {} as T }
  }
}

export default fetchRequest
