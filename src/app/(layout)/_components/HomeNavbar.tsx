import Navlink from "../../_components/Navlink";
import { Button } from "~/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ModeToggle } from "../../_components/ModeToggle";
import { CircuitBoard, LogIn, User, UserRoundPlus } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import useUser from "~/hooks/useUser";
import Logout from "./Logout";
import useAuthenticationScope from "~/hooks/useAuthenticationScope";

export default async function HomeNavbar() {
  const { authenticated } = await useUser();
  // const forumPreview = await useAuthenticationScope("preview.forum");
  const coursesPreview = await useAuthenticationScope("preview.courses");

  return (
    <>
      <div className="sticky top-0 flex w-full justify-center border-b p-4 backdrop-blur-md">
        <div className="flex w-full max-w-[900px] flex-row items-center">
          
          <div className="flex h-full w-max flex-grow flex-row items-center gap-4">
            <Image
              src="/favicon.png"
              alt="Gatton CS Logo"
              width="48"
              height="48"
            />
            <Navlink href="/#">Home</Navlink>
            <Navlink href="/#about">About</Navlink>
          </div>
          <div className="flex flex-row gap-2">
            {/* <div className="hidden sm:block">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">Search...</Button>
                </TooltipTrigger>
                <TooltipContent>Search this site</TooltipContent>
              </Tooltip>
            </div> */}
            {/* {authenticated && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/forum">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-10 w-10 sm:w-auto sm:py-2 sm:pl-3 sm:pr-4"
                    >
                      <CircuitBoard className="h-5 w-5 sm:mr-1 sm:h-4 sm:w-4" />{" "}
                      <p className="hidden sm:inline">Forum</p>
                    </Button>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Go to the forum</TooltipContent>
              </Tooltip>
            )} */}
            {/* {authenticated && forumPreview && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/dashboard">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-10 w-10 sm:w-auto sm:py-2 sm:pl-3 sm:pr-4"
                    >
                      <User className="h-5 w-5 sm:mr-1 sm:h-4 sm:w-4" />{" "}
                      <p className="hidden sm:inline">Dashboard</p>
                    </Button>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Go to your dashboard</TooltipContent>
              </Tooltip>
            )} */}
            {authenticated && coursesPreview && (
              <Tooltip>
              <TooltipTrigger asChild>
                <Link href="/courses">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 sm:w-auto sm:py-2 sm:pl-3 sm:pr-4"
                  >
                    <User className="h-5 w-5 sm:mr-1 sm:h-4 sm:w-4" />{" "}
                    <p className="hidden sm:inline">Courses</p>
                  </Button>
                </Link>
              </TooltipTrigger>
              <TooltipContent>Explore courses</TooltipContent>
            </Tooltip>
            )}
            {!authenticated && (
              <>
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
            )}
            {authenticated && <Logout />}
            <ModeToggle />
          </div>
        </div>
      </div>
    </>
  );
}
