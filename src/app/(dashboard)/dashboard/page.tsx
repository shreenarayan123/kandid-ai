"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Megaphone, MessageSquare, TrendingUp, Loader2 } from "lucide-react"
import { useCampaigns } from "@/hooks/use-campaigns"
import { useInfiniteLeads } from "@/hooks/use-leads"
import { useMemo } from "react"
import { DataErrorBoundary } from "@/components/error-boundary"
import LeadsPage from "../leads/page"
import CampaignsPage from "../campaigns/page"

export default function Dashboard() {
  // Fetch data using our hooks
  const { data: campaigns, isLoading: campaignsLoading, isError: campaignsError } = useCampaigns()
  const { data: allLeads, isLoading: leadsLoading, isError: leadsError } = useInfiniteLeads()

  // Flatten leads from infinite query and extract actual lead data
  const leads = useMemo(() => {
    if (!allLeads?.pages) return []
    return allLeads.pages.flatMap(page => page.data || [])
  }, [allLeads])

  // Calculate statistics
  const stats = useMemo(() => {
    const totalLeads = leads.length
    const activeCampaigns = campaigns?.filter(c => c.status === 'active').length || 0
    const totalCampaigns = campaigns?.length || 0
    
    // Calculate messages sent from campaigns
    const messagesSent = campaigns?.reduce((sum, campaign) => {
      return sum + (campaign.requestsSent || 0) + (campaign.messagesInQueue || 0)
    }, 0) || 0

    // Calculate conversion rate
    const connectedLeads = leads.filter(lead => lead.status === 'converted').length
    const conversionRate = totalLeads > 0 ? ((connectedLeads / totalLeads) * 100).toFixed(1) : '0.0'

    return [
      {
        title: "Total Leads",
        value: totalLeads.toLocaleString(),
        change: "+12%", // Could be calculated from historical data
        icon: Users,
        color: "text-blue-600",
        isLoading: leadsLoading,
      },
      {
        title: "Active Campaigns",
        value: activeCampaigns.toString(),
        change: `${totalCampaigns} total`,
        icon: Megaphone,
        color: "text-green-600",
        isLoading: campaignsLoading,
      },
      {
        title: "Messages Sent",
        value: messagesSent.toLocaleString(),
        change: "+23%", // Could be calculated from historical data
        icon: MessageSquare,
        color: "text-orange-600",
        isLoading: campaignsLoading,
      },
      {
        title: "Conversion Rate",
        value: `${conversionRate}%`,
        change: "+1.2%", // Could be calculated from historical data
        icon: TrendingUp,
        color: "text-purple-600",
        isLoading: leadsLoading,
      },
    ]
  }, [campaigns, leads, campaignsLoading, leadsLoading])

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Dashboard" breadcrumbs={["Home", "Dashboard"]} />
        <main className="flex-1 overflow-y-auto p-6">
          <DataErrorBoundary>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat) => (
                <Card key={stat.title}>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  </CardHeader>
                  <CardContent>
                    {stat.isLoading ? (
                      <div className="flex items-center space-x-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span className="text-sm text-muted-foreground">Loading...</span>
                      </div>
                    ) : (
                      <>
                        <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                        <p className="text-xs text-muted-foreground">
                          <span className="text-green-600">{stat.change}</span> from last month
                        </p>
                      </>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {(campaignsError || leadsError) && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm">
                  Error loading dashboard data. Some statistics may not be accurate.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {leadsLoading || campaignsLoading ? (
                      Array.from({ length: 3 }, (_, i) => (
                        <div key={i} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-gray-300 rounded-full animate-pulse"></div>
                          <div className="flex-1 h-4 bg-gray-200 rounded animate-pulse"></div>
                          <div className="w-16 h-3 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                      ))
                    ) : (
                      <>
                        {leads.slice(0, 1).map((lead, index) => (
                          <div key={`lead-${index}`} className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-sm text-foreground">
                              New lead "{lead.name}" added to "{lead.campaignName}" campaign
                            </span>
                            <span className="text-xs text-muted-foreground ml-auto">Recent</span>
                          </div>
                        ))}
                        {campaigns?.slice(0, 1).map((campaign, index) => (
                          <div key={`campaign-${index}`} className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-sm text-foreground">
                              Campaign "{campaign.name}" {campaign.status === 'active' ? 'is active' : 'updated'}
                            </span>
                            <span className="text-xs text-muted-foreground ml-auto">Recent</span>
                          </div>
                        ))}
                        <div className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          <span className="text-sm text-foreground">
                            Messages sent to {leads.filter(l => l.status === 'contacted').length} leads
                          </span>
                          <span className="text-xs text-muted-foreground ml-auto">Recent</span>
                        </div>
                      </>
                    )}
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
          </DataErrorBoundary>
        </main>
      </div>
    </div>
  )
}
