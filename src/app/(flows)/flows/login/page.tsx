"use client";

import Link from "next/link";
import SplitPage from "../_components/SplitPage";
import LoginForm from "./_components/LoginForm";
import { Button } from "~/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <SplitPage>
      <div className="hidden flex-col justify-between bg-gray-50 p-5 dark:bg-gray-900 sm:flex sm:h-screen sm:w-1/2">
        <div>
          <p className="text-6xl font-bold">Hello, Welcome Back!</p>
          <p className="pb-20 pt-4">
            If you do not have an account go{" "}
            <Link
              href="/flows/signup"
              className="italic hover:not-italic"
            >
              here
            </Link>{" "}
            to get one.
          </p>
          <p className="pb-2 text-2xl font-bold underline">Login to Access</p>
          <ul className="list-inside list-disc text-lg">
            <li>Club Lessons and Materials</li>
            <li>The Community Page</li>
            <li>Share Projects and Source Code</li>
            <li>...and much more!</li>
          </ul>
        </div>
        <Button
          onClick={() => router.push("/")}
          variant="outline"
          className="max-w-min pl-2"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </Button>
      </div>
      <div className="flex h-screen w-full flex-row justify-center sm:w-1/2">
        <div className="flex w-full flex-col justify-center px-20 sm:max-w-[350px] sm:px-4">
          <p className="pb-16 text-center text-4xl font-bold">Login</p>
          <LoginForm />
        </div>
      </div>
    </SplitPage>
  );
}
