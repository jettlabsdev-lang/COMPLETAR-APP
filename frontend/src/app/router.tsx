import { createBrowserRouter } from 'react-router-dom'
import { ExecutiveDashboardPage } from '@/features/dashboard/pages/ExecutiveDashboardPage'
import { ComingSoonPage } from '@/shared/components/feedback/ComingSoonPage'
import { DashboardLayout } from '@/shared/components/layout/DashboardLayout'

export const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <DashboardLayout />,
    children: [
      { index: true, element: <ExecutiveDashboardPage /> },
      {
        path: 'configuracion',
        element: (
          <ComingSoonPage
            title="Configuración"
            description="Disponible en próximos sprints."
          />
        ),
      },
    ],
  },
])
