"use client"

import { useState, useEffect, useMemo } from "react"
import { useParams } from "next/navigation"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Users,
  Send,
  UserCheck,
  MessageSquare,
  Calendar,
  TrendingUp,
  Clock,
  AlertCircle,
  ChevronDown,
  BarChart3,
  Trash2,
  Loader2,
} from "lucide-react"
import { useCampaigns } from "@/hooks/use-campaigns"
import { useInfiniteLeads } from "@/hooks/use-leads"
import { DataErrorBoundary } from "@/components/error-boundary"

export default function CampaignDetailsPage() {
  const params = useParams()
  const campaignId = params?.id as string
  const [activeTab, setActiveTab] = useState("overview")

  // Fetch campaign and leads data
  const { data: campaigns, isLoading: campaignsLoading, isError: campaignsError } = useCampaigns()
  const { data: allLeads, isLoading: leadsLoading, isError: leadsError } = useInfiniteLeads()

  // Find the specific campaign
  const campaign = useMemo(() => {
    if (!campaigns || !campaignId) return null
    return campaigns.find(c => c.id.toString() === campaignId)
  }, [campaigns, campaignId])

  // Get leads for this campaign
  const campaignLeads = useMemo(() => {
    if (!allLeads?.pages) return []
    const flatLeads = allLeads.pages.flatMap(page => page.data || [])
    return flatLeads.filter(lead => lead.campaignId?.toString() === campaignId || lead.campaignName === campaign?.name)
  }, [allLeads, campaignId, campaign?.name])

  // Campaign settings state
  const [campaignSettings, setCampaignSettings] = useState({
    name: campaign?.name || "",
    status: campaign?.status === 'active',
    requestWithoutPersonalization: true,
    autoPilot: false,
    selectedAccount: "1 account selected",
  })

  // Update settings when campaign loads
  useEffect(() => {
    if (campaign) {
      setCampaignSettings(prev => ({
        ...prev,
        name: campaign.name,
        status: campaign.status === 'active'
      }))
    }
  }, [campaign])

  // Loading state
  if (campaignsLoading || leadsLoading) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="border-b bg-white px-6 py-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
              <span>Campaign</span>
              <span>›</span>
              <div className="w-24 h-4 bg-gray-200 rounded animate-pulse" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="w-48 h-8 bg-gray-200 rounded animate-pulse mb-2" />
                <div className="w-64 h-4 bg-gray-200 rounded animate-pulse" />
              </div>
              <div className="w-16 h-6 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {Array.from({ length: 4 }, (_, i) => (
                  <Card key={i}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-2">
                          <div className="w-20 h-4 bg-gray-200 rounded animate-pulse" />
                          <div className="w-12 h-8 bg-gray-200 rounded animate-pulse" />
                        </div>
                        <div className="w-8 h-8 bg-gray-200 rounded animate-pulse" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    )
  }

  // Error state
  if (campaignsError || leadsError || !campaign) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="border-b bg-white px-6 py-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
              <span>Campaign</span>
              <span>›</span>
              <span>Error</span>
            </div>
          </div>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="text-center py-12">
              <p className="text-red-600 mb-2">Error loading campaign details</p>
              <p className="text-gray-500 text-sm">
                {!campaign ? 'Campaign not found' : 'Something went wrong loading the data'}
              </p>
            </div>
          </main>
        </div>
      </div>
    )
  }

  const ActivityBar = () => (
    <div className="flex items-center space-x-1">
      <div className="w-1 h-4 bg-gray-300 rounded-sm"></div>
      <div className="w-1 h-4 bg-gray-300 rounded-sm"></div>
      <div className="w-1 h-4 bg-gray-300 rounded-sm"></div>
      <div className="w-1 h-4 bg-gray-300 rounded-sm"></div>
    </div>
  )

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="border-b bg-white px-6 py-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
            <span>Campaign</span>
            <span>›</span>
            <span>{campaign.name}</span>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Campaign Details</h1>
              <p className="text-sm text-muted-foreground">Manage and track your campaign performance</p>
            </div>
            <Badge 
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
          </div>
        </div>

        <main className="flex-1 overflow-y-auto p-6">
          <DataErrorBoundary>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full max-w-md grid-cols-4 mb-6">
                <TabsTrigger value="overview" className="flex items-center space-x-2">
                  <BarChart3 className="w-4 h-4" />
                  <span>Overview</span>
                </TabsTrigger>
                <TabsTrigger value="leads" className="flex items-center space-x-2">
                  <Users className="w-4 h-4" />
                  <span>Leads</span>
                </TabsTrigger>
                <TabsTrigger value="sequence" className="flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>Sequence</span>
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center space-x-2">
                  <span>Settings</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Total Leads</p>
                          <p className="text-2xl font-bold">{campaign.totalLeads || campaignLeads.length}</p>
                        </div>
                        <Users className="h-8 w-8 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Request Sent</p>
                          <p className="text-2xl font-bold">{campaign.requestsSent || 0}</p>
                        </div>
                        <Send className="h-8 w-8 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Request Accepted</p>
                          <p className="text-2xl font-bold">{campaign.requestsAccepted || campaign.connectionsAccepted || 0}</p>
                        </div>
                        <UserCheck className="h-8 w-8 text-blue-600" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground">Messages in Queue</p>
                          <p className="text-2xl font-bold">{campaign.messagesInQueue || 0}</p>
                        </div>
                        <MessageSquare className="h-8 w-8 text-purple-600" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Campaign Progress */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Campaign Progress</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Leads Contacted</span>
                          <span>{campaign.totalLeads > 0 ? ((campaign.requestsSent / campaign.totalLeads) * 100).toFixed(1) : 0}%</span>
                        </div>
                        <Progress value={campaign.totalLeads > 0 ? (campaign.requestsSent / campaign.totalLeads) * 100 : 0} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Acceptance Rate</span>
                          <span>{campaign.requestsSent > 0 ? ((campaign.connectionsAccepted / campaign.requestsSent) * 100).toFixed(1) : 0}%</span>
                        </div>
                        <Progress value={campaign.requestsSent > 0 ? (campaign.connectionsAccepted / campaign.requestsSent) * 100 : 0} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>Conversion Rate</span>
                          <span>{campaignLeads.length > 0 ? ((campaignLeads.filter(l => l.status === 'converted').length / campaignLeads.length) * 100).toFixed(1) : 0}%</span>
                        </div>
                        <Progress value={campaignLeads.length > 0 ? (campaignLeads.filter(l => l.status === 'converted').length / campaignLeads.length) * 100 : 0} className="h-2" />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Campaign Details */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Campaign Details</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Created: {new Date(campaign.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <BarChart3 className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Status: {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Conversion Rate: {campaignLeads.length > 0 ? ((campaignLeads.filter(l => l.status === 'converted').length / campaignLeads.length) * 100).toFixed(1) : 0}%</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="leads">
                <Card>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-12"></TableHead>
                          <TableHead>
                            <Button variant="ghost" className="h-auto p-0 font-medium">
                              Name <ChevronDown className="ml-1 h-4 w-4" />
                            </Button>
                          </TableHead>
                          <TableHead>Lead Description</TableHead>
                          <TableHead>Activity</TableHead>
                          <TableHead>
                            <Button variant="ghost" className="h-auto p-0 font-medium">
                              Status <ChevronDown className="ml-1 h-4 w-4" />
                            </Button>
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {campaignLeads.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={5} className="text-center py-8">
                              <p className="text-muted-foreground">No leads found for this campaign.</p>
                            </TableCell>
                          </TableRow>
                        ) : (
                          campaignLeads.map((lead) => (
                            <TableRow key={lead.id}>
                              <TableCell>
                                <Avatar className="h-10 w-10">
                                  <AvatarImage src="/user.jpg" />
                                  <AvatarFallback className="bg-primary/10 text-primary">
                                    {lead.name
                                      ?.split(" ")
                                      .map((n: string) => n[0])
                                      .join("") || "?"}
                                  </AvatarFallback>
                                </Avatar>
                              </TableCell>
                              <TableCell>
                                <div className="font-medium text-foreground">{lead.name}</div>
                              </TableCell>
                              <TableCell>
                                <div className="text-sm text-muted-foreground max-w-xs truncate">
                                  {lead.title || lead.description || "No description"}
                                </div>
                              </TableCell>
                              <TableCell>
                                <ActivityBar />
                              </TableCell>
                              <TableCell>
                                <Badge 
                                  variant="outline" 
                                  className={
                                    lead.status === "pending"
                                      ? "bg-orange-100 text-orange-800 border-orange-200"
                                      : lead.status === "contacted"
                                      ? "bg-blue-100 text-blue-800 border-blue-200"
                                      : lead.status === "responded"
                                      ? "bg-green-100 text-green-800 border-green-200"
                                      : "bg-gray-100 text-gray-800 border-gray-200"
                                  }
                                >
                                  <Clock className="w-3 h-3 mr-1" />
                                  {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                                </Badge>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </TabsContent>

            <TabsContent value="sequence">
              <div className="space-y-6">
                <h2 className="text-xl font-semibold">Message Sequence</h2>

                {/* Request Message Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Request Message</CardTitle>
                      <p className="text-sm text-muted-foreground">Edit your request message here.</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium">Available fields:</Label>
                          <div className="mt-2 space-y-2 text-sm">
                            <div className="text-blue-600">{"{{fullName}}"} - Full Name</div>
                            <div className="text-blue-600">{"{{firstName}}"} - First Name</div>
                            <div className="text-blue-600">{"{{lastName}}"} - Last Name</div>
                            <div className="text-blue-600">{"{{jobTitle}}"} - Job Title</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-base">Message Template</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            Design your message template using the available fields
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm">
                            Preview
                          </Button>
                          <Button size="sm">Save</Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-xs text-muted-foreground flex items-center">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Use {"{{field_name}}"} to insert mapped fields from your Data.
                        </div>
                        <div className="text-xs text-muted-foreground">4/270 characters</div>
                        <Textarea
                          placeholder="Hi {{firstName}}, I'm building consultative AI salespersons for personal care brands with the guarantee to boost your D2C revenue by min of 2x. Would love to connect if you're open to exploring this for Just Herbs!"
                          className="min-h-[120px] text-sm"
                          defaultValue="Hi {{firstName}}, I'm building consultative AI salespersons for personal care brands with the guarantee to boost your D2C revenue by min of 2x. Would love to connect if you're open to exploring this for Just Herbs!"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Connection Message Section */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base">Connection Message</CardTitle>
                        <p className="text-sm text-muted-foreground">Edit your connection message here.</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Preview
                        </Button>
                        <Button size="sm">Save</Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      placeholder="Awesome to connect, {{firstName}}! Allow me to explain Kandid a bit: So these are consultative salespersons that engage with your customers and help them with product recommendations based on their preferences/concerns. Here's a video to help you visualise it better: https://youtu.be/j31Xzqg-vr6"
                      className="min-h-[100px] text-sm"
                      defaultValue="Awesome to connect, {{firstName}}! Allow me to explain Kandid a bit: So these are consultative salespersons that engage with your customers and help them with product recommendations based on their preferences/concerns. Here's a video to help you visualise it better: https://youtu.be/j31Xzqg-vr6"
                    />
                  </CardContent>
                </Card>

                {/* First Follow-up Message Section */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base">First Follow-up Message</CardTitle>
                        <p className="text-sm text-muted-foreground">Edit your first follow-up message here.</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Preview
                        </Button>
                        <Button size="sm">Save</Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Hey, did you get a chance to go through the video? It was for a brand called Foxtale and they have seen 3 as uplift in their bot revenue and 9x ROI on Kandid. Would you like to explore a POC for Just Herbs?"
                      className="min-h-[100px] text-sm"
                      defaultValue="Hey, did you get a chance to go through the video? It was for a brand called Foxtale and they have seen 3 as uplift in their bot revenue and 9x ROI on Kandid. Would you like to explore a POC for Just Herbs?"
                    />
                    <div className="flex items-center space-x-4 pt-2 border-t">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Send</span>
                      </div>
                      <Select defaultValue="1">
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 day</SelectItem>
                          <SelectItem value="2">2 days</SelectItem>
                          <SelectItem value="3">3 days</SelectItem>
                        </SelectContent>
                      </Select>
                      <span className="text-sm text-muted-foreground">After Welcome Message</span>
                    </div>
                  </CardContent>
                </Card>

                {/* Second Follow-up Message Section */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-base">Second Follow-up Message</CardTitle>
                        <p className="text-sm text-muted-foreground">Edit your second follow-up message here.</p>
                      </div>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          Preview
                        </Button>
                        <Button size="sm">Save</Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Hi {{firstName}}, just following up on my message. Just try it for 1 week. No cost. If it doesn't deliver results, you can remove it."
                      className="min-h-[100px] text-sm"
                      defaultValue="Hi {{firstName}}, just following up on my message. Just try it for 1 week. No cost. If it doesn't deliver results, you can remove it."
                    />
                    <div className="flex items-center space-x-4 pt-2 border-t">
                      <div className="flex items-center space-x-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Send</span>
                      </div>
                      <Select defaultValue="1">
                        <SelectTrigger className="w-20">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 day</SelectItem>
                          <SelectItem value="2">2 days</SelectItem>
                          <SelectItem value="3">3 days</SelectItem>
                        </SelectContent>
                      </Select>
                      <span className="text-sm text-muted-foreground">After First Follow-up</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="settings">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold">Campaign Settings</h2>
                  <Button className="bg-blue-600 hover:bg-blue-700">Save All Changes</Button>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Campaign Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <Label htmlFor="campaign-name" className="text-sm font-medium">
                        Campaign Name
                      </Label>
                      <Input
                        id="campaign-name"
                        value={campaignSettings.name}
                        onChange={(e) => setCampaignSettings({ ...campaignSettings, name: e.target.value })}
                        className="mt-2"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Campaign Status</Label>
                      </div>
                      <Switch
                        checked={campaignSettings.status}
                        onCheckedChange={(checked) => setCampaignSettings({ ...campaignSettings, status: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label className="text-sm font-medium">Request without personalization</Label>
                      </div>
                      <Switch
                        checked={campaignSettings.requestWithoutPersonalization}
                        onCheckedChange={(checked) =>
                          setCampaignSettings({ ...campaignSettings, requestWithoutPersonalization: checked })
                        }
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>AutoPilot Mode</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Let the system automatically manage LinkedIn account assignments
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <Switch
                        checked={campaignSettings.autoPilot}
                        onCheckedChange={(checked) => setCampaignSettings({ ...campaignSettings, autoPilot: checked })}
                      />
                    </div>

                    <div>
                      <Select defaultValue="1">
                        <SelectTrigger>
                          <SelectValue placeholder="1 account selected" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 account selected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">Selected Accounts:</Label>
                      <div className="mt-2 flex items-center space-x-2">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg?height=32&width=32&text=JL" />
                          <AvatarFallback>JL</AvatarFallback>
                        </Avatar>
                        <span className="text-sm">Jivesh Lakhani</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Danger Zone Section */}
                <Card className="border-red-200">
                  <CardHeader>
                    <CardTitle className="text-red-600">Danger Zone</CardTitle>
                    <p className="text-sm text-muted-foreground">Irreversible and destructive actions</p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50">
                      <div>
                        <h4 className="font-medium text-red-900">Delete Campaign</h4>
                        <p className="text-sm text-red-700">Permanently delete this campaign and all associated data</p>
                      </div>
                      <Button
                        variant="destructive"
                        className="bg-red-600 hover:bg-red-700"
                        onClick={() => {
                          if (confirm("Are you sure you want to delete this campaign? This action cannot be undone.")) {
                            // Handle delete logic here
                            console.log("Deleting campaign...")
                          }
                        }}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Campaign
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
          </DataErrorBoundary>
        </main>
      </div>
    </div>
  )
}
