import { Label } from "@/components/ui/label";
import { File, FolderOpen, House, LogIn, Moon, Sun } from "lucide-react";
import { Link } from "react-router";
import { useTheme } from "../ui/theme-provider";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "./sidebar";
export function AppSidebar() {
  const { theme, setTheme } = useTheme();
  return (
    <Sidebar>
      <SidebarHeader>
        <Label className="text-2xl">FlowChart Builder</Label>
        <Label className="">By M. Radwan and A. Alkudsi</Label>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuBadge>
              <House size={20} />
            </SidebarMenuBadge>
            <SidebarMenuButton asChild>
              <Link to="/">Home</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuBadge>
              <File size={20} />
            </SidebarMenuBadge>
            <SidebarMenuButton asChild>
              <Link to="/workspace">Create New</Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuBadge>
              <FolderOpen size={20} />
            </SidebarMenuBadge>
            <SidebarMenuButton>Open New File</SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuBadge>
              <LogIn size={20} />
            </SidebarMenuBadge>
            <SidebarMenuButton>Login</SidebarMenuButton>
          </SidebarMenuItem>

          <SidebarMenuItem>
            <SidebarMenuBadge>
              {theme === "dark" ? <Sun /> : <Moon />}
            </SidebarMenuBadge>
            <SidebarMenuButton
              onClick={() => {
                if (theme === "dark") {
                  setTheme("light");
                } else {
                  setTheme("dark");
                }
              }}
            >
              Toggle Theme
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Label>Contact Us</Label>
        <Label>+218 91 0184901</Label>
      </SidebarFooter>
    </Sidebar>
  );
}
