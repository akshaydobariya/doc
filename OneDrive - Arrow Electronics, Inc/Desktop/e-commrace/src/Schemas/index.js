import * as yup from "yup";
export const signUpSchemas = yup.object({
  firstName: yup
    .string()
    .min(4)
    .max(10)
    .required("Please Enter Your First Name"),
  lastName: yup.string().min(4).max(10).required("Please Enter Your Last Name"),
  email: yup.string().email().required("please Enter a email"),
  password: yup.string().min(6).required("please a Enter a password"),
});
