import { useLocation } from "react-router-dom";
import Banner from "./components/Banner";
import PhoneNav from "./components/Navbar/PhoneNav";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer";
import { cn } from "./utils/common";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const hideNav = location.pathname.startsWith("/store-management");

  return (
    <>
      <Banner
        link="/products"
        text="Get unlimited access to all products"
        className={cn(hideNav ? "hidden" : "")}
      />

      {!hideNav && (
        <>
          <div className="block lg:hidden">
            <PhoneNav />
          </div>
          <div className="hidden lg:block">
            <Navbar />
          </div>
        </>
      )}
      {children}
      <Footer className={cn(hideNav ? "hidden" : "")} />
    </>
  );
};

export default Layout;
