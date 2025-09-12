'use client';

import React from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ErrorFallbackProps {
  error: Error;
  resetErrorBoundary: () => void;
}

function ErrorFallback({ error, resetErrorBoundary }: ErrorFallbackProps) {
  return (
    <Card className="w-full max-w-lg mx-auto my-8">
      <CardHeader>
        <CardTitle className="flex items-center text-red-600">
          <AlertTriangle className="h-5 w-5 mr-2" />
          Something went wrong
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-md font-mono">
          {error.message}
        </div>
        
        <div className="space-y-2">
          <p className="text-sm text-gray-600">
            We encountered an unexpected error. This has been logged and our team will investigate.
          </p>
          
          <div className="flex space-x-2">
            <Button
              onClick={resetErrorBoundary}
              size="sm"
              className="flex items-center"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Try again
            </Button>
            
            <Button
              onClick={() => window.location.reload()}
              variant="outline"
              size="sm"
            >
              Reload page
            </Button>
          </div>
        </div>
        
        {process.env.NODE_ENV === 'development' && (
          <details className="text-xs">
            <summary className="cursor-pointer text-gray-500 hover:text-gray-700">
              Error details (development only)
            </summary>
            <pre className="mt-2 p-2 bg-red-50 text-red-800 rounded text-xs overflow-auto">
              {error.stack}
            </pre>
          </details>
        )}
      </CardContent>
    </Card>
  );
}

interface QueryErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<ErrorFallbackProps>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

export function QueryErrorBoundary({ 
  children, 
  fallback: Fallback = ErrorFallback,
  onError,
}: QueryErrorBoundaryProps) {
  return (
    <ErrorBoundary
      FallbackComponent={Fallback}
      onError={(error: Error, errorInfo: React.ErrorInfo) => {
        // Log error to console in development
        if (process.env.NODE_ENV === 'development') {
          console.error('Query Error Boundary caught an error:', error, errorInfo);
        }
        
        // Call custom error handler if provided
        onError?.(error, errorInfo);
        
        // TODO: Send error to logging service in production
        // logErrorToService(error, errorInfo);
      }}
      onReset={() => {
        // Clear any cached error state
        window.location.hash = '';
      }}
    >
      {children}
    </ErrorBoundary>
  );
}

// Specialized error boundary for data fetching
export function DataErrorBoundary({ children }: { children: React.ReactNode }) {
  return (
    <QueryErrorBoundary
      fallback={({ error, resetErrorBoundary }) => (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Failed to load data
            </h3>
            <p className="text-gray-600 mb-4 max-w-md">
              {error.message.includes('Unauthorized') 
                ? 'Please sign in to access this data'
                : 'We encountered an error while loading the data. Please try again.'
              }
            </p>
            <Button onClick={resetErrorBoundary} size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </div>
        </div>
      )}
    >
      {children}
    </QueryErrorBoundary>
  );
}