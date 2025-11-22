import { AvatarSet } from '@/assets'
import { MiscModal } from '@/common'

const defaultavatars = [
  { id: 1, title: 'jack', icon: AvatarSet.avatar1 },
  { id: 2, title: 'fred', icon: AvatarSet.avatar2 },
  { id: 3, title: 'fred', icon: AvatarSet.avatar3 },
  { id: 4, title: 'fred', icon: AvatarSet.avatar4 },
  { id: 5, title: 'fred', icon: AvatarSet.avatar5 },
  { id: 6, title: 'fred', icon: AvatarSet.avatar6 },
]

interface PickavatarProps {
  pickAvatarModal: boolean
  closePickAvatarModal: () => void
  setDefaultAvatar: (value: number) => void
  defaultAvatar: number
  onChange: (value: number) => void
}

export default function Pickavatar({
  pickAvatarModal,
  closePickAvatarModal,
  defaultAvatar,
  onChange,
  setDefaultAvatar,
}: PickavatarProps) {
  return (
    <MiscModal
      isOpen={pickAvatarModal}
      onClose={() => document.getElementById('select-profile-image')?.click()}
      closable={false}
      cancelLabel='انتخاب تصویر'
      onSubmit={closePickAvatarModal}
    >
      <div className='flex w-full flex-wrap justify-between'>
        {defaultavatars.map((item, index) => (
          <div className='flex w-4/12 justify-center items-center mb-5' key={index}>
            <img
              style={{
                cursor: 'pointer',
                opacity: item.id === defaultAvatar ? 1 : 0.5,
              }}
              onClick={() => {
                setDefaultAvatar(item.id)
                onChange(item.id)
              }}
              key={index}
              src={item.icon}
              width='128px'
              height='128px'
              alt={item.title}
            />
          </div>
        ))}
      </div>
    </MiscModal>
  )
}
