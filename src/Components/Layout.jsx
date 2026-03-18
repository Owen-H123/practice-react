import Footer from "./SubComponets/Footer";
import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div
      className="text-white min-vh-100"
      style={{ backgroundColor: "#060608", margin: 0, padding: 0, overflowX: "hidden" }}
    >
      <Outlet />
      <Footer />
    </div>
  );
}