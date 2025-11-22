/* eslint-disable @typescript-eslint/no-explicit-any */
import clsx from 'clsx'
import { useRouter } from 'next/navigation'
import { Collapse } from '../collapse'
import { ImageRender } from '../imageRender'
import { MiscTypography } from '../text'
import { MultiLevelMenuProps } from './MultiLevelMenu'

export interface MenuItemProps {
  children?: MultiLevelMenuProps['data']
  level: number
  icon?: any
  name?: string
  url?: string
  roles?: string[]
  menuId: number | null
  menuName?: string | null
  parentId?: number | null
  allChildrenAssign?: boolean
  fontSize?: number
  hideArrow?: boolean
  bgColors?: string[]
  onMenuClick?: (value: any) => void
  onIconClick?: () => void
  menuState?: boolean
  open?: any
  setOpen?: any
}

export default function MenuItem({
  menuName,
  children,
  level,
  onMenuClick,
  onIconClick,
  icon,
  url,
  bgColors,
  menuState,
  fontSize = 15,
  hideArrow = false,
  menuId,
  open,
  setOpen,
}: MenuItemProps) {
  const router = useRouter()
  const MenuClick = (menuId: any, level: any) => {
    const finded = open?.find((el: any) => el.id === menuId && el.level === level)
    if (!finded) {
      const filtered = open?.filter((el: any) => el.level !== level)
      setOpen([...filtered, { id: menuId, level }])
    } else {
      const filtered = open?.filter((el: any) => el.level !== level)
      setOpen(filtered)
    }
  }

  const padding = ['pr-[0px]', 'pr-[10px]', 'pr-[20px]', 'pr-[30px]']

  return (
    <>
      <li
        className={clsx(
          'flex items-center justify-between w-full cursor-pointer px-2 py-2 transition',
          bgColors?.[level - 1] || 'bg-white',
        )}
        onClick={() => {
          if (!menuState) return
          if (children?.length) {
            MenuClick(menuId, level)
          } else {
            router.push(url || '/notFound')
            onMenuClick?.(menuName)
          }
        }}
      >
        <div className='flex items-center'>
          {icon && (
            <span
              className='w-[24px] h-[24px]'
              onClick={(e) => {
                e.stopPropagation()
                if (menuState) {
                  return
                } else {
                  if (onIconClick) {
                    onIconClick()
                  }
                }
              }}
            >
              {icon}
            </span>
          )}
          <MiscTypography
            className={clsx('transition-opacity mx-2 whitespace-nowrap', padding[level - 1])}
          >
            {menuName}
          </MiscTypography>
        </div>
        {!hideArrow && children?.length ? (
          <ImageRender
            name={'arrowDown'}
            className={clsx('transition-transform duration-300', {
              'rotate-180':
                open?.filter((element: any) => element.level === level)[0]?.id === menuId &&
                open?.filter((element: any) => element.level === level)[0]?.level === level,
            })}
          />
        ) : null}
      </li>

      {children && children.length > 0 && (
        <Collapse
          open={
            open?.filter((element: any) => element.level === level)[0]?.id === menuId &&
            open?.filter((element: any) => element.level === level)[0]?.level === level
          }
        >
          <ul style={{ width: '100%' }}>
            {children.map((child, index) => (
              <MenuItem
                key={index}
                {...child}
                level={level + 1}
                open={open}
                setOpen={setOpen}
                fontSize={fontSize}
                bgColors={bgColors}
                hideArrow={hideArrow}
                menuState={menuState}
                onIconClick={onIconClick}
                onMenuClick={() => {
                  onMenuClick?.(menuName)
                }}
              />
            ))}
          </ul>
        </Collapse>
      )}
    </>
  )
}
