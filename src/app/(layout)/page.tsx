import Link from "next/link";
import HomeNavbar from "./_components/HomeNavbar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Share, TvMinimalPlay, Hammer } from "lucide-react";
import Image from "next/image";
import DualInfo from "./_components/DualInfo";
import useUser from "~/hooks/useUser";

export default async function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-2">
      <div className="flex w-full max-w-[900px] flex-col items-center px-6">
        <p className="float-left w-full break-after-all pb-8 pt-4 text-2xl">
          Welcome,<br></br>
          <span className=" text-4xl font-extrabold">
            Gatton Computer Science Club
          </span>
          <span className="text-4xl">!</span>
        </p>
        <DualInfo>
          <div className="order-1 flex w-full flex-row justify-evenly self-center p-4 sm:order-none sm:w-max sm:flex-col sm:justify-normal sm:gap-4">
            <Share size={32} />
            <TvMinimalPlay size={32} />
            <Hammer size={32} />
          </div>
          <div className="flex flex-col pl-6">
            <p className="text-3xl font-bold sm:pb-2">What is this?</p>
            <p className="">
              This is a space Gatton&apos;s Computer Science Club members can...
            </p>
            <ul className="list-disc">
              <li>Share code and projects</li>
              <li>Catch up on meetings</li>
              <li>Access the content of projects</li>
            </ul>
          </div>
        </DualInfo>
        <div className="py-5"></div>
        <DualInfo>
          <div className="flex flex-col">
            <p className="text-3xl font-bold sm:pb-2">Ready?</p>
            <p className="hidden sm:block">
              Join us using the GroupMe QR code, or follow{" "}
              <Link
                href="https://groupme.com/join_group/100879026/LsJE1CBd"
                className="font-bold visited:text-blue-500 hover:underline"
              >
                this
              </Link>{" "}
              link.
            </p>
            <p className="block sm:hidden">
              Join us using the GroupMe QR code.
            </p>
          </div>
          <div>
            <Card className="w-max">
              <CardHeader>
                <CardTitle className="underline hover:no-underline sm:no-underline">
                  <Link href="https://groupme.com/join_group/100879026/LsJE1CBd">
                    GroupMe QR Code
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Image
                  src="/groupme.jpg"
                  className="rounded-lg"
                  alt="GroupMe QR Code"
                  width={200}
                  height={200}
                />
              </CardContent>
              <CardFooter>
                <p>Scan with your device.</p>
              </CardFooter>
            </Card>
          </div>
        </DualInfo>
        <p className="pt-10 opacity-75">
          This website is, obviously, under construction.
        </p>
      </div>
    </main>
  );
}
