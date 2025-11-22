import * as yup from 'yup'

export const loginSchema = yup.object({
  firstName: yup.string().required('نام الزامی است'),
  lastName: yup.string().required('نام خانوادگی الزامی است'),
  email: yup.string().email('فرمت ایمیل اشتباه است').required('ایمیل الزامی است'),
  defaultAvatar: yup.number().required(),
  password: yup
    .string()
    .required('رمز عبور الزامی است')
    .min(6, 'رمز عبور باید حداقل ۶ کاراکتر باشد'),
})
