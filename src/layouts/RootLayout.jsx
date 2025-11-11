import React from "react";
import { Outlet } from "react-router";
import Navbar from "./../component/Navbar/Navbar";

const RootLayout = () => {
  return (
    <div>
      <Navbar />
      <main className=" max-w-7xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default RootLayout;
