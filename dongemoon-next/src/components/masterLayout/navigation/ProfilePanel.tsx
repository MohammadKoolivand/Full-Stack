'use client'

import { AvatarSet, IconsSet } from '@/assets'
import { useOutsideClick } from '@/hooks'
import { doLogout, updateUserInfo, userInfo } from '@/redux/slices/userSlice'
import { API, getUserInfo } from '@/services'
import clsx from 'clsx'
import React, { ReactNode, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppDispatch, useAppSelector } from '@/redux/store'
import Image from 'next/image'
import { MiscTypography } from '@/common'
import { clsxMerge } from '@/common/utils'
import { Avatar } from '@/components/avatar'

export default function ProfilePanel() {
  const [visible, setVisible] = useState(false)
  const { user, token } = useAppSelector(userInfo)
  const dispatch = useAppDispatch()
  const ref = useRef<HTMLUListElement>(null)
  const router = useRouter()

  const defaultAvatar = [
    AvatarSet.avatar1,
    AvatarSet.avatar2,
    AvatarSet.avatar3,
    AvatarSet.avatar4,
    AvatarSet.avatar5,
    AvatarSet.avatar6,
  ]

  const handleClick = () => setVisible((prev) => !prev)

  useOutsideClick(ref, () => setVisible(false))

  const items: {
    text: ReactNode
    id: number
    icon?: React.ReactNode
    click: () => void
  }[] = [
    {
      text: <MiscTypography className='text-[14px]'>پروفایل من</MiscTypography>,
      id: 2,
      icon: <Image src={IconsSet.profile} width={20} height={20} alt='profile' />,
      click: () => router.push('/user/my-profile'),
    },
    ...(['cultural', 'natural', 'experienced'].includes(user.role)
      ? [
          {
            text: <MiscTypography className='text-[14px]'>پست‌های من</MiscTypography>,
            id: 2,
            icon: <Image src={IconsSet.post} width={20} height={20} alt='posts' />,
            click: () => router.push('/user/my-posts'),
          },
        ]
      : []),
    {
      text: <MiscTypography className='text-[14px]'>خروج</MiscTypography>,
      id: 3,
      icon: <Image src={IconsSet.logout} width={20} height={20} alt='logout' />,
      click: () => dispatch(doLogout()),
    },
  ]

  const getUsersList = async () => {
    const { status, data } = await getUserInfo()
    if (status === 200) {
      dispatch(updateUserInfo(data.data))
    }
  }

  useEffect(() => {
    if (token) getUsersList()
  }, [token])

  return (
    <div className='relative flex items-center gap-3'>
      <Avatar
        src={
          user?.profileUrl ? API.BaseURL + user?.profileUrl : defaultAvatar[user?.defaultAvatar - 1]
        }
        alt='avatar'
        className='w-[45px] h-[45px] cursor-pointer'
        onClick={handleClick}
      />
      <Image
        src={IconsSet.notification}
        width={40}
        height={40}
        onClick={() => router.push('/user/my-messages')}
        className='p-[5px] rounded-md hover:bg-primary-99 cursor-pointer'
        alt='notification'
      />
      {visible && (
        <ul
          ref={ref}
          className={clsx(
            'bg-[#fff] w-max min-w-[200px] border-[1px] border-primary-99 p-3 rounded z-20 absolute top-[55px] right-[45px]',
          )}
        >
          <li
            className={clsx(
              'flex w-full hover:bg-primary-100 rounded justify-start p-1 cursor-default mb-2 items-center',
              {
                'cursor-pointer': ['guide', 'experienced'].includes(user.role),
              },
            )}
            onClick={() => {
              if (['cultural', 'natural', 'experienced'].includes(user.role)) {
                router.push(`/user-profile/${user?._id}/${user?.firstName}`)
              }
            }}
          >
            <Avatar
              src={
                user?.profileUrl
                  ? API.BaseURL + user?.profileUrl
                  : defaultAvatar[user?.defaultAvatar - 1]
              }
              alt='avatar'
              className='w-[40px] h-[40px]'
            />
            <MiscTypography className={clsxMerge('w-max mx-[5px] text-[14px]')}>
              {user?.firstName} {user?.lastName}
            </MiscTypography>
          </li>

          <div className='w-full h-[1px] bg-primary-99' />

          {items.map((item, index) => (
            <li
              key={index}
              className='flex font-poppins items-center rounded gap-1 h-[30px] cursor-pointer p-1 hover:bg-primary-100'
              onClick={item.click}
            >
              {item.icon}
              {item.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
