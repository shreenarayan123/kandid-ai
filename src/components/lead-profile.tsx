"use client";

import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { X, Megaphone, Clock,  Trash2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

interface Lead {
  id: string;
  name: string;
  title?: string;
  company?: string;
  email?: string;
  campaignId: string;
  campaignName: string;
  status: string;
  lastContact?: string;
  avatar?: string;
  activity: number;
  description?: string;
  linkedinUrl?: string;
  timeline?: Array<{
    type: string;
    title: string;
    message: string;
    timestamp: string;
    status: "completed" | "pending";
  }>;
  additionalInfo?: {
    name?: string;
    email?: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
}

interface LeadProfileProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
}

export function LeadProfile({ lead, isOpen, onClose }: LeadProfileProps) {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      setIsAnimating(false);
      setTimeout(() => setShouldRender(false), 300);
    }
  }, [isOpen]);

  if (!lead || !shouldRender) return null;

  const toggleExpanded = (index: number) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className={`flex-1 bg-black/20 transition-opacity duration-300 ${
          isAnimating ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`w-1/3 bg-white shadow-xl border-l border-border flex flex-col transform transition-transform duration-300 ease-out ${
          isAnimating ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            Lead Profile
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="flex items-center w-[90%] gap-3">
            <Avatar className="h-13 w-13">
              <AvatarImage src={"/user.jpg"} />
              <AvatarFallback className="bg-primary/10 text-primary text-lg">
                {lead.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            {/* Lead Header */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-foreground">
                  {lead.name}
                </h3>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {lead.description ||
                  "Professional profile - view LinkedIn for more details"}
              </p>

              <div className="flex items-center  ">
                <div className=" flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className="bg-gray-100 text-gray-700 border-gray-200"
                  >
                    <Megaphone className="w-4 h-4 mr-2" />
                    {lead.campaignName}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      lead.status === 'pending' 
                        ? "bg-orange-100 text-orange-700 border-orange-200"
                        : lead.status === 'contacted'
                        ? "bg-blue-100 text-blue-700 border-blue-200"  
                        : lead.status === 'responded'
                        ? "bg-green-100 text-green-700 border-green-200"
                        : "bg-purple-100 text-purple-700 border-purple-200"
                    }
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                  </Badge>
                </div>
              </div>
            </div>
            <div className="relative bottom-14"> <Trash2 className="h-4 w-4 text-red-400" /></div>
          </div>

          {/* Additional Profile Info */}
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Additional Profile Info</AccordionTrigger>
              <AccordionContent>
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={lead.additionalInfo?.avatar || "/user.jpg"} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {lead.additionalInfo?.name 
                        ? lead.additionalInfo.name.split(" ").map(n => n[0]).join("")
                        : lead.name.split(" ").map(n => n[0]).join("")
                      }
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-sm text-foreground">
                      {lead.additionalInfo?.name || lead.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {lead.additionalInfo?.email || lead.email || "No email available"}
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Timeline */}
          <div className="space-y-4">
            {(lead.timeline && lead.timeline.length > 0 ? lead.timeline : [
              {
                type: "invitation",
                title: "Invitation Request",
                message: "Connection request sent via LinkedIn",
                timestamp: lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : "Recently",
                status: "completed" as const,
              },
              {
                type: "connection",
                title: "Connection Status",
                message: `Status: ${lead.status}`,
                timestamp: lead.lastContact ? new Date(lead.lastContact).toLocaleDateString() : "Pending",
                status: lead.status === 'converted' || lead.status === 'responded' ? "completed" as const : "pending" as const,
              },
            ]).map((item, index) => (
              <div key={index} className="flex space-x-3">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      item.status === "completed"
                        ? "bg-blue-500 border-blue-500"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    {item.status === "completed" && (
                      <div className="w-2 h-2 bg-white rounded-full" />
                    )}
                  </div>
                  {index < (lead.timeline && lead.timeline.length > 0 ? lead.timeline : [
                    {
                      type: "invitation",
                      title: "Invitation Request", 
                      message: "Connection request sent via LinkedIn",
                      timestamp: lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : "Recently",
                      status: "completed" as const,
                    },
                    {
                      type: "connection",
                      title: "Connection Status",
                      message: `Status: ${lead.status}`,
                      timestamp: lead.lastContact ? new Date(lead.lastContact).toLocaleDateString() : "Pending", 
                      status: lead.status === 'converted' || lead.status === 'responded' ? "completed" as const : "pending" as const,
                    },
                  ]).length - 1 && (
                    <div className="w-0.5 h-8 bg-gray-200 mt-2" />
                  )}
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h5 className="font-medium text-sm text-blue-600">
                      {item.title}
                    </h5>
                    {item.message.length > 50 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleExpanded(index)}
                        className="text-xs text-blue-600 hover:text-white p-1 h-auto"
                      >
                        {expandedItems.includes(index)
                          ? "See Less"
                          : "See More"}
                      </Button>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    {item.type === "invitation" ? "Message: " : ""}
                    {expandedItems.includes(index) || item.message.length <= 50
                      ? item.message
                      : `${item.message.substring(0, 50)}...`}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {item.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
