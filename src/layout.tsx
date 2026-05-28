import { AppSidebar } from "@/components/ui/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Outlet } from "react-router";

export default function Layout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="relative min-h-svh flex-1 overflow-hidden">
        <SidebarTrigger className="absolute left-2 top-2 z-10" />
        <Outlet />
      </main>
    </SidebarProvider>
  );
}
