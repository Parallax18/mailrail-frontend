import { Outlet } from "react-router"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/routes/protected/components/sidebar"
import { Topbar } from "@/routes/protected/components/topbar"
import { CreateEventModal } from "@/components/modals/create-event-modal"
import { NewApiKeyModal } from "@/components/modals/new-api-key-modal"

export function ProtectedLayout() {
  return (
    <TooltipProvider>
      <SidebarProvider className="bg-background text-on-background h-screen overflow-hidden">
        <AppSidebar />
        <SidebarInset className="flex flex-col bg-background overflow-hidden">
          <Topbar />
          <div className="flex-1 overflow-y-auto">
            <Outlet />
          </div>
        </SidebarInset>
        <CreateEventModal />
        <NewApiKeyModal />
      </SidebarProvider>
    </TooltipProvider>
  )
}
