import { NavLink, useLocation } from "react-router"
import { Icon } from "@/components/icons"
import {
  DashboardSquare02Icon,
  Calendar01Icon,
  WorkflowSquare01Icon,
  HistoryIcon,
  Queue01Icon,
  Layers01Icon,
  Flowchart01Icon,
  FlowConnectionIcon,
  Key01Icon,
  ServerStack01Icon,
  Activity01Icon,
  ComputerTerminal01Icon,
  Settings01Icon,
  Mail01Icon,
  Logout01Icon,
} from "@/components/icons"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

const mainNavItems = [
  { to: "/dashboard", label: "Dashboard", icon: DashboardSquare02Icon },
  { to: "/events", label: "Events", icon: Calendar01Icon },
  { to: "/workflows", label: "Workflows", icon: WorkflowSquare01Icon },
  { to: "/executions", label: "Executions", icon: HistoryIcon },
  { to: "/queues", label: "Queues", icon: Queue01Icon },
  { to: "/templates", label: "Templates", icon: Layers01Icon },
  { to: "/actions", label: "Actions", icon: Flowchart01Icon },
  { to: "/integrations", label: "Integrations", icon: FlowConnectionIcon },
]

const systemNavItems = [
  { to: "/api-keys", label: "API Keys", icon: Key01Icon },
  { to: "/workers", label: "Workers", icon: ServerStack01Icon },
  { to: "/metrics", label: "Metrics", icon: Activity01Icon },
  { to: "/logs", label: "Logs", icon: ComputerTerminal01Icon },
  { to: "/settings", label: "Settings", icon: Settings01Icon },
]

function NavItem({
  to,
  label,
  icon,
}: {
  to: string
  label: string
  icon: Parameters<typeof Icon>[0]["icon"]
}) {
  const { pathname } = useLocation()
  const isActive = to === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(to)

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={isActive}
        tooltip={label}
        className={cn(
          "h-9 rounded-md transition-all duration-150 active:scale-95",
          isActive
            ? "bg-secondary-container text-on-secondary-container hover:bg-secondary-container/90"
            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
        )}
      >
        <NavLink to={to} className="flex items-center gap-3 px-3">
          <Icon icon={icon} size={16} className="shrink-0" />
          <span className="text-body-md">{label}</span>
        </NavLink>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

export function AppSidebar() {
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-outline-variant bg-background"
    >
      {/* Header */}
      <SidebarHeader className="px-4 pt-4 pb-3">
        <div
          className={cn(
            "flex items-center",
            isCollapsed ? "justify-center" : "justify-between"
          )}
        >
          <div className={cn("flex items-center gap-3", isCollapsed && "justify-center")}>
            <div className="w-7 h-7 bg-primary rounded flex items-center justify-center text-on-primary shrink-0">
              <Icon icon={Mail01Icon} size={14} />
            </div>
            {!isCollapsed && (
              <div>
                <h1 className="text-[15px] font-semibold text-primary leading-none tracking-tight">Mailrail</h1>
                <p className="text-[10px] text-outline font-mono uppercase tracking-widest mt-0.5">
                  v0.1.0-alpha
                </p>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <SidebarTrigger className="text-on-surface-variant hover:text-on-surface transition-colors" />
          )}
        </div>
        {isCollapsed && <SidebarSeparator className="mt-3 bg-outline-variant" />}
      </SidebarHeader>

      {/* Nav */}
      <SidebarContent className="px-3 mt-1">
        <SidebarGroup className="px-0">
          <SidebarGroupContent>
            <SidebarMenu className="gap-px">
              {mainNavItems.map((item) => (
                <NavItem key={item.to} {...item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator className="my-2 mx-2 bg-outline-variant" />

        <SidebarGroup className="px-0">
          {!isCollapsed && (
            <p className="px-3 pb-2 text-[10px] font-mono text-outline uppercase tracking-widest">System</p>
          )}
          <SidebarGroupContent>
            <SidebarMenu className="gap-px">
              {systemNavItems.map((item) => (
                <NavItem key={item.to} {...item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="px-4 pb-4 pt-3 border-t border-outline-variant">
        {isCollapsed && (
          <div className="flex justify-center mb-3">
            <SidebarTrigger className="text-on-surface-variant hover:text-on-surface transition-colors" />
          </div>
        )}

        <div className={cn("flex items-center gap-3", isCollapsed && "flex-col gap-2")}>
          <div className="w-7 h-7 rounded bg-surface-container-high border border-outline-variant flex items-center justify-center shrink-0">
            <span className="text-[11px] font-semibold text-on-surface-variant font-mono">AR</span>
          </div>

          {!isCollapsed && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-on-surface truncate">Alex Rivera</p>
                <p className="text-[10px] font-mono text-outline truncate">admin · pro</p>
              </div>
              <button className="text-outline hover:text-primary transition-colors shrink-0">
                <Icon icon={Logout01Icon} size={16} />
              </button>
            </>
          )}

          {isCollapsed && (
            <button className="text-outline hover:text-primary transition-colors">
              <Icon icon={Logout01Icon} size={14} />
            </button>
          )}
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
