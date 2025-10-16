import axios from "axios";
import { api } from "../lib/api";
import { getSession } from "next-auth/react";
export const queryUserData = async () => {
  try {
    const session = await getSession();
    const token = session?.accessToken;
    const response = await api.get("/user", {
      headers: {
        Authorization: `${process.env.NEXT_PUBLIC_API_SECRET_KEY} ${token}`,
      },
    });
    if (response.status === 200) {
      return response.data
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const msg = error.response?.data.message || error.message;
      throw new Error(msg);
    }
    throw new Error("Failed to fetch users");
  }
};
