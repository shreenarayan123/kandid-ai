"use client"

import { useState, useEffect } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TableSkeleton, StatsSkeleton } from "@/components/loading-skeleton"
import { Search, Filter, Clock, CheckCircle, AlertCircle, ArrowUpDown, Plus } from "lucide-react"
import { LeadProfile } from "@/components/lead-profile"

// Sample leads data
const leadsData = [
  {
    id: 1,
    name: "Darshana G",
    title: "Senior Growth & Client Success",
    company: "Social Boat",
    email: "darshana@socialboat.com",
    campaign: "Social boat",
    status: "sent",
    lastContact: "1 hr ago",
    avatar: "/placeholder.svg?height=40&width=40&text=DG",
    activity: 65,
  },
  {
    id: 2,
    name: "Rahil Sachdeva",
    title: "Founder at Fully COO at BodyBuilding India",
    company: "BodyBuilding India",
    campaign: "BodyBuilding India",
    status: "sent",
    lastContact: "1 hr ago",
    avatar: "/placeholder.svg?height=40&width=40&text=RS",
    activity: 45,
  },
  {
    id: 3,
    name: "Priya Sharma",
    title: "Marketing Director",
    company: "Tech Solutions",
    campaign: "Tech Solutions",
    status: "connected",
    lastContact: "2 hr ago",
    avatar: "/placeholder.svg?height=40&width=40&text=PS",
    activity: 85,
  },
  {
    id: 4,
    name: "Amit Kumar",
    title: "Business Development Manager",
    company: "Growth Co",
    campaign: "Growth Co",
    status: "pending",
    lastContact: "3 hr ago",
    avatar: "/placeholder.svg?height=40&width=40&text=AK",
    activity: 30,
  },
  {
    id: 5,
    name: "Sarah Johnson",
    title: "VP of Sales",
    company: "Enterprise Inc",
    campaign: "Enterprise Inc",
    status: "connected",
    lastContact: "4 hr ago",
    avatar: "/placeholder.svg?height=40&width=40&text=SJ",
    activity: 75,
  },
]

const statusConfig = {
  sent: {
    label: "Sent",
    icon: Clock,
    color: "bg-orange-100 text-orange-800 border-orange-200",
  },
  connected: {
    label: "Connected",
    icon: CheckCircle,
    color: "bg-green-100 text-green-800 border-green-200",
  },
  pending: {
    label: "Pending",
    icon: AlertCircle,
    color: "bg-orange-100 text-orange-800 border-orange-200",
  },
}

export default function LeadsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sortField, setSortField] = useState("name")
  const [sortDirection, setSortDirection] = useState("asc")
  const [isLoading, setIsLoading] = useState(true)
  const [selectedLead, setSelectedLead] = useState<(typeof leadsData)[0] | null>(null)
  const [isLeadProfileOpen, setIsLeadProfileOpen] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const filteredLeads = leadsData
    .filter((lead) => {
      const matchesSearch =
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.campaign.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || lead.status === statusFilter
      return matchesSearch && matchesStatus
    })
    .sort((a, b) => {
      const aValue = a[sortField as keyof typeof a]?.toString() || "";
      const bValue = b[sortField as keyof typeof b]?.toString() || "";
      const direction = sortDirection === "asc" ? 1 : -1
      return aValue < bValue ? -direction : aValue > bValue ? direction : 0
    })

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const handleLeadClick = (lead: (typeof leadsData)[0]) => {
    setSelectedLead(lead)
    setIsLeadProfileOpen(true)
  }

  const handleCloseLeadProfile = () => {
    setIsLeadProfileOpen(false)
    setSelectedLead(null)
  }

  const StatusBadge = ({ status }: { status: keyof typeof statusConfig }) => {
    const config = statusConfig[status]
    const Icon = config.icon
    return (
      <Badge variant="outline" className={config.color}>
        <Icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
    )
  }

  const ActivityBar = ({ activity }: { activity: number }) => (
    <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
      <div className="h-full bg-primary transition-all duration-300" style={{ width: `${activity}%` }} />
    </div>
  )

  if (isLoading) {
    return (
      <div className="flex h-screen bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header title="Leads" breadcrumbs={["Home", "Leads"]} />
          <main className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              <StatsSkeleton />
              <TableSkeleton />
            </div>
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Leads" breadcrumbs={[ "Leads"]} />
        <main className="flex flex-col items-center overflow-y-auto p-6">
          {/* Filters and Actions */}
          <div className="flex items-center w-full sm:flex-row gap-4 mb-6">
            <div className="flex  relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search leads..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-1/3"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
                <SelectItem value="connected">Connected</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-[90%] bg-slate-50 relatives shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),4px_0_6px_-1px_rgba(0,0,0,0.1),-4px_0_6px_-1px_rgba(0,0,0,0.1)]  p-3 rounded-2xl">         
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12"></TableHead>
                    <TableHead>
                      <Button variant="ghost" onClick={() => handleSort("name")} className="h-auto p-0 font-medium">
                        Name
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead>
                      <Button variant="ghost" onClick={() => handleSort("campaign")} className="h-auto p-0 font-medium">
                        Campaign Name
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                    <TableHead>Activity</TableHead>
                    <TableHead>
                      <Button variant="ghost" onClick={() => handleSort("status")} className="h-auto p-0 font-medium">
                        Status
                        <ArrowUpDown className="ml-2 h-4 w-4" />
                      </Button>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => (
                    <TableRow
                      key={lead.id}
                      className="hover:bg-slate-100 cursor-pointer"
                      onClick={() => handleLeadClick(lead)}
                    >
                      <TableCell>
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={ "/user.jpg"} />
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {lead.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium text-foreground">{lead.name}</div>
                          <div className="text-sm text-muted-foreground">{lead.title}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-foreground">{lead.campaign}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <ActivityBar activity={lead.activity} />
                          <span className="text-xs text-muted-foreground">{lead.activity}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={lead.status as keyof typeof statusConfig} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
               </div>
          {filteredLeads.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No leads found matching your criteria.</p>
            </div>
          )}
        </main>
      </div>

      {/* LeadProfile modal */}
      <LeadProfile lead={selectedLead} isOpen={isLeadProfileOpen} onClose={handleCloseLeadProfile} />
    </div>
  )
}
