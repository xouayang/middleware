import axios from "axios";
import { FormState, SignUpFormSchema } from "../lib/definitions";
export const SignUp = async (_: FormState, formData: FormData) => {
  const values = {
    name: (formData.get("name") as string )|| "",
    email: (formData.get("email") as string) || "",
    password: (formData.get("password") as string) || "",
  };
  const validateFiled = SignUpFormSchema.safeParse(values);
  if (!validateFiled.success) {
    const fieldErrors = validateFiled.error.flatten().fieldErrors;
    const errors = Object.fromEntries(
      Object.entries(fieldErrors).map(([key, val]) => [
        key,
        val ? " • " + val.join(" \n• ") : undefined,
      ])
    );
    return { errors, values };
  }
  const response = await axios.post(
    `${process.env.NEXT_PUBLIC_API_URL}/user`,
    values
  );
  if (response.status === 201) {
    return { values, success: true, message: response?.data.message };
  } else {
    return { values, success: false, message: response?.data.message };
  }
};
