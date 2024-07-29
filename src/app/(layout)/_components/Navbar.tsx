import Navlink from "./Navlink";
import { Button } from "~/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ModeToggle } from "./ModeToggle";
import { LogIn, User, UserRoundPlus } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/ui/tooltip";
import useUser from "~/hooks/useUser";
import Logout from "./Logout";

export default async function Navbar() {
  const { authenticated } = await useUser();

  return (
    <>
      <div className="sticky top-0 flex justify-center w-full backdrop-blur-md border-b p-4">
        <div className="flex items-center flex-row w-full max-w-[900px]">
          <div className="w-max flex flex-row gap-4 flex-grow h-full items-center">
            <Image src="/favicon.png" alt="Gatton CS Logo" width="48" height="48" />
            <Navlink href="/#">
              Home
            </Navlink>
            <Navlink href="/#about">
              About
            </Navlink>
          </div>
          <div className="flex flex-row gap-2">
            <div className="sm:block hidden">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">
                    Search...
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  Search this site
                </TooltipContent>
              </Tooltip>
            </div>
            {authenticated && <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="icon" className="sm:pl-3 h-10 w-10 sm:w-auto sm:pr-4 sm:py-2">
                  <User className="w-5 h-5 sm:h-4 sm:w-4 sm:mr-1" /> <p className="hidden sm:inline">Dashboard</p>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                Go to your dashboard
              </TooltipContent>
            </Tooltip>}
            {
              !authenticated && <>
                <Link href="/flows/signup">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button size="icon" variant="outline">
                        <UserRoundPlus />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Signup</p>
                    </TooltipContent>
                  </Tooltip>
                </Link>
                <Link href="/flows/login">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button size="icon" variant="outline">
                        <LogIn />
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Login</p>
                    </TooltipContent>
                  </Tooltip>
                </Link>
              </>
            }
            {
              authenticated && <Logout />
            }
            <ModeToggle />
          </div>
        </div>
      </div>
    </>
  );
}