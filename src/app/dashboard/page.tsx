import { StatCard } from "@/components/dashboard/stat-card"
import { Users, FileText, Clock, CheckCircle } from "lucide-react"
import { MembershipGrowthChart } from "@/components/dashboard/membership-growth-chart"
import { LicenseStatsChart } from "@/components/dashboard/license-stats-chart"

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Members"
          value="1,254"
          icon={Users}
          description="+20.1% from last month"
        />
        <StatCard 
          title="Active Memberships"
          value="1,102"
          icon={CheckCircle}
          description="+180 this month"
        />
        <StatCard 
          title="Expiring Soon"
          value="57"
          icon={Clock}
          description="Memberships expiring in next 30 days"
        />
        <StatCard 
          title="Licenses in Review"
          value="32"
          icon={FileText}
          description="Applications currently with PPRD"
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <MembershipGrowthChart />
        </div>
        <div className="lg:col-span-3">
          <LicenseStatsChart />
        </div>
      </div>
    </div>
  )
}
