"use client";

import { usePathname } from "next/navigation";
import Navbar from "../navbar/page";
import LogIn from "../login/page";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname === "/login") {
    return <LogIn />;
  }

  return <Navbar>{children}</Navbar>;
}
