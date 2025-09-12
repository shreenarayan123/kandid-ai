# Database Setup Guide

This project uses **Drizzle ORM** with **PostgreSQL** for database management.

## Database Schema Overview

### Core Tables

1. **users** - User authentication and profile data (Better Auth compatible)
2. **campaigns** - Lead generation campaigns with metrics
3. **leads** - Individual leads with contact information and status
4. **lead_activities** - Timeline of activities for each lead
5. **messages** - LinkedIn messages between users and leads
6. **campaign_templates** - Message templates for campaigns

### Key Features

- **Foreign Key Relationships** with cascade deletes
- **Database Indexes** for optimized queries
- **TypeScript Types** auto-generated from schema
- **Enum Types** for status fields
- **Timestamp Tracking** for created/updated dates

## Setup Instructions

### 1. Environment Configuration

Copy the example environment file:
```bash
cp .env.example .env.local
```

Update `.env.local` with your database credentials:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/kandid_ai"
```

### 2. Database Commands

Generate migration files:
```bash
npm run db:generate
```

Push schema changes to database:
```bash
npm run db:push
```

Run migrations:
```bash
npm run db:migrate
```

Open Drizzle Studio (database GUI):
```bash
npm run db:studio
```

### 3. Seed Database with Sample Data

Create a seed script in your package.json or run directly:
```bash
npm run tsx src/db/seed.ts
```

## Schema Details

### Users Table
```typescript
{
  id: number (auto-increment)
  name: string
  email: string (unique)
  avatar?: string
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Campaigns Table
```typescript
{
  id: number (auto-increment)
  name: string
  status: 'draft' | 'active' | 'paused' | 'completed'
  startDate?: timestamp
  endDate?: timestamp
  totalLeads: number (default: 0)
  requestsSent: number (default: 0)
  requestsAccepted: number (default: 0)
  requestsReplied: number (default: 0)
  connectionsRejected: number (default: 0)
  connectionsAccepted: number (default: 0)
  messagesInQueue: number (default: 0)
  leadsContacted: decimal (percentage)
  acceptanceRate: decimal (percentage)
  replyRate: decimal (percentage)
  conversionRate: decimal (percentage)
  userId: number (FK to users)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Leads Table
```typescript
{
  id: number (auto-increment)
  name: string
  title?: string
  company?: string
  email?: string
  linkedinUrl?: string
  avatar?: string
  status: 'pending' | 'contacted' | 'responded' | 'converted'
  activity: number (0-100 score)
  lastContactedAt?: timestamp
  description?: text
  campaignId: number (FK to campaigns)
  userId: number (FK to users)
  createdAt: timestamp
  updatedAt: timestamp
}
```

### Lead Activities Table
```typescript
{
  id: number (auto-increment)
  leadId: number (FK to leads)
  type: 'connection_request' | 'message_sent' | 'response_received' | 'converted'
  title: string
  message?: text
  status: string (default: 'completed')
  metadata?: text (JSON string)
  createdAt: timestamp
}
```

## Relationships

- **User** → **Campaigns** (one-to-many)
- **User** → **Leads** (one-to-many)  
- **Campaign** → **Leads** (one-to-many)
- **Lead** → **Activities** (one-to-many)
- **Lead** → **Messages** (one-to-many)
- **Campaign** → **Templates** (one-to-many)

## Usage Examples

### Query Examples

```typescript
import { db } from '@/db';
import { campaignsTable, leadsTable, eq, desc } from 'drizzle-orm';

// Get all campaigns for a user
const userCampaigns = await db
  .select()
  .from(campaignsTable)
  .where(eq(campaignsTable.userId, userId));

// Get leads with campaign info
const leadsWithCampaigns = await db
  .select()
  .from(leadsTable)
  .leftJoin(campaignsTable, eq(leadsTable.campaignId, campaignsTable.id))
  .where(eq(leadsTable.userId, userId))
  .orderBy(desc(leadsTable.lastContactedAt));

// Get campaign with lead count
const campaignStats = await db
  .select({
    id: campaignsTable.id,
    name: campaignsTable.name,
    leadCount: count(leadsTable.id)
  })
  .from(campaignsTable)
  .leftJoin(leadsTable, eq(campaignsTable.id, leadsTable.campaignId))
  .groupBy(campaignsTable.id);
```

### Insert Examples

```typescript
// Create new campaign
const newCampaign = await db.insert(campaignsTable).values({
  name: 'New Campaign',
  status: 'draft',
  userId: userId,
}).returning();

// Create new lead
const newLead = await db.insert(leadsTable).values({
  name: 'John Doe',
  title: 'CEO',
  company: 'Company Inc',
  email: 'john@company.com',
  campaignId: campaignId,
  userId: userId,
}).returning();
```

## Database Migrations

When you modify the schema:

1. Update `src/db/schema.ts`
2. Run `npm run db:generate` to create migration files
3. Run `npm run db:migrate` to apply migrations
4. Update your TypeScript types

## Troubleshooting

### Common Issues

1. **Connection Issues**: Check your DATABASE_URL format
2. **Migration Errors**: Ensure database exists before running migrations
3. **Type Errors**: Regenerate types after schema changes

### Reset Database

To completely reset your database:
```bash
npm run db:drop
npm run db:push
npm run tsx src/db/seed.ts
```
