import { Metadata } from "next";
import React, { ReactNode } from "react";

import { cn } from "@/lib/utils";
import Footer from "@/modules/home/components/Footer";
import Header from "@/modules/home/components/Header";

export const metadata: Metadata = {
  title: "Vibe Code Editor – AI-Powered Coding with OlAMA",
  description:
    "Vibe Code Editor is a next-generation AI-powered code editor built with OlAMA. Write, debug, and explore code smarter and faster with an intuitive, modern, and professional developer experience.",
};

const HomeLayout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Header />
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black" />

      <main className="z-20 relative w-full pt-0">{children}</main>
      <Footer />
    </>
  );
};

export default HomeLayout;
