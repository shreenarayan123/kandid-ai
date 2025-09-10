"use client";

import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { X, Heart, ChevronUp, Megaphone, Clock, Trash, Trash2 } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

interface Lead {
  id: number;
  name: string;
  title: string;
  company: string;
  email?: string;
  campaign: string;
  status: string;
  lastContact: string;
  avatar: string;
  activity: number;
  description?: string;
  additionalInfo?: {
    name: string;
    email: string;
    avatar: string;
  };
  timeline?: Array<{
    type: string;
    title: string;
    message: string;
    timestamp: string;
    status: "completed" | "pending";
  }>;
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

  const defaultTimeline = [
    {
      type: "invitation",
      title: "Invitation Request",
      message:
        "Hi Sunil, I'm building consultative AI salespersons for personal care brands with the guarantee to boost your D2C revenue by min of 2x. Would love to connect if you're open to exploring this for Just Herbs!",
      timestamp: "2 days ago",
      status: "completed" as const,
    },
    {
      type: "connection",
      title: "Connection Status",
      message: "Check connection status",
      timestamp: "1 day ago",
      status: "pending" as const,
    },
    {
      type: "acceptance",
      title: "Connection Acceptance Message",
      message:
        "Awesome to connect, Sunil! Allow me to explain Kandid a bit: So these are consultative salespersons that engage with visitors on your website and help them with product recommendations based on their preferences/concerns. Here's a video to help you visualise it better: https://youtu.be/J1Xwg-vr6",
      timestamp: "1 day ago",
      status: "completed" as const,
    },
    {
      type: "followup",
      title: "Follow Up",
      message: "Message sent",
      timestamp: "12 hours ago",
      status: "pending" as const,
    },
  ];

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
                  "Helping Fashion & Lifestyle Brands to Skyrocket their D2C Revenue with AI-Powered Salespersons on their Website. Book a Demo to know more!"}
              </p>

              <div className="flex items-center  ">
                <div className=" flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className="bg-gray-100 text-gray-700 border-gray-200"
                  >
                    <Megaphone className="w-4 h-4 mr-2" />
                    {lead.campaign}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="bg-purple-100 text-purple-700 border-purple-200"
                  >
                    <Clock className="w-4 h-4 mr-2" />
                    Pending Approval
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
                    <AvatarImage src="/user.jpg" />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      BA
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium text-sm text-foreground">
                      {lead.additionalInfo?.name || "Bhavya Arora"}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {lead.additionalInfo?.email ||
                        "bhavyaarora199.na@gmail.com"}
                    </div>
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          {/* Timeline */}
          <div className="space-y-4">
            {defaultTimeline.map((item, index) => (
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
                  {index < defaultTimeline.length - 1 && (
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
                        className="text-xs text-blue-600 hover:text-blue-700 p-0 h-auto"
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
