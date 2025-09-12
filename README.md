# Kandid AI - LinkedIn Lead Generation CRM

A modern CRM dashboard for managing LinkedIn lead generation campaigns with comprehensive state management and optimized performance.

## Features

- **Campaign Management**: Create and track LinkedIn outreach campaigns
- **Lead Tracking**: Monitor leads with status progression and activity tracking
- **Real-time Dashboard**: Live statistics and performance metrics
- **Advanced Filtering**: Search and filter campaigns and leads by multiple criteria
- **Infinite Scrolling**: Optimized data loading with pagination
- **State Persistence**: Filters and preferences saved across sessions

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **State Management**: TanStack Query v5 + Zustand
- **Database**: PostgreSQL with Drizzle ORM
- **Hosting**: Neon Database
- **UI Components**: Radix UI primitives

## Getting Started

1. **Clone and install dependencies**
   ```bash
   git clone <repository-url>
   cd kandid-ai
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   # Add your database URL and other environment variables
   ```

3. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/          # Reusable UI components
├── hooks/              # Custom React Query hooks
├── store/              # Zustand state stores
├── db/                 # Database schema and migrations
└── lib/                # Utilities and configurations
```

## Key Features

- **Optimistic Updates**: Instant UI feedback with server synchronization
- **Error Boundaries**: Robust error handling and user feedback
- **Performance Optimized**: React.memo, infinite queries, and efficient filtering
- **Type Safe**: Full TypeScript coverage with Drizzle schema types
