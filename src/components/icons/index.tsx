import { HugeiconsIcon } from "@hugeicons/react"
import type { IconSvgElement } from "@hugeicons/react"

export type { IconSvgElement }

interface IconProps {
  icon: IconSvgElement
  size?: number
  className?: string
  strokeWidth?: number
  color?: string
}

export function Icon({ icon, size = 16, className, strokeWidth = 1.5, color = "currentColor" }: IconProps) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", lineHeight: 0 }}>
      <HugeiconsIcon icon={icon} size={size} color={color} strokeWidth={strokeWidth} />
    </span>
  )
}

export {
  DashboardSquare02Icon,
  Calendar01Icon,
  WorkflowSquare01Icon,
  Layers01Icon,
  Analytics01Icon,
  GlobeIcon,
  Key01Icon,
  Settings01Icon,
  Mail01Icon,
  Search01Icon,
  Notification01Icon,
  Logout01Icon,
  Shield01Icon,
  Cancel01Icon,
  ChevronRightIcon,
  ArrowRight01Icon,
  Add01Icon,
  Refresh01Icon,
  Download01Icon,
  CheckmarkCircle01Icon,
  CheckmarkCircle02Icon,
  GaugeIcon,
  Alert01Icon,
  AlertDiamondIcon,
  Clock01Icon,
  MoreVerticalIcon,
  MoreHorizontalIcon,
  EyeIcon,
  ViewOffIcon,
  Edit01Icon,
  Delete01Icon,
  Copy01Icon,
  FilterIcon,
  InformationCircleIcon,
  BoltIcon,
  ApiIcon,
  TerminalIcon,
  GridIcon,
  ListViewIcon,
  UserIcon,
  Tick01Icon,
  FlashIcon,
  FilterHorizontalIcon,
  ArrowDown01Icon,
  ArrowUp01Icon,
  BarChartIcon,
  Route01Icon,
  PencilEdit01Icon,
  ToggleOnIcon,
  ToggleOffIcon,
  InformationDiamondIcon,
  ZapIcon,
  RefreshIcon,
  HistoryIcon,
  Queue01Icon,
  Flowchart01Icon,
  FlowConnectionIcon,
  ServerStack01Icon,
  Activity01Icon,
  ComputerTerminal01Icon,
  Database01Icon,
  WebhookIcon,
  ReplayIcon,
  NodeAddIcon,
  WorkflowSquare04Icon,
  CpuIcon,
} from "@hugeicons/core-free-icons"
