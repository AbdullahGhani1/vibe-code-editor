import { Metadata } from "next";
import React, { ReactNode } from "react";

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
      <main className="z-20 relative w-full pt-0">{children}</main>
      <Footer />
    </>
  );
};

export default HomeLayout;
