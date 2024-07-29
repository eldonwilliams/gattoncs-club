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
            <div className="hidden sm:flex flex-col justify-between sm:h-screen sm:w-1/2 bg-gray-50 dark:bg-gray-900 p-5">
                <div>
                    <p className="font-bold text-6xl">Hello, Welcome Back!</p>
                    <p className="pb-20 pt-4">If you do not have an account go <Link href="/flows/signup" className="italic hover:not-italic">here</Link> to get one.</p>
                    <p className="text-2xl font-bold pb-2 underline">Login to Access</p>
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
                    <p className="text-4xl font-bold text-center pb-16">Login</p>
                    <LoginForm />
                </div>
            </div>
        </SplitPage>
    );
}