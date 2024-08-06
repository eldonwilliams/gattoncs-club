import { ReactNode } from "react";
import Footer from "../_components/Footer";
import HomeNavbar from "../(layout)/_components/HomeNavbar";
import AuthenticatedView from "../_components/AuthenticatedView";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <AuthenticatedView>
      <>
        <HomeNavbar />
        {children}
        <Footer />
      </>
    </AuthenticatedView>
  );
}
