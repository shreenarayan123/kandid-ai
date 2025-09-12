// Export all server actions from a central location
export * from './campaigns';
export * from './leads';

// Utility types for server action responses
export type ServerActionResponse<T> = {
  success: true;
  data: T;
} | {
  success: false;
  error: string;
  data: T extends any[] ? [] : null;
};

// Common error handler for server actions
export function handleServerActionError(error: unknown, fallbackMessage: string) {
  console.error('Server action error:', error);
  
  if (error instanceof Error) {
    return {
      success: false as const,
      error: error.message,
    };
  }
  
  return {
    success: false as const,
    error: fallbackMessage,
  };
}