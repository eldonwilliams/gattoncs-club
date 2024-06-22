import Link from "next/link";

export default async function Home() {

  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <div className="container flex flex-col items-center justify-center gap-12 px-4 py-16 ">
        <p>Hello Gatton Computer Science Members!</p>
        <p>This website is under <strong>heavy</strong> construction.</p>
        <p>
          If you would like to see the latest development build, pleae visit{" "}
          <Link href="https://beta.gattoncs.club" className="underline">here</Link>!  
        </p>
      </div>
    </main>
  );
}