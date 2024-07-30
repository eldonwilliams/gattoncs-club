import { ReactNode } from "react";
import DashboardNavbar from "./_components/DashboardNavbar";
import Footer from "../_components/Footer";

export default function DashboardLayout({
  children,
}: {
  children?: ReactNode;
}) {
  return (
    <>
      <DashboardNavbar />
      {children}
      <Footer />
    </>
  );
}
