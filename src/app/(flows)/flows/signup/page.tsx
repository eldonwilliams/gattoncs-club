"use client";

import Link from "next/link";
import SplitPage from "../_components/SplitPage";
import { Button } from "~/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import RegisterForm from "./_components/RegisterForm";
import RegistrationChallenge from "./_components/RegistrationChallenge";
import { useToast } from "~/components/ui/use-toast";

export default function SignupPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { toast } = useToast();

  function setIndex(v: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("i", v);
    router.replace(`${pathname}?${params.toString()}`);
  }

  return (
    <SplitPage>
      <div className="hidden flex-col justify-between bg-gray-50 p-5 dark:bg-gray-900 sm:flex sm:h-screen sm:w-1/2">
        <div>
          <p className="text-6xl font-bold">
            Welcome to Computer Science Club!
          </p>
          <p className="pb-20 pt-4">
            If you already have an account go{" "}
            <Link
              href="/flows/login"
              className="italic hover:not-italic"
            >
              here
            </Link>{" "}
            instead.
          </p>
          <p className="pb-2 text-2xl font-bold underline">
            Register to Access
          </p>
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
          <p className="pb-16 text-center text-4xl font-bold">Register</p>
          {(searchParams.get("i") === "0" || !searchParams.has("i")) && (
            <RegisterForm
              onSuccess={() => {
                setIndex("1");
              }}
              onFailure={() => {
                toast({
                  title: "Oops...",
                  description:
                    "An error occurred whilst performing that action.",
                });
              }}
            />
          )}
          {searchParams.get("i") === "1" && (
            <RegistrationChallenge
              onSuccess={() => {
                toast({
                  title: "Account Creation Successful!",
                  description: "You may login now.",
                });
                router.push("/flows/login");
              }}
              onError={() => {
                toast({
                  title: "Oops...",
                  description:
                    "An error occurred whilst performing that action.",
                });
              }}
            />
          )}
        </div>
      </div>
    </SplitPage>
  );
}
