import { pgTable, serial, text, integer, timestamp, boolean, decimal, jsonb } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { user } from '../../auth-schema';

// Users table (handled by Better Auth, but we'll define for relations)

// Campaigns table
export const campaigns = pgTable('campaigns', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  status: text('status', { enum: ['draft', 'active', 'paused', 'completed'] }).default('draft').notNull(),
  userId: text('user_id').references(() => user.id).notNull(),
  
  // Campaign metrics
  totalLeads: integer('total_leads').default(0).notNull(),
  requestsSent: integer('requests_sent').default(0).notNull(),
  requestsAccepted: integer('requests_accepted').default(0).notNull(),
  requestsReplied: integer('requests_replied').default(0).notNull(),
  connectionsRejected: integer('connections_rejected').default(0).notNull(),
  connectionsAccepted: integer('connections_accepted').default(0).notNull(),
  messagesInQueue: integer('messages_in_queue').default(0).notNull(),
  
  // Campaign progress rates
  leadsContacted: decimal('leads_contacted', { precision: 5, scale: 2 }).default('0.00').notNull(),
  acceptanceRate: decimal('acceptance_rate', { precision: 5, scale: 2 }).default('0.00').notNull(),
  replyRate: decimal('reply_rate', { precision: 5, scale: 2 }).default('0.00').notNull(),
  conversionRate: decimal('conversion_rate', { precision: 5, scale: 2 }).default('0.00').notNull(),
  
  startDate: timestamp('start_date'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Leads table
export const leads = pgTable('leads', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  title: text('title'),
  company: text('company'),
  email: text('email'),
  avatar: text('avatar'),
  
  // Campaign relationship
  campaignId: text('campaign_id').references(() => campaigns.id).notNull(),
  
  // Lead status and activity
  status: text('status', { enum: ['pending', 'contacted', 'responded', 'converted'] }).default('pending').notNull(),
  activity: integer('activity').default(0).notNull(), // Activity score 0-100
  lastContact: timestamp('last_contact'),
  
  // Additional lead info
  description: text('description'),
  linkedinUrl: text('linkedin_url'),
  
  // Timeline data stored as JSON
  timeline: jsonb('timeline').$type<Array<{
    type: string;
    title: string;
    message: string;
    timestamp: string;
    status: 'completed' | 'pending';
  }>>(),
  
  // Additional contact info stored as JSON
  additionalInfo: jsonb('additional_info').$type<{
    name?: string;
    email?: string;
    avatar?: string;
  }>(),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Message Templates table
export const messageTemplates = pgTable('message_templates', {
  id: text('id').primaryKey(),
  campaignId: text('campaign_id').references(() => campaigns.id).notNull(),
  
  type: text('type', { enum: ['request', 'connection', 'followup1', 'followup2'] }).notNull(),
  subject: text('subject'),
  content: text('content').notNull(),
  
  // Available personalization fields
  availableFields: jsonb('available_fields').$type<string[]>(),
  
  // Scheduling for follow-ups
  scheduleDays: integer('schedule_days'),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Campaign Settings table
export const campaignSettings = pgTable('campaign_settings', {
  id: text('id').primaryKey(),
  campaignId: text('campaign_id').references(() => campaigns.id).notNull(),
  
  // AutoPilot settings
  autopilotMode: boolean('autopilot_mode').default(false).notNull(),
  requestWithoutPersonalization: boolean('request_without_personalization').default(false).notNull(),
  
  // LinkedIn account assignments
  selectedLinkedinAccounts: jsonb('selected_linkedin_accounts').$type<string[]>(),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// LinkedIn Accounts table
export const linkedinAccounts = pgTable('linkedin_accounts', {
  id: text('id').primaryKey(),
  userId: text('user_id').references(() => user.id).notNull(),
  
  name: text('name').notNull(),
  username: text('username').notNull().unique(),
  avatar: text('avatar'),
  isActive: boolean('is_active').default(true).notNull(),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(user, ({ many }) => ({
  campaigns: many(campaigns),
  linkedinAccounts: many(linkedinAccounts),
}));

export const campaignsRelations = relations(campaigns, ({ one, many }) => ({
  user: one(user, {
    fields: [campaigns.userId],
    references: [user.id],
  }),
  leads: many(leads),
  messageTemplates: many(messageTemplates),
  settings: one(campaignSettings, {
    fields: [campaigns.id],
    references: [campaignSettings.campaignId],
  }),
}));

export const leadsRelations = relations(leads, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [leads.campaignId],
    references: [campaigns.id],
  }),
}));

export const messageTemplatesRelations = relations(messageTemplates, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [messageTemplates.campaignId],
    references: [campaigns.id],
  }),
}));

export const campaignSettingsRelations = relations(campaignSettings, ({ one }) => ({
  campaign: one(campaigns, {
    fields: [campaignSettings.campaignId],
    references: [campaigns.id],
  }),
}));

export const linkedinAccountsRelations = relations(linkedinAccounts, ({ one }) => ({
  user: one(user, {
    fields: [linkedinAccounts.userId],
    references: [user.id],
  }),
}));

// TypeScript types for better type safety
export type User = typeof user.$inferSelect;
export type NewUser = typeof user.$inferInsert;
export type Campaign = typeof campaigns.$inferSelect;
export type NewCampaign = typeof campaigns.$inferInsert;

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;

export type MessageTemplate = typeof messageTemplates.$inferSelect;
export type NewMessageTemplate = typeof messageTemplates.$inferInsert;

export type CampaignSettings = typeof campaignSettings.$inferSelect;
export type NewCampaignSettings = typeof campaignSettings.$inferInsert;

export type LinkedinAccount = typeof linkedinAccounts.$inferSelect;
export type NewLinkedinAccount = typeof linkedinAccounts.$inferInsert;