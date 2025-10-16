import { addToast } from "@heroui/react";

export const toastSuccess = (message: string, title = "Success") => {
  addToast({ title, description: message, color: "success", timeout: 2500 });
};
export const toastError = (message: string, title = "Error") => {
  addToast({ title, description: message, color: "danger", timeout: 3000 });
};
