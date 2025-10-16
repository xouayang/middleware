"use client";
import React, { useEffect, useState } from "react";
import { Tabs, Tab, Card, CardBody } from "@heroui/react";
import LogInTab from "../components/LogInTab";
import SignUpTab from "../components/SignUpTab";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
export default function Login() {
  const [selected, setSelected] = useState("login");
  const { data: session, status } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (status === "authenticated" && session?.accessToken) {
      router.push("/admin");
    }
  }, [session, router]);
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg py-4">
        <CardBody className="overflow-hidden">
          <Tabs
            fullWidth
            aria-label="Tabs form"
            size="md"
            selectedKey={selected}
            onSelectionChange={(key) => setSelected(String(key))}
            color="primary"
            radius="full"
          >
            <Tab key="login" title="Login">
              <LogInTab setSelected={(key: string) => setSelected(key)} />
            </Tab>
            <Tab key="sign-up" title="Sign up">
              <SignUpTab setSelected={(key: string) => setSelected(key)} />
            </Tab>
          </Tabs>
        </CardBody>
      </Card>
    </div>
  );
}
