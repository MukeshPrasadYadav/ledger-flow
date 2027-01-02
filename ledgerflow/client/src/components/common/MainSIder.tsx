import React from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Lock,
  Radio,
  ShieldCheck,
  Settings,
  Server,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "../ui/sidebar";

export type LedgerRoute =
  | "accounts"
  | "ledger"
  | "holds"
  | "outbox"
  | "compliance"
  | "settings";

interface MainSiderProps {
  activeRoute?: LedgerRoute;
  onNavigate?: (route: LedgerRoute) => void;
  frozenCount?: number;
  pendingOutboxCount?: number;
}

const primaryNav: Array<{
  id: LedgerRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeKey?: "frozen" | "outbox";
}> = [
  { id: "accounts", label: "Accounts Overview", icon: LayoutDashboard },
  { id: "ledger", label: "Ledger & Posting", icon: ArrowLeftRight },
  { id: "holds", label: "Account Holds", icon: Lock, badgeKey: "frozen" },
  {
    id: "outbox",
    label: "Outbox Event Log",
    icon: Radio,
    badgeKey: "outbox",
  },
];

const governanceNav: Array<{
  id: LedgerRoute;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: "compliance", label: "Compliance & Rules", icon: ShieldCheck },
  { id: "settings", label: "Settings", icon: Settings },
];

export const MainSider = ({
  activeRoute = "accounts",
  onNavigate,
  frozenCount = 7,
  pendingOutboxCount = 0,
}: MainSiderProps) => {
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";

  const getBadge = (key?: "frozen" | "outbox") => {
    if (key === "frozen" && frozenCount > 0) return frozenCount;
    if (key === "outbox" && pendingOutboxCount > 0) return pendingOutboxCount;
    return null;
  };

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-slate-800 bg-[#101828] text-[#CBD5E1]"
      style={
        {
          "--sidebar": "#101828",
          "--sidebar-foreground": "#CBD5E1",
          "--sidebar-accent": "#1E293B",
          "--sidebar-accent-foreground": "#FFFFFF",
          "--sidebar-border": "#1E293B",
        } as React.CSSProperties
      }
    >
      <SidebarHeader className="px-4 py-4 group-data-[collapsible=icon]:px-2">
        <div className="flex items-center justify-between gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-sm font-bold text-white">
              LF
            </div>
            <div className="flex flex-col overflow-hidden group-data-[collapsible=icon]:hidden">
              <span className="truncate text-sm font-semibold tracking-tight text-white">
                LedgerFlow
              </span>
              <span className="truncate text-[11px] text-slate-400">
                Account Service
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleSidebar}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-[#1E293B] hover:text-white group-data-[collapsible=icon]:hidden"
          >
            <PanelLeftClose className="h-4 w-4" />
          </button>
        </div>

        {/* Centered expand button when collapsed */}
        {isCollapsed && (
          <button
            type="button"
            onClick={toggleSidebar}
            title="Expand sidebar"
            aria-label="Expand sidebar"
            className="mt-2 flex h-8 w-8 items-center justify-center self-center rounded-lg text-slate-400 transition-colors hover:bg-[#1E293B] hover:text-white"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </button>
        )}
      </SidebarHeader>

      <SidebarSeparator className="bg-slate-800" />

      <SidebarContent className="px-2 py-2 group-data-[collapsible=icon]:px-1">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] uppercase tracking-wider text-slate-500">
            Core Ledger
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {primaryNav.map((item) => {
                const Icon = item.icon;
                const isActive = activeRoute === item.id;
                const badge = getBadge(item.badgeKey);

                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.label}
                      onClick={() => onNavigate?.(item.id)}
                      className="rounded-lg text-[#CBD5E1] hover:bg-[#1E293B] hover:text-white data-[active=true]:bg-[#2563EB] data-[active=true]:text-white"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                    {badge !== null && (
                      <SidebarMenuBadge className="bg-slate-800 text-slate-200 group-data-[collapsible=icon]:hidden">
                        {badge}
                      </SidebarMenuBadge>
                    )}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-2">
          <SidebarGroupLabel className="text-[11px] uppercase tracking-wider text-slate-500">
            System
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {governanceNav.map((item) => {
                const Icon = item.icon;
                const isActive = activeRoute === item.id;

                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={isActive}
                      tooltip={item.label}
                      onClick={() => onNavigate?.(item.id)}
                      className="rounded-lg text-[#CBD5E1] hover:bg-[#1E293B] hover:text-white data-[active=true]:bg-[#2563EB] data-[active=true]:text-white"
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator className="bg-slate-800" />

      <SidebarFooter className="p-3 group-data-[collapsible=icon]:p-2">
        <div className="flex items-center gap-2.5 rounded-lg bg-[#1E293B]/70 px-2.5 py-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <Server className="h-4 w-4 shrink-0 text-emerald-400" />
          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-xs font-medium text-white">
              Eureka Connected
            </p>
            <p className="truncate text-[11px] text-slate-400">
              account-service · v1
            </p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default MainSider;
