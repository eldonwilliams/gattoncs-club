import Link from "next/link";
import SplitPage from "../_components/SplitPage";

export default function LoginPage() {
    return (
        <SplitPage>
            <div className="h-screen w-1/2 bg-gray-50 dark:bg-gray-900 p-5">
                <p className="font-bold text-6xl">Hello, Welcome Back!</p>
                <p className="text-">If you do not have an account go <Link href="/flows/signup" className="italic hover:not-italic">here</Link> to get one.</p>
            </div>
            <div className="h-screen w-1/2">
                <p>Login Flow</p>
            </div>
        </SplitPage>
    );
}