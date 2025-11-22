'use client'

import { MiscButton, MiscInput, MiscTypography } from '@/common'
import { useForm } from 'react-hook-form'

type LoginFormInputs = {
  username: string
  password: string
}

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>()

  const onSubmit = () => {
    // const onSubmit = (data: LoginFormInputs) => {
    // console.log('Login Data:', data)
  }

  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-100'>
      <div className='w-96 flex flex-col'>
        <MiscTypography className='text-2xl font-semibold text-center mb-4'>
          ورود به حساب
        </MiscTypography>

        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-7'>
          <MiscInput
            label='نام کاربری'
            type='text'
            {...register('username', { required: 'نام کاربری اجباری است' })}
            placeholder='نام کاربری خود را وارد کنید'
            errorMessage={errors?.username?.message}
          />
          <MiscInput
            label='رمز عبور'
            type='password'
            {...register('password', { required: 'رمز عبور اجباری است' })}
            placeholder='رمز عبور خود را وارد کنید'
            errorMessage={errors?.password?.message}
          />

          <MiscButton type='submit' label='submit' />
        </form>

        <MiscTypography className='text-center text-sm mt-3'>
          حساب ندارید؟{' '}
          <a href='#' className='text-primary-80'>
            ثبت نام
          </a>
        </MiscTypography>
      </div>
    </div>
  )
}
