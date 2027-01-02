import { Outlet } from "react-router-dom";
import MainSIder from "../common/MainSIder";
import { SidebarProvider } from "../ui/sidebar";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <SidebarProvider>
        <MainSIder />
      </SidebarProvider>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;