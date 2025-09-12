'use client';

import React, { useEffect, useRef, useCallback } from 'react';
import { useInfiniteLeads } from '@/hooks/use-leads';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Loader2, ChevronRight, Mail, Building, Calendar } from 'lucide-react';
import { useSelectionStore, useUIStore } from '@/store';
import { formatDistanceToNow } from 'date-fns';

interface InfiniteLeadsTableProps {
  className?: string;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'pending':
      return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
    case 'contacted':
      return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
    case 'responded':
      return 'bg-green-100 text-green-800 hover:bg-green-200';
    case 'converted':
      return 'bg-purple-100 text-purple-800 hover:bg-purple-200';
    default:
      return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
  }
};

export function InfiniteLeadsTable({ className }: InfiniteLeadsTableProps) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteLeads();

  const { selectedLeads, toggleLeadSelection } = useSelectionStore();
  const { openLeadDetailSheet } = useUIStore();
  
  const observerRef = useRef<IntersectionObserver>();
  const lastLeadElementRef = useRef<HTMLDivElement>(null);

  // Infinite scroll logic
  const lastLeadRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (isFetchingNextPage) return;
      if (observerRef.current) observerRef.current.disconnect();
      
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasNextPage) {
          fetchNextPage();
        }
      }, {
        threshold: 0.1,
        rootMargin: '100px',
      });
      
      if (node) observerRef.current.observe(node);
    },
    [isFetchingNextPage, fetchNextPage, hasNextPage]
  );

  // Cleanup observer on unmount
  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Flatten all pages of data
  const allLeads = data?.pages.flatMap(page => page.data) ?? [];
  const totalCount = data?.pages[0]?.pagination.total ?? 0;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        <span className="ml-2 text-gray-600">Loading leads...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-600 mb-2">Error loading leads</p>
          <p className="text-gray-500 text-sm">
            {error instanceof Error ? error.message : 'Something went wrong'}
          </p>
        </div>
      </div>
    );
  }

  if (allLeads.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-gray-600 mb-2">No leads found</p>
          <p className="text-gray-500 text-sm">Try adjusting your filters or create a new lead</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Results count */}
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-600">
          Showing {allLeads.length} of {totalCount} leads
        </p>
        {selectedLeads.size > 0 && (
          <p className="text-sm text-blue-600">
            {selectedLeads.size} lead{selectedLeads.size !== 1 ? 's' : ''} selected
          </p>
        )}
      </div>

      {/* Leads list */}
      <div className="space-y-3">
        {allLeads.map((lead, index) => {
          const isSelected = selectedLeads.has(lead.id);
          const isLast = index === allLeads.length - 1;
          
          return (
            <Card
              key={lead.id}
              ref={isLast ? lastLeadRef : null}
              className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                isSelected ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-gray-50'
              }`}
              onClick={() => openLeadDetailSheet(lead.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {/* Selection checkbox */}
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => {
                        e.stopPropagation();
                        toggleLeadSelection(lead.id);
                      }}
                      className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    
                    {/* Avatar */}
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={lead.avatar || undefined} alt={lead.name} />
                      <AvatarFallback className="bg-blue-100 text-blue-600">
                        {lead.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    
                    {/* Lead info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-semibold text-gray-900 truncate">
                          {lead.name}
                        </h3>
                        <Badge className={getStatusColor(lead.status)}>
                          {lead.status}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        {lead.title && (
                          <span className="truncate">{lead.title}</span>
                        )}
                        {lead.company && (
                          <span className="flex items-center">
                            <Building className="h-3 w-3 mr-1" />
                            {lead.company}
                          </span>
                        )}
                        {lead.email && (
                          <span className="flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {lead.email}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-400">
                        <span className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          Added {formatDistanceToNow(new Date(lead.createdAt), { addSuffix: true })}
                        </span>
                        {lead.lastContact && (
                          <span>
                            Last contacted {formatDistanceToNow(new Date(lead.lastContact), { addSuffix: true })}
                          </span>
                        )}
                        <span className="flex items-center">
                          Activity: {lead.activity}/100
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Campaign info and arrow */}
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {lead.campaignName}
                      </p>
                      <p className="text-xs text-gray-500">
                        {lead.campaignStatus}
                      </p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-gray-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Loading indicator for pagination */}
      {isFetchingNextPage && (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
          <span className="ml-2 text-gray-600">Loading more leads...</span>
        </div>
      )}

      {/* End of results indicator */}
      {!hasNextPage && allLeads.length > 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm">You've reached the end of the list</p>
        </div>
      )}
    </div>
  );
}