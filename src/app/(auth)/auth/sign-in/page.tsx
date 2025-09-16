import Image from "next/image";
import React from "react";

import SignInFormClient from "@/modules/auth/components/SignInFormClient";

const Page = () => {
  return (
    <>
      <Image
        src={"/images/login.svg"}
        alt=""
        height={300}
        width={300}
        className="m-6 object-cover"
      />
      <SignInFormClient />
    </>
  );
};

export default Page;
