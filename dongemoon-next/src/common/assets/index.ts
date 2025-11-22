// Import light Icons Here
import lightEditIcon from './icons/light/edit-item.svg'
import lightDeleteIcon from './icons/light/delete-item.svg'
import lightHidePasswordIcon from './icons/light/hide-password.svg'
import lightShowPasswordIcon from './icons/light/show-password.svg'
import lightErrorCircleIcon from './icons/light/error-circle.svg'
import lightClearValueIcon from './icons/light/clear-value.svg'
import lightAddItemIcon from './icons/light/add-contained.svg'
import lightModalIcon from './icons/light/sms-notification.svg'
import lightArrowDownDisableIcon from './icons/light/arrow-down-disable.svg'
import lightArrowDownFailIcon from './icons/light/arrow-down-fail.svg'
import lightCloseSquare from './icons/light/close-square.svg'
import lightArrowDownIcon from './icons/light/arrow-down.svg'
import lightCalendarIcon from './icons/light/calendar.svg'

// Import dark Icons Here
import darkEditIcon from './icons/dark/edit-item.svg'
import darkDeleteIcon from './icons/dark/delete-item.svg'
import darkHidePasswordIcon from './icons/dark/hide-password.svg'
import darkShowPasswordIcon from './icons/dark/show-password.svg'
import darkErrorCircleIcon from './icons/dark/error-circle.svg'
import darkClearValueIcon from './icons/dark/clear-value.svg'
import darkAddItemIcon from './icons/dark/add-contained.svg'
import darkModalIcon from './icons/dark/sms-notification.svg'
import darkArrowDownDisableIcon from './icons/dark/arrow-down-disable.svg'
import darkArrowDownFailIcon from './icons/dark/arrow-down-fail.svg'
import darkCloseSquare from './icons/dark/close-square.svg'
import darkArrowDownIcon from './icons/dark/arrow-down.svg'
import darkCalendarIcon from './icons/dark/calendar.svg'

// types for icons
export type IconRecordType = Record<string, string>

// Export Icons
export const lightIconsMISC = {
  addItem: lightAddItemIcon,
  edit: lightEditIcon,
  delete: lightDeleteIcon,
  modal: lightModalIcon,
  hidePass: lightHidePasswordIcon,
  showPass: lightShowPasswordIcon,
  errorCircle: lightErrorCircleIcon,
  clearValue: lightClearValueIcon,
  arrowDown: lightArrowDownIcon,
  arrowDownFail: lightArrowDownFailIcon,
  arrowDownDisable: lightArrowDownDisableIcon,
  closeSquare: lightCloseSquare,
  calendar: lightCalendarIcon,
}

// Export Icons
export const darkIconsMISC: typeof lightIconsMISC = {
  addItem: darkAddItemIcon,
  edit: darkEditIcon,
  delete: darkDeleteIcon,
  modal: darkModalIcon,
  hidePass: darkHidePasswordIcon,
  showPass: darkShowPasswordIcon,
  errorCircle: darkErrorCircleIcon,
  clearValue: darkClearValueIcon,
  arrowDown: darkArrowDownIcon,
  arrowDownFail: darkArrowDownFailIcon,
  arrowDownDisable: darkArrowDownDisableIcon,
  closeSquare: darkCloseSquare,
  calendar: darkCalendarIcon,
}
