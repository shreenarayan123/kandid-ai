'use client';

import React, { memo, useMemo } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from './ui/skeleton';

// Memoized loading skeleton for lead cards
export const LeadCardSkeleton = memo(function LeadCardSkeleton() {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Skeleton className="h-4 w-4 rounded" />
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-48" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
          <div className="space-y-2 text-right">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

// Memoized loading skeleton for campaign cards
export const CampaignCardSkeleton = memo(function CampaignCardSkeleton() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-6 w-12" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-6 w-16" />
          </div>
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-2 w-full" />
        </div>
      </CardContent>
    </Card>
  );
});

// Memoized table skeleton
export const TableSkeleton = memo(function TableSkeleton({ 
  rows = 5,
  columns = 4,
}: { 
  rows?: number; 
  columns?: number; 
}) {
  const skeletonRows = useMemo(() => 
    Array.from({ length: rows }, (_, i) => i), 
    [rows]
  );
  
  const skeletonColumns = useMemo(() => 
    Array.from({ length: columns }, (_, i) => i), 
    [columns]
  );

  return (
    <div className="space-y-4">
      {/* Table header skeleton */}
      <div className="flex space-x-4 p-4 border-b">
        {skeletonColumns.map((col) => (
          <Skeleton key={col} className="h-4 flex-1" />
        ))}
      </div>
      
      {/* Table rows skeleton */}
      {skeletonRows.map((row) => (
        <div key={row} className="flex space-x-4 p-4">
          {skeletonColumns.map((col) => (
            <Skeleton key={col} className="h-4 flex-1" />
          ))}
        </div>
      ))}
    </div>
  );
});

// Memoized stats skeleton
export const StatsSkeleton = memo(function StatsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: 4 }, (_, i) => (
        <Card key={i}>
          <CardContent className="p-6">
            <div className="space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-8 w-12" />
              <Skeleton className="h-3 w-24" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
});

// Memoized page loading skeleton
export const PageSkeleton = memo(function PageSkeleton() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>
      
      {/* Stats skeleton */}
      <StatsSkeleton />
      
      {/* Content skeleton */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-32" />
            <div className="flex space-x-2">
              <Skeleton className="h-9 w-24" />
              <Skeleton className="h-9 w-20" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <TableSkeleton rows={8} columns={5} />
        </CardContent>
      </Card>
    </div>
  );
});

// Memoized avatar component with optimizations
export const OptimizedAvatar = memo(function OptimizedAvatar({
  src,
  name,
  size = 'default',
  className = '',
}: {
  src?: string;
  name: string;
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}) {
  const sizeClasses = useMemo(() => {
    switch (size) {
      case 'sm': return 'h-8 w-8 text-xs';
      case 'lg': return 'h-16 w-16 text-lg';
      default: return 'h-12 w-12 text-sm';
    }
  }, [size]);

  const initials = useMemo(() => 
    name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
    [name]
  );

  return (
    <Avatar className={`${sizeClasses} ${className}`}>
      {src && (
        <img
          src={src}
          alt={name}
          className="aspect-square h-full w-full object-cover"
          loading="lazy"
        />
      )}
      <AvatarFallback className="bg-blue-100 text-blue-600">
        {initials}
      </AvatarFallback>
    </Avatar>
  );
});

// Memoized loading spinner
export const LoadingSpinner = memo(function LoadingSpinner({
  size = 'default',
  className = '',
}: {
  size?: 'sm' | 'default' | 'lg';
  className?: string;
}) {
  const sizeClasses = useMemo(() => {
    switch (size) {
      case 'sm': return 'h-4 w-4';
      case 'lg': return 'h-8 w-8';
      default: return 'h-6 w-6';
    }
  }, [size]);

  return (
    <div className={`animate-spin rounded-full border-2 border-gray-300 border-t-blue-600 ${sizeClasses} ${className}`} />
  );
});

// Memoized empty state component
export const EmptyState = memo(function EmptyState({
  title,
  description,
  action,
  icon: Icon,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="flex flex-col items-center justify-center h-64 text-center">
      {Icon && <Icon className="h-12 w-12 text-gray-400 mb-4" />}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      {description && (
        <p className="text-gray-600 mb-4 max-w-md">{description}</p>
      )}
      {action}
    </div>
  );
});