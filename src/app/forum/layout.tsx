import type { ReactNode } from "react";
import Footer from "../_components/Footer";
import HomeNavbar from "../(layout)/_components/HomeNavbar";
import AuthenticatedView from "../_components/AuthenticatedView";

export default async function Layout({ children }: { children: ReactNode }) {
  return (
    <AuthenticatedView scope="preview.forum">
      <>
        <HomeNavbar />
        {children}
        <Footer />
      </>
    </AuthenticatedView>
  );
}
