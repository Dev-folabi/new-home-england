import { DashboardSidebar } from '@/components/layout/DashboardSidebar'
import { DashboardTopBar } from '@/components/layout/DashboardTopBar'
import { AutomationContent } from './AutomationContent'

export default function AutomationPage() {
  return (
    <>
      <DashboardSidebar />
      <div className="ml-[220px] min-h-screen bg-warm-gray">
        <DashboardTopBar title="Automation" />
        <AutomationContent />
      </div>
    </>
  )
}
