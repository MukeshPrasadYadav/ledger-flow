import MainSider from "../../components/common/MainSIder";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "../../components/ui/sidebar";


export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <MainSider />
      <SidebarInset className="bg-[#F8FAFC]">
        <header className="flex h-14 items-center gap-3 border-b border-[#E2E8F0] bg-white px-4">
          <SidebarTrigger />
          <span className="text-sm font-medium text-[#0F172A]">
            LedgerFlow
          </span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
