import useUser from "~/hooks/useUser";
import { ModeToggle } from "~/app/_components/ModeToggle";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import { Button } from "~/components/ui/button";
import Link from "next/link";
import { Home } from "lucide-react";

export default async function DashboardNavbar() {
  const { user } = await useUser();

  return (
    <>
      <div className="sticky top-0 flex w-full justify-center border-b p-4 backdrop-blur-md">
        <div className="flex w-full max-w-[900px] flex-row items-center">
          <div className="flex h-full w-max flex-grow flex-row items-center gap-4">
            {/* Left side items */}
            <p>
              Hello,&nbsp;
              <span className="font-bold">{user?.username}</span>!
            </p>
          </div>
          <div className="flex flex-row gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/">
                  <Button size="icon" className="md:px-3 md:py-2 md:w-auto" variant="outline">
                    <Home className="h-5 w-5 md:mr-1" />
                    <span className="md:inline hidden">Home</span>
                  </Button>
                </Link>
              </TooltipTrigger>
              <TooltipContent>Homepage</TooltipContent>
            </Tooltip>
            <ModeToggle />
          </div>
        </div>
      </div>
    </>
  );
}
