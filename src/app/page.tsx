import Link from "next/link";
import Navbar from "./_components/Navbar";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "~/components/ui/card";
import { Share, TvMinimalPlay, Hammer } from "lucide-react";
import Image from "next/image";
import DualInfo from "./_components/DualInfo";

export default async function Home() {

  return (
    <main className="flex gap-2 min-h-screen flex-col items-center">
      <div className="w-full max-w-[900px] flex flex-col items-center px-6">
        <p className="text-2xl float-left break-after-all pb-8 w-full">
          Welcome,<br></br><span className=" font-extrabold text-4xl">Gatton Computer Science Club</span><span className="text-4xl">!</span>
        </p>
        {/* <p className="text-lg font-medium pb-2 w-full">What is this?</p>
        <p className="pb-12">
          This website hosts content for Gatton Academy's Computer Science Club. It is a place for members to share code, projects, and anything else. Additionally, this site will host content covered in the meetings so members who miss one will be able to get caught up. Content will unlock as we work through projects, but will stay available forever after that.
        </p> */}
        <DualInfo>
          <div className="w-full sm:w-max p-4 order-1 sm:order-none flex flex-row sm:flex-col justify-evenly sm:justify-normal sm:gap-4 self-center">
            <Share size={32} />
            <TvMinimalPlay size={32} />
            <Hammer size={32} />
          </div>
          <div className="pl-6 flex flex-col">
            <p className="text-3xl font-bold sm:pb-2">What is this?</p>
            <p className="">This is a space Gatton&apos;s Computer Science Club members can...</p>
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
            <p className="hidden sm:block">Join us using the GroupMe QR code, or follow <Link href="https://groupme.com/join_group/100879026/LsJE1CBd" className="hover:underline font-bold visited:text-blue-500">this</Link> link.</p>
            <p className="block sm:hidden">Join us using the GroupMe QR code.</p>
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
                <Image src="https://github.com/eldonwilliams/gattoncs-club/blob/main/public/content/groupme.JPG?raw=true" className="rounded-lg" alt="GroupMe QR Code" width={200} height={200} />
              </CardContent>
              <CardFooter>
                <p>Scan with your device.</p>
              </CardFooter>
            </Card>
          </div>
        </DualInfo>
        <p className="opacity-75 pt-10">This website is, obviously, under construction.</p>
      </div>
    </main>
  );
}