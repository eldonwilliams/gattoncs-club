import DashboardNavbar from "./_components/DashboardNavbar";
import Footer from "../_components/Footer";
import AuthenticatedView from "../_components/AuthenticatedView";

export default function DashboardLayout({
  children,
}: {
  children?: JSX.Element;
}) {
  return (
    <AuthenticatedView>
      <>
        <DashboardNavbar />
        {children}
        <Footer />
      </>
    </AuthenticatedView>
  );
}
