import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

export default function AccountLayout() {
  return (
    <div className="container">
      <Header />
      <main className="min-h-[80vh]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
