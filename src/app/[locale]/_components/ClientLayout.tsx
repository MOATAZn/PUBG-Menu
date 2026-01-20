"use client";

import Navbar from "./navbar";
import TodayOffers from "./Offers";
import MenuComponent from "./menu";
import Footer from "./Footer";

export default function ClientLayout() {
  return (
    <>
      <Navbar />
      <TodayOffers />
      <MenuComponent />
      <Footer />
    </>
  );
}
