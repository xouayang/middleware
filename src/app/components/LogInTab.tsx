"use client";
import { Button, Input, Link } from "@heroui/react";
import { signInType, signUp_In_TypeProps } from "../types/type";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { toastError, toastSuccess } from "../utils/toast";
const LogInTab = ({ setSelected }: signUp_In_TypeProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const togglePassword = () => setShowPassword(!showPassword);
  const [formLogin, setoFrmLogin] = useState<signInType>({
    email: "",
    password: "",
  });
  const handleLogIn = async (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await signIn("credentials", {
        email: formLogin.email,
        password: formLogin.password,
        redirect: false,
      });
      if (result?.ok) {
        toastSuccess("Success");
      } else {
        if (result?.error) {
          toastError(result?.error);
        }
      }
    } catch (error) {
      toastError("Server Error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <form className="flex flex-col gap-4" onSubmit={handleLogIn}>
      <Input
        isRequired
        label="email"
        placeholder="Enter your email"
        type="email"
        validate={(value) => {
          if (!value) {
            return "email is required";
          }
        }}
        value={formLogin.email}
        onChange={(e) => setoFrmLogin({ ...formLogin, email: e.target.value })}
      />
      <Input
        isRequired
        label="password"
        placeholder="Enter your password"
        type={showPassword ? "text" : "password"}
        validate={(value) => {
          if (!value) {
            return "password is required";
          }
        }}
        endContent={
          <Button onPress={togglePassword} variant="light" isIconOnly>
            {showPassword ? (
              <FiEyeOff className="text-xl text-default-500 pointer-events-none mt-2" />
            ) : (
              <FiEye className="text-xl text-default-500 pointer-events-none mt-2" />
            )}
          </Button>
        }
        value={formLogin.password}
        onChange={(e) =>
          setoFrmLogin({ ...formLogin, password: e.target.value })
        }
      />
      <p className="text-end text-small">
        <Link size="sm">Forgot Password</Link>
      </p>
      <Button
        isDisabled={loading}
        isLoading={loading}
        fullWidth
        color="primary"
        type="submit"
      >
        Login
      </Button>
      <p className="text-end text-small mt-2">
        Need to create an account?
        <Link size="sm" onClick={() => setSelected("sign-up")}>
          Sign up
        </Link>
      </p>
    </form>
  );
};
export default LogInTab;
