import { API } from '@/services'
import { useState } from 'react'
import ImageCropper from './ImageCropper'
import PickAvatar from './PickAvatar'
import { AvatarSet, IconsSet } from '@/assets'

interface UploadImageProps {
  onChange: (galleryId?: string, defaultAvatar?: number) => void
}

export default function UploadImage({ onChange }: UploadImageProps) {
  const defaultAvatars = [
    AvatarSet.avatar1,
    AvatarSet.avatar2,
    AvatarSet.avatar3,
    AvatarSet.avatar4,
    AvatarSet.avatar5,
    AvatarSet.avatar6,
  ]
  const [pickAvatarModal, setPickAvatarModal] = useState<boolean>(false)
  const [innerProfile, setInnerProfile] = useState<string>('')
  const [defaultAvatar, setDefaultAvatar] = useState<number>(1)

  const closePickAvatarModal = () => {
    setPickAvatarModal(false)
  }

  const openUploadModal = () => {
    setPickAvatarModal(true)
  }

  return (
    <>
      <div className='relative flex w-full justify-between items-center m-auto'>
        <p className='text-[20px] font-poppins text-neutral-40 font-[700]'>ساخت حساب کاربری</p>
        <img
          className='w-[64px] h-[64px] rounded-full cursor-pointer hover:opacity-75'
          src={
            innerProfile
              ? `${API.BaseURL}${innerProfile}`
              : defaultAvatar
                ? defaultAvatars[defaultAvatar - 1]
                : defaultAvatars[0]
          }
          alt='profile'
          onClick={() => {
            if (innerProfile) {
              setInnerProfile('')
              onChange(undefined)
            } else {
              openUploadModal()
            }
          }}
        />
        {innerProfile && (
          <img
            onClick={() => {
              setInnerProfile('')
              onChange(undefined)
            }}
            className='absolute cursor-pointer right-0 z-100 bg-[#fff] opacity-0 hover:opacity-50 w-[64px] h-[64px] p-[16px]'
            width={50}
            height={50}
            alt='fdf'
            src={IconsSet.trash}
          />
        )}
      </div>
      {pickAvatarModal && (
        <PickAvatar
          pickAvatarModal={pickAvatarModal}
          closePickAvatarModal={closePickAvatarModal}
          defaultAvatar={defaultAvatar}
          setDefaultAvatar={setDefaultAvatar}
          onChange={(defaultAvatar) => onChange(undefined, defaultAvatar)}
        />
      )}
      <ImageCropper
        onChange={(galleryId) => onChange(galleryId, undefined)}
        setInnerProfile={setInnerProfile}
        onCancel={closePickAvatarModal}
      />
    </>
  )
}
