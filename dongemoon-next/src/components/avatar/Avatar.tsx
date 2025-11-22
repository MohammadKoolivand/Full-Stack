import { clsxMerge } from '@/common/utils'

export interface AvatarProps {
  src: string
  alt: string
  avatarId?: string
  className?: string
  onClick?: () => void
}

export default function Avatar({ src, alt, className, onClick }: AvatarProps) {
  return (
    <>
      {src ? (
        <img
          src={src}
          alt='Avatar'
          className={clsxMerge(
            'w-[40px] h-[40px] border border-[#ddd] rounded-full object-cover',
            className,
          )}
          onClick={onClick}
        />
      ) : (
        <div
          className={clsxMerge(
            'w-[40px] h-[40px] text-neutral-60 bg-[#e5e5e5] flex justify-center items-center rounded-full mr-[10px]',
            className,
          )}
          onClick={onClick}
        >
          <p className='text-[14px]'>{alt[0]?.toUpperCase()}</p>
        </div>
      )}
    </>
  )
}
