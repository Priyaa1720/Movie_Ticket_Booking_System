import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Layout = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />

      <main
        className={`flex-1 ${
          isHome ? "w-full p-0" : "max-w-7xl mx-auto p-4 w-full"
        }`}
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;