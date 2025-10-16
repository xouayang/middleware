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
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

const SignInComponent = ({ onClose, isOpen }: SignType) => {
  const [hidePassword, setHidePassword] = useState(false);
  const toglePassword = () => setHidePassword(!hidePassword);
  const handleSumit = (e: React.FormEvent<HTMLElement>) => {
    e.preventDefault();
  };
  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        isDismissable={false}
        hideCloseButton
      >
        <ModalContent>
          <ModalHeader className="bg-success text-white">Sign In</ModalHeader>
          <ModalBody>
            <Form id="signIn" onSubmit={handleSumit}>
              <Input
                label="Email"
                type="email"
                labelPlacement="outside"
                placeholder="Enter your email"
                required
                isRequired
              />
              <Input
                label="Password"
                type={hidePassword ? "text" : "password"}
                labelPlacement="outside"
                placeholder="Enter your password"
                required
                isRequired
                endContent={
                  <Button variant="light" isIconOnly onPress={toglePassword}>
                    {hidePassword ? <FiEyeOff /> : <FiEye />}
                  </Button>
                }
              />
            </Form>
          </ModalBody>
          <ModalFooter>
            <Button onPress={onClose}>Cancel</Button>
            <Button
              form="signIn"
              className="text-white"
              color="success"
              type="submit"
            >
              Sign In
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
};
export default SignInComponent;
