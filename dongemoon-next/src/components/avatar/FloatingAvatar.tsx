import { clsxMerge } from '@/common/utils'
import { motion } from 'framer-motion'

export interface FloatingAvatarProps {
  src: string
  alt: string
  avatarId?: string
  className?: string
  onClick?: () => void
}

export default function FloatingAvatar({ src, alt, className, onClick }: FloatingAvatarProps) {
  const randomX = Math.random() * 70 - 10
  const randomY = Math.random() * 40 - 10
  const duration = Math.random() * 7 + 4
  return (
    <motion.div
      animate={{
        x: [0, randomX, 0],
        y: [0, randomY, 0],
        rotate: [0, 0, 0],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        repeatType: 'mirror',
        ease: 'easeInOut',
      }}
    >
      {src ? (
        <img
          src={src}
          alt='FloatingAvatar'
          className={
            (clsxMerge(
              'w-[40px] h-[40px] border border-[#ddd] rounded-full mr-[10px] object-cover',
            ),
            className)
          }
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
    </motion.div>
  )
}
