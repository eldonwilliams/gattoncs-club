import HomeNavbar from "./_components/HomeNavbar";
import Footer from "../_components/Footer";

export const metadata = {
  title: "Computer Science Club",
  description: "Gatton Computer Science Club Homepage",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HomeNavbar />
      {children}
      <Footer />
    </>
  );
}
