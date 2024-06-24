import { Input } from "~/components/ui/input";
import Navlink from "./Navlink";
import { Button } from "~/components/ui/button";
import Image from "next/image";

export default function Navbar() {
  return (
    <>
      <div className="sticky top-0 flex justify-center w-full backdrop-blur-md border-b p-4">
        <div className="flex items-center flex-row w-full max-w-[900px]">
        <div className="w-max flex flex-row gap-4 flex-grow h-full items-center">
          <Image src="/favicon.png" alt="Gatton CS Logo" width="56" height="56" />
          <Navlink href="/#">
            Home
          </Navlink>
          <Navlink href="/#about">
            About
          </Navlink>
          {/* <Navlink href="/#about">
            ...
          </Navlink>
          <Navlink href="/#about">
            ...
          </Navlink> */}
        </div>
        <div className="hidden sm:block">
          <Button variant="outline">
            Search...
          </Button>
        </div>
        </div>
      </div>
    </>
  );
}