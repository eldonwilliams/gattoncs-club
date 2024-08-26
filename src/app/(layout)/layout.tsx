import HomeNavbar from "./_components/HomeNavbar";
import Footer from "../_components/Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HomeNavbar />
      {children}
      <Footer />
    </>
  );
}
