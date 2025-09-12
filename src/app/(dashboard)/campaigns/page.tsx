"use client"

import { useState, useMemo } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, UserCheck, MessageSquare, UserPlus, Plus, Search, Clock, CircleX, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { useCampaigns } from "@/hooks/use-campaigns"
import { useFiltersStore, useUIStore } from "@/store"
import { DataErrorBoundary } from "@/components/error-boundary"
import { CampaignCardSkeleton } from "@/components/optimized-components"

export default function CampaignsPage() {
  // Use Zustand stores
  const { 
    campaignsSearchTerm, 
    setCampaignsSearchTerm,
    campaignsActiveTab: activeTab,
    setCampaignsActiveTab: setActiveTab 
  } = useFiltersStore()
  const { openCreateCampaignModal } = useUIStore()
  
  // Fetch campaigns data using our hook
  const { data: campaigns, isLoading, isError, error } = useCampaigns()
  
  // Filter campaigns based on tab and search
  const filteredCampaigns = useMemo(() => {
    if (!campaigns) return []
    
    return campaigns.filter((campaign) => {
      const matchesTab = activeTab === "all" || campaign.status === activeTab
      const matchesSearch = campaign.name.toLowerCase().includes(campaignsSearchTerm.toLowerCase())
      return matchesTab && matchesSearch
    })
  }, [campaigns, activeTab, campaignsSearchTerm])

  // Calculate stats
  const totalCampaigns = campaigns?.length || 0
  const activeCampaigns = campaigns?.filter((c) => c.status === "active").length || 0
  const inactiveCampaigns = campaigns?.filter((c) => c.status === "paused" || c.status === "completed").length || 0

  const MetricCard = ({
    icon: Icon,
    value,
    color = "text-foreground",
  }: {
    icon: any
    value: number
    label: string
    color?: string
  }) => (
    <div className="flex items-center space-x-2">
      <Icon className={`h-4 w-4 ${color}`} />
      <span className="font-medium">{value}</span>
    </div>
  )

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Campaigns" breadcrumbs={["Home", "Campaigns"]} />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Header Actions */}
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Campaign Management</h2>
              <p className="text-sm text-muted-foreground">Manage and track your lead generation campaigns</p>
            </div>
            <Button 
              className="bg-primary hover:bg-primary/90"
              onClick={openCreateCampaignModal}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Campaign
            </Button>
          </div>

          {/* Campaigns Table with Tabs */}
          <DataErrorBoundary>
            <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="w-full">
              <div className="px-6 pt-6 pb-5 flex items-center justify-between">
                <TabsList className="grid w-full max-w-md grid-cols-3">
                  <TabsTrigger value="all">All Campaigns ({totalCampaigns})</TabsTrigger>
                  <TabsTrigger value="active">Active ({activeCampaigns})</TabsTrigger>
                  <TabsTrigger value="inactive">Inactive ({inactiveCampaigns})</TabsTrigger>
                </TabsList>
                <div className="relative w-80">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input
                    placeholder="Search campaigns..."
                    value={campaignsSearchTerm}
                    onChange={(e) => setCampaignsSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <TabsContent value={activeTab} className="bg-slate-50 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),4px_0_6px_-1px_rgba(0,0,0,0.1),-4px_0_6px_-1px_rgba(0,0,0,0.1)] rounded-xl">
                {isLoading ? (
                  <div className="space-y-4 p-6">
                    {Array.from({ length: 3 }, (_, i) => (
                      <CampaignCardSkeleton key={i} />
                    ))}
                  </div>
                ) : isError ? (
                  <div className="text-center py-12">
                    <p className="text-red-600 mb-2">Error loading campaigns</p>
                    <p className="text-gray-500 text-sm">
                      {error instanceof Error ? error.message : 'Something went wrong'}
                    </p>
                  </div>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Campaign Name</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Total Leads</TableHead>
                        <TableHead>Request Status</TableHead>
                        <TableHead className="mr-0 pr-0">Connection Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredCampaigns.map((campaign) => (
                        <TableRow 
                          key={campaign.id} 
                          className="hover:bg-slate-200 cursor-pointer mr-0 pr-0"
                          onClick={() => window.location.href = `/campaigns/${campaign.id}`}
                        >
                          <TableCell>
                            <div>
                              <div className="font-medium text-foreground">{campaign.name}</div>
                              <div className="text-sm text-muted-foreground">
                                Created {new Date(campaign.createdAt).toLocaleDateString()}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant="outline"
                              className={
                                campaign.status === "active"
                                  ? "bg-green-100 text-green-800 border-green-200"
                                  : campaign.status === "paused"
                                  ? "bg-yellow-100 text-yellow-800 border-yellow-200"
                                  : "bg-gray-100 text-gray-800 border-gray-200"
                              }
                            >
                              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <MetricCard icon={Users} value={campaign.totalLeads} label="leads" color="text-black" />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <MetricCard
                                icon={UserPlus}
                                value={campaign.requestsAccepted}
                                label="accepted"
                                color="text-blue-600"
                              />
                              <MetricCard
                                icon={Clock}
                                value={campaign.requestsSent}
                                label="sent"
                                color="text-green-600"
                              />
                              <MetricCard
                                icon={CircleX}
                                value={campaign.connectionsRejected}
                                label="rejected"
                                color="text-red-600"
                              />
                            </div>
                          </TableCell>
                          <TableCell className="mr-0 pr-0">
                            <div className="flex items-center gap-2 mr-0">
                              <MetricCard
                                icon={UserCheck}
                                value={campaign.connectionsAccepted}
                                label="connected"
                                color="text-blue-600"
                              />
                              <MetricCard
                                icon={MessageSquare}
                                value={campaign.messagesInQueue}
                                label="in queue"
                                color="text-purple-600"
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </TabsContent>
            </Tabs>
            
            {!isLoading && !isError && filteredCampaigns.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {campaignsSearchTerm
                    ? `No campaigns found matching "${campaignsSearchTerm}"`
                    : `No ${activeTab === "all" ? "" : activeTab} campaigns found.`}
                </p>
                {!campaignsSearchTerm && (
                  <Button 
                    className="mt-4 bg-primary hover:bg-primary/90"
                    onClick={openCreateCampaignModal}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Campaign
                  </Button>
                )}
              </div>
            )}
          </DataErrorBoundary>
        </main>
      </div>
    </div>
  )
}
