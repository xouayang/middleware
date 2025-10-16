import { Button, Input, Link } from "@heroui/react";
import { useActionState, useEffect, useState } from "react";
import { toastError, toastSuccess } from "../utils/toast";
import { signUp_In_TypeProps, SignUpType } from "../types/type";
import { SignUpFormSchema } from "../lib/definitions";
import { SignUp } from "../utils/actions";
import { FiEye, FiEyeOff } from "react-icons/fi";

const SignUpTab = ({ setSelected }: signUp_In_TypeProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [state, actions, pending] = useActionState(SignUp, undefined);
  const togglePassword = () => setShowPassword(!showPassword);
  const [formValues, setFormValues] = useState<SignUpType>({
    name: "",
    email: "",
    password: "",
  });
  const [localErrors, setLocalErrors] = useState<{
    name?: string[];
    email?: string[];
    password?: string[];
  }>({});
  const [serverErrors, setServerErrors] = useState<typeof localErrors>({});

  const handleChange = (field: keyof SignUpType, value: string) => {
    const newValues = { ...formValues, [field]: value };
    setFormValues(newValues);
    const fieldSchema = SignUpFormSchema.shape[field];
    const result = fieldSchema.safeParse(value);

    setLocalErrors((prev) => ({
      ...prev,
      [field]: result.success
        ? undefined
        : result.error.format()?._errors || ["Invalid value"],
    }));
  };
  useEffect(() => {
    if (state?.success === true) {
      toastSuccess(state?.message);
      setFormValues({ name: "", email: "", password: "" });
      setSelected("login");
    } else if (state?.success === false) {
      toastError(state?.message);
    }

    if (state?.errors) {
      setServerErrors(state.errors);
    }
  }, [state]);

  const mergedErrors = {
    name: localErrors.name ?? serverErrors.name,
    email: localErrors.email ?? serverErrors.email,
    password: localErrors.password ?? serverErrors.password,
  };
  return (
    <form action={actions} className="flex flex-col gap-4">
      <Input
        isRequired
        label="Name"
        placeholder="Enter your name"
        name="name"
        value={formValues.name}
        onChange={(e) => handleChange("name", e.target.value)}
        isInvalid={!!mergedErrors.name}
        errorMessage={mergedErrors.name?.join("\n")}
      />
      <Input
        isRequired
        label="Email"
        name="email"
        placeholder="Enter your email"
        value={formValues.email}
        onChange={(e) => handleChange("email", e.target.value)}
        isInvalid={!!mergedErrors.email}
        errorMessage={mergedErrors.email?.join("\n")}
      />
      <Input
        isRequired
        label="Password"
        name="password"
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        value={formValues.password}
        onChange={(e) => handleChange("password", e.target.value)}
        isInvalid={!!mergedErrors.password}
        errorMessage={
          mergedErrors?.password ? (
            <span className="whitespace-pre-line">
              {mergedErrors?.password.map((msg) => `• ${msg}`).join("\n")}
            </span>
          ) : undefined
        }
        endContent={
          <Button variant="light" isIconOnly onPress={togglePassword}>
            {showPassword ? (
              <FiEyeOff className="text-xl text-default-500 pointer-events-none mt-2" />
            ) : (
              <FiEye className="text-xl text-default-500 pointer-events-none mt-2" />
            )}
          </Button>
        }
      />
      <p className="text-end text-small">
        Already have an account?{" "}
        <Link size="sm" onPress={() => setSelected("login")}>
          Login
        </Link>
      </p>
      <Button
        isLoading={pending}
        isDisabled={pending}
        fullWidth
        color="primary"
        type="submit"
      >
        Sign up
      </Button>
    </form>
  );
};
export default SignUpTab;
