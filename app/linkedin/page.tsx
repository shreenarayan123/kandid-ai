"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Linkedin, Plus, Settings, CheckCircle, AlertCircle } from "lucide-react"

const linkedinAccounts = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    profileUrl: "linkedin.com/in/johndoe",
    status: "active",
    connections: 1250,
    dailyLimit: 50,
    used: 23,
    avatar: "/placeholder.svg?height=40&width=40&text=JD",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    profileUrl: "linkedin.com/in/janesmith",
    status: "inactive",
    connections: 890,
    dailyLimit: 30,
    used: 0,
    avatar: "/placeholder.svg?height=40&width=40&text=JS",
  },
]

export default function LinkedInAccountsPage() {
  const [accounts, setAccounts] = useState(linkedinAccounts)

  const toggleAccountStatus = (id: number) => {
    setAccounts(
      accounts.map((account) =>
        account.id === id ? { ...account, status: account.status === "active" ? "inactive" : "active" } : account,
      ),
    )
  }

  const StatusBadge = ({ status }: { status: string }) => {
    const config = {
      active: { label: "Active", icon: CheckCircle, color: "bg-green-100 text-green-800 border-green-200" },
      inactive: { label: "Inactive", icon: AlertCircle, color: "bg-gray-100 text-gray-800 border-gray-200" },
    }
    const Icon = config[status as keyof typeof config]?.icon
    return (
      <Badge variant="outline" className={config[status as keyof typeof config]?.color}>
        <Icon className="w-3 h-3 mr-1" />
        {config[status as keyof typeof config]?.label}
      </Badge>
    )
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title="LinkedIn Accounts" breadcrumbs={["Home", "LinkedIn Accounts"]} />
        <main className="flex-1 overflow-y-auto p-6">
          {/* Header Actions */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">LinkedIn Account Management</h2>
              <p className="text-sm text-muted-foreground">Manage your LinkedIn accounts for outreach campaigns</p>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Account
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-foreground">{accounts.length}</div>
                <p className="text-sm text-muted-foreground">Total Accounts</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">
                  {accounts.filter((a) => a.status === "active").length}
                </div>
                <p className="text-sm text-muted-foreground">Active Accounts</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">
                  {accounts.reduce((sum, acc) => sum + acc.used, 0)}
                </div>
                <p className="text-sm text-muted-foreground">Requests Today</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-orange-600">
                  {accounts.reduce((sum, acc) => sum + acc.connections, 0)}
                </div>
                <p className="text-sm text-muted-foreground">Total Connections</p>
              </CardContent>
            </Card>
          </div>

          {/* Accounts List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {accounts.map((account) => (
              <Card key={account.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={account.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {account.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-lg">{account.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{account.email}</p>
                      </div>
                    </div>
                    <StatusBadge status={account.status} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Linkedin className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-muted-foreground">{account.profileUrl}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">Connections</p>
                      <p className="font-semibold">{account.connections.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Daily Usage</p>
                      <p className="font-semibold">
                        {account.used}/{account.dailyLimit}
                      </p>
                    </div>
                  </div>

                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(account.used / account.dailyLimit) * 100}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">Active</span>
                      <Switch
                        checked={account.status === "active"}
                        onCheckedChange={() => toggleAccountStatus(account.id)}
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Settings className="w-4 h-4 mr-1" />
                      Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {accounts.length === 0 && (
            <div className="text-center py-12">
              <Linkedin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">No LinkedIn accounts connected</p>
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Account
              </Button>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
