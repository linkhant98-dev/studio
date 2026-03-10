"use client"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar"
import { Logo } from "@/components/logo"
import {
  Home,
  Users,
  FileText,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  ChevronDown,
} from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "../ui/button"

const useIsActive = (path: string) => {
  const pathname = usePathname()
  return pathname === path || pathname.startsWith(`${path}/`)
}

export function AppSidebar() {
  const isAdmin = true // In a real app, this would come from user context
  const isMembershipOfficer = true
  const isLicenseOfficer = true
  const isFinance = true

  return (
    <Sidebar
      variant="sidebar"
      collapsible="icon"
      className="bg-sidebar text-sidebar-foreground"
    >
      <SidebarHeader className="border-b border-sidebar-border h-16 flex items-center justify-center">
        <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
          <Logo className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold font-headline group-data-[collapsible=icon]:hidden">MLMS</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={useIsActive("/dashboard") && usePathname() === "/dashboard"}
              tooltip={{ children: "Dashboard" }}
            >
              <Link href="/dashboard">
                <Home />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>

          {(isAdmin || isMembershipOfficer) && (
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={useIsActive("/dashboard/memberships")}
                tooltip={{ children: "Memberships" }}
              >
                <Link href="/dashboard/memberships">
                  <Users />
                  <span>Memberships</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}

          {(isAdmin || isLicenseOfficer) && (
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={useIsActive("/dashboard/licenses")}
                tooltip={{ children: "Licenses" }}
              >
                <Link href="/dashboard/licenses">
                  <FileText />
                  <span>Licenses</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}

          {(isAdmin || isFinance) && (
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={useIsActive("/dashboard/payments")}
                tooltip={{ children: "Payments" }}
              >
                <Link href="/dashboard/payments">
                  <CreditCard />
                  <span>Payments</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}

          {isAdmin && (
             <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={useIsActive("/dashboard/reports")}
                tooltip={{ children: "Reports" }}
              >
                <Link href="/dashboard/reports">
                  <BarChart3 />
                  <span>Reports</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-2 border-t border-sidebar-border">
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: "Settings" }}>
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton asChild tooltip={{ children: "Logout" }}>
                    <Link href="/login">
                        <LogOut />
                        <span>Logout</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
