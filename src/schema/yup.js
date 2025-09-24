import * as yup from "yup";
export const FormData = yup.object({
  username: yup.string().min(3).required("Please enter your name"),
  email: yup.string().email("Invalid Email").required("Please enter valid Email"),
  phone: yup
    .string()
    .matches(/^[0-9]{10}$/, "phone number must be 10 digits")
    .required("please enter number "),
  age: yup
    .number()
    .min(18, "Age must be atleast 18")
    .max(60, "Age must be less then 60")
    .required("Please Enter your Age"),
  message: yup.string().max(200, "Only 200 Characters"),
});
