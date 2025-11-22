import clsx from 'clsx'
import { ReactNode } from 'react'

interface CollapseProps {
  className?: string
  open?: boolean
  children?: ReactNode
}

const Collapse: React.FC<CollapseProps> = ({ open = false, children, className }) => {
  return (
    <div
      className={clsx(
        'overflow-hidden transition-all duration-500 linear',
        {
          'max-h-0': !open,
          'max-h-[200vh]': open,
        },
        className,
      )}
    >
      <div className='py-1'>{children}</div>
    </div>
  )
}

export default Collapse
