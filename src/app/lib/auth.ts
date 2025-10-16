import axios from "axios";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import jwt from "jsonwebtoken";
import { user } from "@heroui/react";
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "email", type: "text" },
        password: { label: "password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/user/signIn`,
            {
              email: credentials?.email,
              password: credentials?.password,
            },
            {
              headers: {
                "Content-Type": "application/json",
              },
              timeout: 3000,
            }
          );
          if (response.data.token && response.status === 200) {
            const decode = jwt.decode(response.data.token) as {
              USER_ID: string;
              USER_NAME: string;
              USER_EMAIL: string;
              USER_ROLE: string;
            };
            if (decode) {
              const user = {
                id: decode.USER_ID,
                name: decode.USER_NAME,
                email: decode.USER_EMAIL,
                role: decode.USER_ROLE,
                accessToken: response.data.token,
              };
              return user;
            }
          }
          throw new Error("No token received from server");
        } catch (error) {
          if (axios.isAxiosError(error)) {
            const msg = error.response?.data.message || error.message;
            throw new Error(msg);
          }
          throw new Error("An unexpected error occurred");
        }
      },
    }),
  ],
  pages: {
    signIn: "/login",
  },
  jwt: {
    secret: `${process.env.NEXTAUTH_SECRET}`,
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user && account) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
        token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (session?.user) {
        session.accessToken = token.accessToken;
        session.user = {
          id: token.id,
          name: token.name,
          email: token.email,
          role: token.role,
        };
      }
      // console.log(
      //   "Authorization header:",
      //   `${process.env.NEXT_PUBLIC_API_SECRET_KEY} ${session.accessToken}`
      // );
      return session;
    },
  },
};
