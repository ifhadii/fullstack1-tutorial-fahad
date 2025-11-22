import { Outlet } from "react-router-dom";
import MainGuard from "./Main.guard";
import Header from "./_components/Header";
import Sidebar from "./_components/Sidebar";

const MainLayout = () => {
  return (
    <MainGuard>
      <div className="min-h-screen bg-gray-950">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6 bg-gray-950">
            <Outlet />
          </main>
        </div>
      </div>
    </MainGuard>
  );
};

export default MainLayout;
