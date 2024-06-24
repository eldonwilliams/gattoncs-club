import Link from "next/link";

export default function Footer() {
    return (<>
        <div className="w-full p-6 border-t flex flex-row justify-center">
            <div className="flex flex-row gap-10 items-center justify-evenly text-gray-500 text-sm w-full max-w-[750px]">
                <div className="flex flex-col">
                    <Link href="/" className="hover:underline">Home</Link>
                    <Link href="/#about" className="hover:underline">About</Link>
                    <Link href="https://wku.edu/academy" className="hover:underline">Gatton Academy's Homepage</Link>

                    <p className="pt-2">This website is not affiliated with Gatton Academy or Western Kentucky University.</p>
                    <p>Eldon Williams © 2024</p>
                </div>
            </div>
        </div>
    </>);
}