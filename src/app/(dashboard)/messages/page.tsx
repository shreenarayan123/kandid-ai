"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus } from "lucide-react"

const messagesData = [
  {
    id: 1,
    contact: "Darshana G",
    company: "Social Boat",
    lastMessage: "Thanks for connecting! I'd love to learn more about your services.",
    timestamp: "2 min ago",
    status: "unread",
    avatar: "/placeholder.svg?height=40&width=40&text=DG",
  },
  {
    id: 2,
    contact: "Rahil Sachdeva",
    company: "BodyBuilding India",
    lastMessage: "Hi! I saw your connection request. Let's discuss potential collaboration.",
    timestamp: "1 hr ago",
    status: "read",
    avatar: "/placeholder.svg?height=40&width=40&text=RS",
  },
  {
    id: 3,
    contact: "Priya Sharma",
    company: "Tech Solutions",
    lastMessage: "Your proposal looks interesting. Can we schedule a call?",
    timestamp: "3 hr ago",
    status: "replied",
    avatar: "/placeholder.svg?height=40&width=40&text=PS",
  },
]

export default function MessagesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const filteredMessages = messagesData.filter((message) => {
    const matchesSearch =
      message.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.company.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTab = activeTab === "all" || message.status === activeTab
    return matchesSearch && matchesTab
  })

  const StatusBadge = ({ status }: { status: string }) => {
    const config = {
      unread: { label: "Unread", color: "bg-blue-100 text-blue-800 border-blue-200" },
      read: { label: "Read", color: "bg-gray-100 text-gray-800 border-gray-200" },
      replied: { label: "Replied", color: "bg-green-100 text-green-800 border-green-200" },
    }
    return (
      <Badge variant="outline" className={config[status as keyof typeof config]?.color}>
        {config[status as keyof typeof config]?.label}
      </Badge>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="Messages" breadcrumbs={["Home", "Messages"]} />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Header Actions */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">Message Center</h2>
              <p className="text-sm text-muted-foreground">Manage conversations with your leads</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              New Message
            </Button>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search messages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-foreground">{messagesData.length}</div>
                <p className="text-sm text-muted-foreground">Total Conversations</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">
                  {messagesData.filter((m) => m.status === "unread").length}
                </div>
                <p className="text-sm text-muted-foreground">Unread</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">
                  {messagesData.filter((m) => m.status === "replied").length}
                </div>
                <p className="text-sm text-muted-foreground">Replied</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-orange-600">85%</div>
                <p className="text-sm text-muted-foreground">Response Rate</p>
              </CardContent>
            </Card>
          </div>

          {/* Messages List */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Messages</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="border-b border-border px-6 pt-2">
                  <TabsList>
                    <TabsTrigger value="all">All Messages</TabsTrigger>
                    <TabsTrigger value="unread">Unread</TabsTrigger>
                    <TabsTrigger value="replied">Replied</TabsTrigger>
                  </TabsList>
                </div>
                <TabsContent value={activeTab} className="mt-0">
                  <div className="divide-y divide-border">
                    {filteredMessages.map((message) => (
                      <div key={message.id} className="p-4 hover:bg-muted/50 cursor-pointer transition-colors">
                        <div className="flex items-start space-x-4">
                          <Avatar className="h-12 w-12">
                            <AvatarImage src={message.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {message.contact
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-foreground">{message.contact}</p>
                                <p className="text-sm text-muted-foreground">{message.company}</p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <StatusBadge status={message.status} />
                                <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1 truncate">{message.lastMessage}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {filteredMessages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No messages found.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
