import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function CommonLayout() {
  return (
    <div className="container">
      <Header />
      <main className="min-h-[90vh]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
