import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar and Navbar will go here */}

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;