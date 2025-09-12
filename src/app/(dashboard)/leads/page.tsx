"use client"

import { useState, useEffect, useMemo } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { TableSkeleton, StatsSkeleton } from "@/components/loading-skeleton"
import { Search, Filter, Clock, CheckCircle, AlertCircle, ArrowUpDown } from "lucide-react"
import { LeadProfile } from "@/components/lead-profile"
import { useInfiniteLeads } from "@/hooks/use-leads"
import { useFiltersStore } from "@/store"
import { DataErrorBoundary } from "@/components/error-boundary"

const statusConfig = {
  pending: {
    label: "Pending",
    icon: Clock,
    color: "bg-orange-100 text-orange-800 border-orange-200",
  },
  contacted: {
    label: "Contacted",
    icon: AlertCircle,
    color: "bg-blue-100 text-blue-800 border-blue-200",
  },
  responded: {
    label: "Responded",
    icon: CheckCircle,
    color: "bg-green-100 text-green-800 border-green-200",
  },
  converted: {
    label: "Converted",
    icon: CheckCircle,
    color: "bg-purple-100 text-purple-800 border-purple-200",
  },
}

export default function LeadsPage() {
  const [selectedLead, setSelectedLead] = useState<any>(null)
  const [isLeadProfileOpen, setIsLeadProfileOpen] = useState(false)

  // Use Zustand stores
  const { 
    leadsSearchTerm, 
    setLeadsSearchTerm,
    leadsActiveTab: statusFilter,
    setLeadsActiveTab: setStatusFilter,
    leadsSortBy: sortField,
    leadsSortOrder: sortDirection,
    setLeadsSorting 
  } = useFiltersStore()

  // Fetch leads data using our hook
  const { 
    data: allLeads, 
    isLoading, 
    isError, 
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage 
  } = useInfiniteLeads()

  // Flatten infinite query pages and extract actual lead data
  const leads = useMemo(() => {
    if (!allLeads?.pages) return []
    return allLeads.pages.flatMap(page => page.data || [])
  }, [allLeads])

  // Filter leads based on search term and status
  const filteredLeads = useMemo(() => {
    let filtered = leads

    // Filter by search term
    if (leadsSearchTerm) {
      filtered = filtered.filter(lead =>
        lead.name?.toLowerCase().includes(leadsSearchTerm.toLowerCase()) ||
        lead.company?.toLowerCase().includes(leadsSearchTerm.toLowerCase()) ||
        lead.campaignName?.toLowerCase().includes(leadsSearchTerm.toLowerCase())
      )
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter(lead => lead.status === statusFilter)
    }

    // Sort leads
    filtered.sort((a, b) => {
      const aValue = a[sortField as keyof typeof a]?.toString() || ""
      const bValue = b[sortField as keyof typeof b]?.toString() || ""
      const direction = sortDirection === "asc" ? 1 : -1
      return aValue < bValue ? -direction : aValue > bValue ? direction : 0
    })

    return filtered
  }, [leads, leadsSearchTerm, statusFilter, sortField, sortDirection])

  const handleSort = (field: string) => {
    if (sortField === field) {
      setLeadsSorting(field as any, sortDirection === "asc" ? "desc" : "asc")
    } else {
      setLeadsSorting(field as any, "asc")
    }
  }

  const handleLeadClick = (lead: any) => {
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
      <div className="h-full bg-primary transition-all duration-300" style={{ width: `${activity || 0}%` }} />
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
        <Header title="Leads" breadcrumbs={["Leads"]} />
        <main className="flex flex-col items-center overflow-y-auto p-6">
          <DataErrorBoundary>
            {/* Filters and Actions */}
            <div className="flex items-center w-full sm:flex-row gap-4 mb-6">
              <div className="flex relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search leads..."
                  value={leadsSearchTerm}
                  onChange={(e) => setLeadsSearchTerm(e.target.value)}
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="responded">Responded</SelectItem>
                  <SelectItem value="converted">Converted</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {isError ? (
              <div className="text-center py-12">
                <p className="text-red-600 mb-2">Error loading leads</p>
                <p className="text-gray-500 text-sm">
                  {error instanceof Error ? error.message : 'Something went wrong'}
                </p>
              </div>
            ) : (
              <div className="w-[90%] bg-slate-50 relatives shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),4px_0_6px_-1px_rgba(0,0,0,0.1),-4px_0_6px_-1px_rgba(0,0,0,0.1)] p-3 rounded-2xl">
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
                    {isLoading ? (
                      Array.from({ length: 5 }, (_, i) => (
                        <TableRow key={i}>
                          <TableCell><div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" /></TableCell>
                          <TableCell><div className="w-32 h-4 bg-gray-200 rounded animate-pulse" /></TableCell>
                          <TableCell><div className="w-24 h-4 bg-gray-200 rounded animate-pulse" /></TableCell>
                          <TableCell><div className="w-16 h-2 bg-gray-200 rounded animate-pulse" /></TableCell>
                          <TableCell><div className="w-20 h-6 bg-gray-200 rounded animate-pulse" /></TableCell>
                        </TableRow>
                      ))
                    ) : (
                      filteredLeads.map((lead) => (
                        <TableRow
                          key={lead.id}
                          className="hover:bg-slate-100 cursor-pointer"
                          onClick={() => handleLeadClick(lead)}
                        >
                          <TableCell>
                            <Avatar className="h-10 w-10">
                              <AvatarImage src={"/user.jpg"} />
                              <AvatarFallback className="bg-primary/10 text-primary">
                                {lead.name
                                  ?.split(" ")
                                  .map((n: string) => n[0])
                                  .join("") || "?"}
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
                            <span className="text-sm text-foreground">{lead.campaignName}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <ActivityBar activity={lead.activity || 0} />
                              <span className="text-xs text-muted-foreground">{lead.activity || 0}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={lead.status as keyof typeof statusConfig} />
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>

                {/* Load More Button for Infinite Scrolling */}
                {hasNextPage && !isLoading && (
                  <div className="flex justify-center mt-4">
                    <Button 
                      onClick={() => fetchNextPage()} 
                      disabled={isFetchingNextPage}
                      variant="outline"
                    >
                      {isFetchingNextPage ? "Loading..." : "Load More"}
                    </Button>
                  </div>
                )}
              </div>
            )}

            {!isLoading && !isError && filteredLeads.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {leadsSearchTerm
                    ? `No leads found matching "${leadsSearchTerm}"`
                    : "No leads found matching your criteria."}
                </p>
              </div>
            )}
          </DataErrorBoundary>
        </main>
      </div>

      {/* LeadProfile modal */}
      <LeadProfile lead={selectedLead} isOpen={isLeadProfileOpen} onClose={handleCloseLeadProfile} />
    </div>
  )
}
