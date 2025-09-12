'use server';

import { db } from '@/db';
import { campaigns, leads } from '@/db/schema';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { eq, sql, desc } from 'drizzle-orm';

export async function getCampaigns() {
  try {
    // Get the authenticated session
    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session) {
      throw new Error('Unauthorized - Please sign in');
    }

    // Fetch campaigns for the authenticated user with lead counts
    const campaignsWithStats = await db
      .select({
        id: campaigns.id,
        name: campaigns.name,
        status: campaigns.status,
        userId: campaigns.userId,
        totalLeads: campaigns.totalLeads,
        requestsSent: campaigns.requestsSent,
        requestsAccepted: campaigns.requestsAccepted,
        requestsReplied: campaigns.requestsReplied,
        connectionsRejected: campaigns.connectionsRejected,
        connectionsAccepted: campaigns.connectionsAccepted,
        messagesInQueue: campaigns.messagesInQueue,
        leadsContacted: campaigns.leadsContacted,
        acceptanceRate: campaigns.acceptanceRate,
        replyRate: campaigns.replyRate,
        conversionRate: campaigns.conversionRate,
        startDate: campaigns.startDate,
        createdAt: campaigns.createdAt,
        updatedAt: campaigns.updatedAt,
        // Count actual leads in the database
        actualLeadCount: sql<number>`COUNT(${leads.id})`.as('actualLeadCount'),
      })
      .from(campaigns)
      .leftJoin(leads, eq(campaigns.id, leads.campaignId))
      .where(eq(campaigns.userId, session.user.id))
      .groupBy(campaigns.id)
      .orderBy(desc(campaigns.createdAt));

    return {
      success: true,
      data: campaignsWithStats,
    };
  } catch (error) {
    console.error('Error fetching campaigns:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch campaigns',
      data: [],
    };
  }
}

export async function getCampaignById(campaignId: string) {
  try {
    // Get the authenticated session
    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session) {
      throw new Error('Unauthorized - Please sign in');
    }

    // Fetch specific campaign with lead count
    const campaignWithStats = await db
      .select({
        id: campaigns.id,
        name: campaigns.name,
        status: campaigns.status,
        userId: campaigns.userId,
        totalLeads: campaigns.totalLeads,
        requestsSent: campaigns.requestsSent,
        requestsAccepted: campaigns.requestsAccepted,
        requestsReplied: campaigns.requestsReplied,
        connectionsRejected: campaigns.connectionsRejected,
        connectionsAccepted: campaigns.connectionsAccepted,
        messagesInQueue: campaigns.messagesInQueue,
        leadsContacted: campaigns.leadsContacted,
        acceptanceRate: campaigns.acceptanceRate,
        replyRate: campaigns.replyRate,
        conversionRate: campaigns.conversionRate,
        startDate: campaigns.startDate,
        createdAt: campaigns.createdAt,
        updatedAt: campaigns.updatedAt,
        // Count actual leads in the database
        actualLeadCount: sql<number>`COUNT(${leads.id})`.as('actualLeadCount'),
      })
      .from(campaigns)
      .leftJoin(leads, eq(campaigns.id, leads.campaignId))
      .where(eq(campaigns.id, campaignId))
      .groupBy(campaigns.id)
      .limit(1);

    if (campaignWithStats.length === 0) {
      throw new Error('Campaign not found');
    }

    // Verify the campaign belongs to the authenticated user
    if (campaignWithStats[0].userId !== session.user.id) {
      throw new Error('Unauthorized - Access denied');
    }

    return {
      success: true,
      data: campaignWithStats[0],
    };
  } catch (error) {
    console.error('Error fetching campaign:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch campaign',
      data: null,
    };
  }
}