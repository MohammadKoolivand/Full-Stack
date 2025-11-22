import clsx from 'clsx'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import React from 'react'
import ReactDOM from 'react-dom'
import { MiscButton } from '../button'
import { ImageRender } from '../imageRender'
import { clsxMerge } from '../utils'

type ModalProps = {
  title?: string
  className?: string
  isOpen: boolean
  closable?: boolean
  onClose: () => void
  onSubmit?: () => void
  children: React.ReactNode
  cancelLabel?: string
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  cancelLabel,
  closable = true,
  children,
  title,
  className,
}) => {
  const t = useTranslations('Misc')
  const mergedClass = clsxMerge('w-[40vw]', className)

  return ReactDOM.createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className='fixed inset-0 z-[100] flex items-center justify-center'>
          <motion.div
            className='fixed z-[1100] inset-0 bg-black bg-opacity-70 bg-neutral-70'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closable ? onClose : undefined}
          />
          <motion.div
            className={clsx(
              'flex flex-col z-[2000] justify-between rounded-2xl dark:bg-primary-10 shadow-card relative bg-neutral-100 misc-modal-header',
              mergedClass,
            )}
            drag
            dragConstraints={{ top: -300, left: -500, right: 500, bottom: 300 }}
            dragElastic={0.2}
            dragMomentum={false}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className='flex p-[16px] w-full absolute top-0 justify-between items-center mb-[16px] h-[48px]'>
              <div className='flex justify-start items-center'>
                <ImageRender name='modal' />
                <p className=' mx-2 text-neutral-40 dark:text-neutral-80'>{title}</p>
              </div>
              {closable && (
                <ImageRender
                  name='closeSquare'
                  onClick={() => {
                    if (closable && onClose) {
                      onClose()
                    }
                  }}
                />
              )}
            </div>
            <div className='overflow-y-scroll flex-1 mt-[64px] p-[16px]'>{children}</div>
            <div className='flex justify-end items-end h-[64px] mt-[16px] p-[16px]'>
              <MiscButton
                variant='outlined'
                label={cancelLabel ?? t('Modal.cancel')}
                onClick={onClose}
                className='mx-3'
              />
              {onSubmit && <MiscButton label={t('submit')} onClick={onSubmit} />}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export default Modal
