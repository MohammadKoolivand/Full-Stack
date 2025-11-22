/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react'
import MenuItem, { MenuItemProps } from './MenuItem'

export interface MultiLevelMenuProps {
  data?: MenuItemProps[]
  fontSize?: number
  bgColors?: string[]
  onMenuClick?: (value: string) => void
  onIconClick?: () => void
  openMenus?: any
  menuState?: boolean
  hideArrow?: boolean
}

export default function MultiLevelMenu({
  data,
  bgColors,
  onMenuClick,
  onIconClick,
  openMenus,
  menuState,
  fontSize,
  hideArrow,
}: MultiLevelMenuProps) {
  const [open, setOpen] = useState<any>([])

  useEffect(() => {
    if (openMenus) {
      setOpen(openMenus)
    }
  }, [openMenus])

  return (
    <ul className='w-full'>
      {data &&
        data.map((item) => (
          <MenuItem
            key={item.menuId}
            {...item}
            hideArrow={hideArrow}
            fontSize={fontSize}
            bgColors={bgColors}
            onIconClick={onIconClick}
            onMenuClick={onMenuClick}
            open={open}
            setOpen={setOpen}
            menuState={menuState}
          />
        ))}
    </ul>
  )
}
