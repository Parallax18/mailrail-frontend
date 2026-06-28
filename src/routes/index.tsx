import { BrowserRouter, Routes, Route, Navigate } from "react-router"
import { ProtectedLayout } from "@/routes/protected/layout"
import { DashboardPage } from "@/routes/protected/dashboard/page"
import { EventsPage } from "@/routes/protected/events/page"
import { WorkflowsPage } from "@/routes/protected/workflows/page"
import { ExecutionsPage } from "@/routes/protected/executions/page"
import { QueuesPage } from "@/routes/protected/queues/page"
import { TemplatesPage } from "@/routes/protected/templates/page"
import { ActionsPage } from "@/routes/protected/actions/page"
import { IntegrationsPage } from "@/routes/protected/integrations/page"
import { ApiKeysPage } from "@/routes/protected/api-keys/page"
import { WorkersPage } from "@/routes/protected/workers/page"
import { MetricsPage } from "@/routes/protected/metrics/page"
import { LogsPage } from "@/routes/protected/logs/page"
import { SettingsPage } from "@/routes/protected/settings/page"

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProtectedLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="workflows" element={<WorkflowsPage />} />
          <Route path="executions" element={<ExecutionsPage />} />
          <Route path="queues" element={<QueuesPage />} />
          <Route path="templates" element={<TemplatesPage />} />
          <Route path="actions" element={<ActionsPage />} />
          <Route path="integrations" element={<IntegrationsPage />} />
          <Route path="api-keys" element={<ApiKeysPage />} />
          <Route path="workers" element={<WorkersPage />} />
          <Route path="metrics" element={<MetricsPage />} />
          <Route path="logs" element={<LogsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
