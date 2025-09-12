export const campaigns = [
    {
    id: 1,
    name: "Just Herbs",
    status:["Draft", "active", "paused", "completed"],
    totalLeads: 20,
    requestsSent: 0,
    requestsAccepted: 0,
    requestsReplied: 0,
    connectionsRejected: 0,
    connectionsAccepted: 0,
    messagesInQueue: 0,
    createdAt: "2024-01-15",
  },
]

export const leads =[
    {
    id: 1,
    name: "Darshana G",
    title: "Senior Growth & Client Success",
    company: "Social Boat",
    email: "darshana@socialboat.com",
    campaign: "Social boat",
    status: ["pending", "contacted", "responded", "converted"],
    lastContact: "1 hr ago",
    avatar: "/placeholder.svg?height=40&width=40&text=DG",
    activity: 65,
  }
]

export const singleCampaign = {
  id: 1,
  name: "Just Herbs",
  status: "Active",
  startDate: "02/09/2025",
  totalLeads: 20,
  requestsSent: 0,
  requestsAccepted: 0,
  requestsReplied: 0,
  leadsContacted: 0.0,
  acceptanceRate: 0.0,
  replyRate: 0.0,
  conversionRate: 0.0,
}

// const signleLead =  {
//   id: number;
//   name: string;
//   title: string;
//   company: string;
//   email?: string;
//   campaign: string;
//   status: string;
//   lastContact: string;
//   avatar: string;
//   activity: number;
//   description?: string;
//   additionalInfo?: {
//     name: string;
//     email: string;
//     avatar: string;
//   };
//   timeline?: Array<{
//     type: string;
//     title: string;
//     message: string;
//     timestamp: string;
//     status: "completed" | "pending";
//   }>;
// }