"use client";
import { Accordion, AccordionItem, Listbox, ListboxItem } from "@heroui/react";
import Image from "next/image";
import { FaAngleUp } from "react-icons/fa";

export default function Home() {
  const itemClasses = {
    base: "py-0 w-full",
    title: "font-normal text-medium",
    trigger:
      "px-2 py-0 data-[hover=true]:bg-default-100 rounded-lg h-14 flex items-center",
    indicator: "text-medium",
    content: "text-small px-2",
  };
  return (
 <>
      <Accordion
        itemClasses={itemClasses}
        showDivider={false}
        selectionMode="multiple"
        // className="p-2 flex flex-col gap-1 w-full max-w-[300px]"
        defaultExpandedKeys={["dashboard"]}
        fullWidth
      >
        <AccordionItem title="Dashboard" indicator={<FaAngleUp />}>
          <Listbox
            aria-label="Dashboard submenu"
            selectionMode="single"
            color="primary"
          >
            <ListboxItem key="/ecommerce" href="/ecommerce">
              Ecommerce
            </ListboxItem>
            <ListboxItem key="/analytics" href="/analytics">
              Analytics
            </ListboxItem>
            <ListboxItem key="/marketing" href="/marketing">
              Marketing
            </ListboxItem>
            <ListboxItem key="/crm" href="/crm">
              CRM
            </ListboxItem>
            <ListboxItem key="/stocks" href="/stocks">
              Stocks
            </ListboxItem>
          </Listbox>
        </AccordionItem>
      </Accordion>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </>
  );
}
