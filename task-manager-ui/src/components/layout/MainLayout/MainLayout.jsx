import { Outlet } from "react-router-dom";
import Header from "@/components/layout/Header";

/* ════ ▶ MAIN LAYOUT ════ */

const MainLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
