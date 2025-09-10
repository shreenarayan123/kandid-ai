"use client"

import { useState } from "react"
import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Send, UserCheck, MessageSquare, UserPlus,Plus } from "lucide-react"


// Sample campaigns data
const campaignsData = [
  {
    id: 1,
    name: "Just Herbs",
    status: "active",
    totalLeads: 20,
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionsRequested: 20,
    connectionsAccepted: 0,
    messagesInQueue: 0,
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    name: "Juicy chemistry",
    status: "active",
    totalLeads: 11,
    requestsSent: 0,
    requestsAccepted: 1,
    requestsReplied: 0,
    connectionsRequested: 11,
    connectionsAccepted: 1,
    messagesInQueue: 5,
    createdAt: "2024-01-10",
  },
  {
    id: 3,
    name: "Social Boat",
    status: "active",
    totalLeads: 15,
    requestsSent: 8,
    requestsAccepted: 3,
    requestsReplied: 1,
    connectionsRequested: 15,
    connectionsAccepted: 3,
    messagesInQueue: 2,
    createdAt: "2024-01-08",
  },
  {
    id: 4,
    name: "BodyBuilding India",
    status: "inactive",
    totalLeads: 25,
    requestsSent: 15,
    requestsAccepted: 8,
    requestsReplied: 4,
    connectionsRequested: 25,
    connectionsAccepted: 8,
    messagesInQueue: 0,
    createdAt: "2023-12-20",
  },
  {
    id: 5,
    name: "Tech Solutions",
    status: "active",
    totalLeads: 18,
    requestsSent: 12,
    requestsAccepted: 6,
    requestsReplied: 3,
    connectionsRequested: 18,
    connectionsAccepted: 6,
    messagesInQueue: 8,
    createdAt: "2024-01-12",
  },
]

export default function CampaignsPage() {
  const [activeTab, setActiveTab] = useState("all")

  const filteredCampaigns = campaignsData.filter((campaign) => {
    if (activeTab === "all") return true
    return campaign.status === activeTab
  })

  const totalCampaigns = campaignsData.length
  const activeCampaigns = campaignsData.filter((c) => c.status === "active").length
  const inactiveCampaigns = campaignsData.filter((c) => c.status === "inactive").length

  const MetricCard = ({
    icon: Icon,
    value,
    label,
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
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Create Campaign
            </Button>
          </div>

          {/* Campaigns Table with Tabs */}
          
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <div className="px-6 pt-6 pb-5">
                  <TabsList className="grid w-full max-w-md grid-cols-3">
                    <TabsTrigger value="all">All Campaigns ({totalCampaigns})</TabsTrigger>
                    <TabsTrigger value="active">Active ({activeCampaigns})</TabsTrigger>
                    <TabsTrigger value="inactive">Inactive ({inactiveCampaigns})</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value={activeTab} className="bg-slate-50 shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),4px_0_6px_-1px_rgba(0,0,0,0.1),-4px_0_6px_-1px_rgba(0,0,0,0.1)] rounded-xl">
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
                          className="hover:bg-slate-200 cursor-pointer mr-0 pr-0 "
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
                                  : "bg-gray-100 text-gray-800 border-gray-200"
                              }
                            >
                              {campaign.status === "active" ? "Active" : "Inactive"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <MetricCard icon={Users} value={campaign.totalLeads} label="leads" color="text-blue-600" />
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <MetricCard
                                icon={UserPlus}
                                value={campaign.requestsSent}
                                label="sent"
                                color="text-green-600"
                              />
                              <MetricCard
                                icon={UserCheck}
                                value={campaign.requestsAccepted}
                                label="accepted"
                                color="text-blue-600"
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
                </TabsContent>
              </Tabs>
        </main>
      </div>
    </div>
  )
}
