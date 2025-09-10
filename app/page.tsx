import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Megaphone, MessageSquare, TrendingUp } from "lucide-react"

export default function Dashboard() {
  const stats = [
    {
      title: "Total Leads",
      value: "1,234",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
    },
    {
      title: "Active Campaigns",
      value: "8",
      change: "+2",
      icon: Megaphone,
      color: "text-green-600",
    },
    {
      title: "Messages Sent",
      value: "456",
      change: "+23%",
      icon: MessageSquare,
      color: "text-orange-600",
    },
    {
      title: "Conversion Rate",
      value: "12.5%",
      change: "+1.2%",
      icon: TrendingUp,
      color: "text-purple-600",
    },
  ]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Dashboard" breadcrumbs={["Home", "Dashboard"]} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">{stat.change}</span> from last month
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-foreground">New lead added to "Social Boat" campaign</span>
                    <span className="text-xs text-muted-foreground ml-auto">2 min ago</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-sm text-foreground">Campaign "Just Herbs" activated</span>
                    <span className="text-xs text-muted-foreground ml-auto">1 hr ago</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span className="text-sm text-foreground">Message sent to 15 leads</span>
                    <span className="text-xs text-muted-foreground ml-auto">3 hr ago</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 rounded-lg border border-border hover:bg-muted transition-colors">
                    <div className="font-medium text-foreground">Create New Campaign</div>
                    <div className="text-sm text-muted-foreground">Start a new lead generation campaign</div>
                  </button>
                  <button className="w-full text-left p-3 rounded-lg border border-border hover:bg-muted transition-colors">
                    <div className="font-medium text-foreground">Import Leads</div>
                    <div className="text-sm text-muted-foreground">Upload leads from CSV or LinkedIn</div>
                  </button>
                  <button className="w-full text-left p-3 rounded-lg border border-border hover:bg-muted transition-colors">
                    <div className="font-medium text-foreground">View Reports</div>
                    <div className="text-sm text-muted-foreground">Analyze campaign performance</div>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
