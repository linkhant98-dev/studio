import { AppSidebar } from '@/components/dashboard/app-sidebar'
import { Header } from '@/components/dashboard/header'
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import { Toaster } from "@/components/ui/toaster"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider defaultOpen>
        <div className="flex min-h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col w-full">
                <Header />
                <main className="flex-1 overflow-y-auto bg-background p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
        <Toaster />
    </SidebarProvider>
  )
}
