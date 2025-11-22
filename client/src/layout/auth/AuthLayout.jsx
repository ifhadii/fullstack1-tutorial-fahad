import { Outlet } from "react-router-dom";
import AuthGuard from "./Auth.guard";
import Header from "./_components/Header";
import Footer from "./_components/Footer";

const AuthLayout = () => {
  return (
    <AuthGuard>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-md">
            <Outlet />
          </div>
        </main>
        <Footer />
      </div>
    </AuthGuard>
  );
};

export default AuthLayout;
