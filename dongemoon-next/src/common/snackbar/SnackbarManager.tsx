import React from 'react'
import Snackbar from './Snackbar'
import { MiscTypography } from '../text'

type SnackbarManagerProps = {
  isOpen: boolean
  message: React.ReactNode
  type?: 'primary' | 'success' | 'error' | 'warning' | 'info' | 'default'
  position:
    | 'top-left'
    | 'top-right'
    | 'bottom-left'
    | 'bottom-right'
    | 'top-center'
    | 'bottom-center'
  duration?: number
  onClose: () => void
}

const SnackbarManager: React.FC<SnackbarManagerProps> = ({
  isOpen,
  message,
  position = 'bottom-center',
  type = 'default',
  duration = 2000,
  onClose,
}) => {
  if (!isOpen) return null

  return (
    <Snackbar position={position} type={type} duration={duration} onClose={onClose}>
      <MiscTypography variant='body'>{message}</MiscTypography>
    </Snackbar>
  )
}

export default SnackbarManager
