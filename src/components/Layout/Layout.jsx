import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import MyNavbar from "../MyNavbar/MyNavbar";
import Footer from "../Footer/Footer";

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    const pageName = location.pathname === "/"
      ? "home"
      : location.pathname.replace("/", "").toLowerCase();

    document.title = pageName; 
  }, [location.pathname]);

  return (
    <div>
      <MyNavbar />
      <Outlet />
      <Footer />
    </div>
  );
}
