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
    const { toast, } = useToast();

    function setIndex(v: string) {
        const params = new URLSearchParams(searchParams.toString())
        params.set("i", v);
        router.replace(`${pathname}?${params.toString()}`)
    }

    return (
        <SplitPage>
            <div className="hidden sm:flex flex-col justify-between sm:h-screen sm:w-1/2 bg-gray-50 dark:bg-gray-900 p-5">
                <div>
                    <p className="font-bold text-6xl">Welcome to Computer Science Club!</p>
                    <p className="pb-20 pt-4">If you already have an account go <Link href="/flows/login" className="italic hover:not-italic">here</Link> instead.</p>
                    <p className="text-2xl font-bold pb-2 underline">Register to Access</p>
                    <ul className="list-disc list-inside text-lg">
                        <li>Club Lessons and Materials</li>
                        <li>The Community Page</li>
                        <li>Share Projects and Source Code</li>
                        <li>...and much more!</li>
                    </ul>
                </div>
                <Button onClick={() => router.push("/")} variant="outline" className="max-w-min pl-2">
                    <ChevronLeft className="h-4 w-4" /> Back
                </Button>
            </div>
            <div className="h-screen sm:w-1/2 w-full flex flex-row justify-center">
                <div className="flex flex-col justify-center w-full sm:max-w-[350px] px-20 sm:px-4">
                    <p className="text-4xl font-bold text-center pb-16">Register</p>
                    {searchParams.get("i") === "0" && <RegisterForm
                        onSuccess={() => {
                            setIndex("1")
                        }}
                        onFailure={() => {
                            toast({
                                title: "Oops...",
                                description: "An error occurred whilst performing that action."
                            })
                        }}
                    />}
                    {searchParams.get("i") === "1" && <RegistrationChallenge
                        onSuccess={() => {
                            toast({
                                title: "Account Creation Successful!",
                                description: "You may login now."
                            });
                            router.push("/flows/login");  
                        }}
                        onError={() => {
                            toast({
                                title: "Oops...",
                                description: "An error occurred whilst performing that action.",
                            })
                        }}
                    />}
                </div>
            </div>
        </SplitPage>
    );
}