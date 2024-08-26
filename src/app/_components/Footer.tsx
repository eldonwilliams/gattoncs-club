import Link from "next/link";

export default function Footer() {
  return (
    <>
      <div className="flex w-full flex-row justify-center border-t p-6">
        <div className="flex w-full max-w-[750px] flex-row items-center justify-evenly gap-10 text-sm text-gray-500">
          <div className="flex flex-col">
            <Link
              href="/"
              className="hover:underline"
            >
              Home
            </Link>
            <Link
              href="/#about"
              className="hover:underline"
            >
              About
            </Link>
            <Link
              href="https://wku.edu/academy"
              className="hover:underline"
            >
              Gatton Academy Homepage
            </Link>

            <p className="pt-2">
              This website is not affiliated with Gatton Academy or Western
              Kentucky University.
            </p>
            <p>Eldon Williams © 2024</p>
          </div>
        </div>
      </div>
    </>
  );
}
