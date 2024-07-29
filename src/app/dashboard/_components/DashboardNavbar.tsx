import { Button } from "~/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { LogIn, User, UserRoundPlus } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import useUser from "~/hooks/useUser";
import { ModeToggle } from "~/app/_components/ModeToggle";

export default async function DashboardNavbar() {
  const { authenticated } = await useUser();

  return (
    <>
      <div className="sticky top-0 flex w-full justify-center border-b p-4 backdrop-blur-md">
        <div className="flex w-full max-w-[900px] flex-row items-center">
          <div className="flex h-full w-max flex-grow flex-row items-center gap-4">
            {/* Left side items */}
          </div>
          <div className="flex flex-row gap-2">
            <ModeToggle />
          </div>
        </div>
      </div>
    </>
  );
}
