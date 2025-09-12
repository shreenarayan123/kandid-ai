CREATE TABLE "campaign_settings" (
	"id" serial PRIMARY KEY NOT NULL,
	"campaign_id" integer NOT NULL,
	"autopilot_mode" boolean DEFAULT false NOT NULL,
	"request_without_personalization" boolean DEFAULT false NOT NULL,
	"selected_linkedin_accounts" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "linkedin_accounts" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"name" text NOT NULL,
	"username" text NOT NULL,
	"avatar" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "linkedin_accounts_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE "message_templates" (
	"id" serial PRIMARY KEY NOT NULL,
	"campaign_id" integer NOT NULL,
	"type" text NOT NULL,
	"subject" text,
	"content" text NOT NULL,
	"available_fields" jsonb,
	"schedule_days" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "campaign_templates" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "lead_activities" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "messages" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "campaign_templates" CASCADE;--> statement-breakpoint
DROP TABLE "lead_activities" CASCADE;--> statement-breakpoint
DROP TABLE "messages" CASCADE;--> statement-breakpoint
ALTER TABLE "campaigns" DROP CONSTRAINT "campaigns_userId_users_id_fk";
--> statement-breakpoint
ALTER TABLE "leads" DROP CONSTRAINT "leads_campaignId_campaigns_id_fk";
--> statement-breakpoint
ALTER TABLE "leads" DROP CONSTRAINT "leads_userId_users_id_fk";
--> statement-breakpoint
DROP INDEX "campaigns_user_idx";--> statement-breakpoint
DROP INDEX "campaigns_status_idx";--> statement-breakpoint
DROP INDEX "leads_campaign_idx";--> statement-breakpoint
DROP INDEX "leads_user_idx";--> statement-breakpoint
DROP INDEX "leads_status_idx";--> statement-breakpoint
DROP INDEX "leads_email_idx";--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "id" SET DATA TYPE serial;--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "id" DROP IDENTITY;--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "name" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "status" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "campaigns" ALTER COLUMN "status" SET DEFAULT 'draft';--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "id" SET DATA TYPE serial;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "id" DROP IDENTITY;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "name" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "title" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "company" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "email" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "avatar" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "status" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "leads" ALTER COLUMN "status" SET DEFAULT 'pending';--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" SET DATA TYPE serial;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "id" DROP IDENTITY;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "name" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "email" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "users" ALTER COLUMN "avatar" SET DATA TYPE text;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "user_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "total_leads" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "requests_sent" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "requests_accepted" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "requests_replied" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "connections_rejected" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "connections_accepted" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "messages_in_queue" integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "leads_contacted" numeric(5, 2) DEFAULT '0.00' NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "acceptance_rate" numeric(5, 2) DEFAULT '0.00' NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "reply_rate" numeric(5, 2) DEFAULT '0.00' NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "conversion_rate" numeric(5, 2) DEFAULT '0.00' NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "start_date" timestamp;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "created_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "campaigns" ADD COLUMN "updated_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "campaign_id" integer NOT NULL;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "last_contact" timestamp;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "linkedin_url" text;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "timeline" jsonb;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "additional_info" jsonb;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "created_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "leads" ADD COLUMN "updated_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "created_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN "updated_at" timestamp DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "campaign_settings" ADD CONSTRAINT "campaign_settings_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "linkedin_accounts" ADD CONSTRAINT "linkedin_accounts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "message_templates" ADD CONSTRAINT "message_templates_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "campaigns" ADD CONSTRAINT "campaigns_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_campaign_id_campaigns_id_fk" FOREIGN KEY ("campaign_id") REFERENCES "public"."campaigns"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "startDate";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "endDate";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "totalLeads";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "requestsSent";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "requestsAccepted";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "requestsReplied";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "connectionsRejected";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "connectionsAccepted";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "messagesInQueue";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "leadsContacted";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "acceptanceRate";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "replyRate";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "conversionRate";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "userId";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "createdAt";--> statement-breakpoint
ALTER TABLE "campaigns" DROP COLUMN "updatedAt";--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "linkedinUrl";--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "lastContactedAt";--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "campaignId";--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "userId";--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "createdAt";--> statement-breakpoint
ALTER TABLE "leads" DROP COLUMN "updatedAt";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "createdAt";--> statement-breakpoint
ALTER TABLE "users" DROP COLUMN "updatedAt";--> statement-breakpoint
DROP TYPE "public"."activity_type";--> statement-breakpoint
DROP TYPE "public"."campaign_status";--> statement-breakpoint
DROP TYPE "public"."lead_status";