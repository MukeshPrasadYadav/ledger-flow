import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, Search } from "lucide-react";
import MainSidebar, { type LedgerRoute } from "../common/MainSidebar";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "../ui/sidebar";

const AppLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathSegment = location.pathname.split("/")[1];
  const activeRoute = (
    location.pathname === "/" ||
    location.pathname === "/dashboard" ||
    pathSegment === "accounts"
      ? "accounts"
      : pathSegment
  ) as LedgerRoute;

  return (
    <SidebarProvider defaultOpen>
      <MainSidebar
        activeRoute={activeRoute}
        onNavigate={(route) =>
          navigate(route === "accounts" ? "/dashboard" : `/${route}`)
        }
      />
      <SidebarInset className="min-h-svh bg-[#F8FAFC]">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="-ml-2 text-slate-600" />
            <div className="relative hidden sm:block">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                aria-label="Search"
                placeholder="Search accounts or transactions"
                className="h-9 w-72 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
            >
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
            </button>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-slate-100"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
                MP
              </div>
              <div className="hidden text-left md:block">
                <p className="text-xs font-semibold text-slate-900">Mukesh P.</p>
                <p className="text-[11px] text-slate-500">Administrator</p>
              </div>
              <ChevronDown size={14} className="hidden text-slate-400 md:block" />
            </button>
          </div>
        </header>
        <main className="min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default AppLayout;