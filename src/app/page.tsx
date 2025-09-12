import { Button } from "@/components/ui/button";
import UserButton from "@/modules/components/UserButton";

export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <Button className="cursor-pointer">Get Started</Button>
      <UserButton />
    </div>
  );
}
