'use client'

import { MiscButton, MiscInput } from '@/common'
import { UploadImage } from '@/components/imageUpload'
import { showSnackbar } from '@/redux/slices/snackbarSlice'
import { doLogin } from '@/redux/slices/userSlice'
import { useAppDispatch } from '@/redux/store'
import { registerUser } from '@/services'
import { RegisterRequest } from '@/types'
import { yupResolver } from '@hookform/resolvers/yup'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { loginSchema } from './registerSchema'

export default function Register() {
  const dispatch = useAppDispatch()
  const router = useRouter()

  const {
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<RegisterRequest>({
    resolver: yupResolver(loginSchema),
    mode: 'onSubmit',
    defaultValues: {
      defaultAvatar: 1,
    },
  })

  const onSubmit = async (formData: RegisterRequest) => {
    const { data, status } = await registerUser(formData)
    if (status === 200) {
      dispatch(showSnackbar({ message: 'ثبت نام با موفقیت انجام شد', type: 'success' }))
      dispatch(doLogin(data.token))
      router.push('/auth/login')
    }
  }

  return (
    <div className='flex flex-col md:flex-row w-full min-h-screen'>
      <div
        className='md:w-3/5 w-full relative'
        style={{
          backgroundImage: `url(/images/register.webp)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className='absolute inset-0 bg-black bg-opacity-40'></div>
      </div>

      <div className='md:w-2/5 w-full flex items-center justify-center'>
        <form onSubmit={handleSubmit(onSubmit)} className='w-full max-w-lg p-8 flex flex-col gap-6'>
          <p className='text-[48px] font-lamon mx-auto text-primary-40 font-[700]'>Gashtemoon</p>
          <UploadImage
            onChange={(galleryId?: string, defaultAvatar?: number) => {
              setValue('galleryId', galleryId)
              setValue('defaultAvatar', defaultAvatar || 1)
            }}
          />
          <div className='flex w-full gap-3'>
            <MiscInput
              label='نام'
              value={watch('firstName')}
              onChange={(e) => setValue('firstName', e.target.value)}
              errorMessage={errors.firstName?.message}
              required
            />
            <MiscInput
              label='نام خانوادگی'
              value={watch('lastName')}
              onChange={(e) => setValue('lastName', e.target.value)}
              errorMessage={errors.lastName?.message}
              required
            />
          </div>
          <MiscInput
            label='ایمیل'
            value={watch('email')}
            onChange={(e) => setValue('email', e.target.value.toLowerCase())}
            errorMessage={errors.email?.message}
            required
          />
          <MiscInput
            label='رمز عبور'
            type='password'
            value={watch('password')}
            onChange={(e) => setValue('password', e.target.value)}
            errorMessage={errors.password?.message}
            required
          />
          <MiscButton type='submit' label='ثبت نام' className='py-2 rounded mt-4 w-full' />
          <div className='flex mx-auto'>
            <span className='font-poppins text-[14px] font-[400] text-neutral-70'>
              حساب کاربری دارید?
            </span>
            <span
              className='font-poppins mx-1 text-[12px] cursor-pointer font-[600] text-info-20'
              role='link'
              onClick={() => router.push('/login')}
            >
              ورود
            </span>
          </div>
        </form>
      </div>
    </div>
  )
}
