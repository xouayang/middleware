"use client";
import {
  Button,
  Form,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/react";
import { SignType } from "../types/type";
import { useActionState, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { SignUp } from "../utils/actions";

const SignUpComponent = ({ onClose, isOpen }: SignType) => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePassword = () => setShowPassword(!showPassword);
  // const [signUpInfo, setSignUpInfo] = useState<SignUpType>({
  //   name: "",
  //   email: "",
  //   password: "",
  // });
  // const handleSubmit = async (e: React.FormEvent<HTMLElement>) => {
  //   e.preventDefault();
  //   const formData = new FormData();
  //   formData.append("name", signUpInfo.name);
  //   formData.append("email", signUpInfo.email);
  //   formData.append("password", signUpInfo.password);
  //   try {
  //     // const response = await SignUp(formData)
  //     // console.log("Components:::",response)
  //   } catch (error) {}
  // };
  const [state, actions, pending] = useActionState(SignUp,undefined);
  console.log(state?.errors)
  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        isDismissable={false}
        hideCloseButton
      >
        <ModalContent>
          <ModalHeader className="bg-success text-white">Sign Up</ModalHeader>
          <ModalBody>
            <Form id="signUp" action={actions}>
              <Input
                variant="bordered"
                label="Name"
                labelPlacement="outside"
                placeholder="Enter your name"
                type="text"
                name="name"
                id="name"
                required
                isRequired
                defaultValue={state?.values.name}
                errorMessage={state?.errors?.name}
              />
              {/* {state?.errors.name} */}
              <Input
                variant="bordered"
                label="Email"
                labelPlacement="outside"
                placeholder="Enter your email"
                type="email"
                name="email"
                id="email"
                required
                isRequired
                defaultValue={state?.values.email}
                errorMessage={state?.errors?.email?.[0]}
              />
              {state?.errors.email}
              <Input
                type={showPassword ? "text" : "password"}
                variant="bordered"
                label="Password"
                name="password"
                id="password"
                labelPlacement="outside"
                placeholder="Enter your password"
                required
                isRequired
                endContent={
                  <Button isIconOnly variant="light" onPress={togglePassword}>
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </Button>
                }
                defaultValue={state?.values.password}
              />

              {state?.errors.password && <p>{state.errors.password}</p>}
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button onPress={onClose}>Cancel</Button>
            <Button
              form="signUp"
              type="submit"
              color="success"
              className="text-white"
              isLoading={pending}
              disabled={pending}
            >
              sign up
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
export default SignUpComponent;
