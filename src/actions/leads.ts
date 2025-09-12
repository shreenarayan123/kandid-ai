'use server';

import { db } from '@/db';
import { leads, campaigns } from '@/db/schema';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { eq, desc, and, sql, SQL } from 'drizzle-orm';

export async function getLeads(campaignId?: string) {
  try {
    // Get the authenticated session
    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session) {
      throw new Error('Unauthorized - Please sign in');
    }

    // Build where conditions
    let whereConditions = eq(campaigns.userId, session.user.id);

    // Filter by specific campaign if provided
    if (campaignId) {
      whereConditions = and(
        eq(campaigns.userId, session.user.id),
        eq(leads.campaignId, campaignId)
      ) as SQL<unknown>;
    }

    const leadsData = await db
      .select({
        // Lead details
        id: leads.id,
        name: leads.name,
        title: leads.title,
        company: leads.company,
        email: leads.email,
        avatar: leads.avatar,
        campaignId: leads.campaignId,
        status: leads.status,
        activity: leads.activity,
        lastContact: leads.lastContact,
        description: leads.description,
        linkedinUrl: leads.linkedinUrl,
        timeline: leads.timeline,
        additionalInfo: leads.additionalInfo,
        createdAt: leads.createdAt,
        updatedAt: leads.updatedAt,
        // Campaign details
        campaignName: campaigns.name,
        campaignStatus: campaigns.status,
      })
      .from(leads)
      .innerJoin(campaigns, eq(leads.campaignId, campaigns.id))
      .where(whereConditions)
      .orderBy(desc(leads.createdAt));

    return {
      success: true,
      data: leadsData,
    };
  } catch (error) {
    console.error('Error fetching leads:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch leads',
      data: [],
    };
  }
}

export async function getLeadById(leadId: string) {
  try {
    // Get the authenticated session
    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session) {
      throw new Error('Unauthorized - Please sign in');
    }

    // Fetch specific lead with campaign details
    const leadData = await db
      .select({
        // Lead details
        id: leads.id,
        name: leads.name,
        title: leads.title,
        company: leads.company,
        email: leads.email,
        avatar: leads.avatar,
        campaignId: leads.campaignId,
        status: leads.status,
        activity: leads.activity,
        lastContact: leads.lastContact,
        description: leads.description,
        linkedinUrl: leads.linkedinUrl,
        timeline: leads.timeline,
        additionalInfo: leads.additionalInfo,
        createdAt: leads.createdAt,
        updatedAt: leads.updatedAt,
        // Campaign details
        campaignName: campaigns.name,
        campaignStatus: campaigns.status,
      })
      .from(leads)
      .innerJoin(campaigns, eq(leads.campaignId, campaigns.id))
      .where(
        and(
          eq(leads.id, leadId),
          eq(campaigns.userId, session.user.id)
        )
      )
      .limit(1);

    if (leadData.length === 0) {
      throw new Error('Lead not found or access denied');
    }

    return {
      success: true,
      data: leadData[0],
    };
  } catch (error) {
    console.error('Error fetching lead:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch lead',
      data: null,
    };
  }
}

export async function getLeadsByStatus(status: 'pending' | 'contacted' | 'responded' | 'converted', campaignId?: string) {
  try {
    // Get the authenticated session
    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session) {
      throw new Error('Unauthorized - Please sign in');
    }

    let whereConditions = and(
      eq(campaigns.userId, session.user.id),
      eq(leads.status, status)
    );

    // Add campaign filter if provided
    if (campaignId) {
      whereConditions = and(
        whereConditions,
        eq(leads.campaignId, campaignId)
      );
    }

    const leadsData = await db
      .select({
        // Lead details
        id: leads.id,
        name: leads.name,
        title: leads.title,
        company: leads.company,
        email: leads.email,
        avatar: leads.avatar,
        campaignId: leads.campaignId,
        status: leads.status,
        activity: leads.activity,
        lastContact: leads.lastContact,
        description: leads.description,
        linkedinUrl: leads.linkedinUrl,
        timeline: leads.timeline,
        additionalInfo: leads.additionalInfo,
        createdAt: leads.createdAt,
        updatedAt: leads.updatedAt,
        // Campaign details
        campaignName: campaigns.name,
        campaignStatus: campaigns.status,
      })
      .from(leads)
      .innerJoin(campaigns, eq(leads.campaignId, campaigns.id))
      .where(whereConditions)
      .orderBy(desc(leads.createdAt));

    return {
      success: true,
      data: leadsData,
    };
  } catch (error) {
    console.error('Error fetching leads by status:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch leads by status',
      data: [],
    };
  }
}

export async function getLeadsStats(campaignId?: string) {
  try {
    // Get the authenticated session
    const session = await auth.api.getSession({
      headers: await headers()
    });

    if (!session) {
      throw new Error('Unauthorized - Please sign in');
    }

    // Build where conditions
    let whereCondition = eq(campaigns.userId, session.user.id);
    
    if (campaignId) {
      whereCondition = and(
        eq(campaigns.userId, session.user.id),
        eq(leads.campaignId, campaignId)
      )!;
    }

    const stats = await db
      .select({
        total: sql<number>`COUNT(*)`.as('total'),
        pending: sql<number>`COUNT(CASE WHEN ${leads.status} = 'pending' THEN 1 END)`.as('pending'),
        contacted: sql<number>`COUNT(CASE WHEN ${leads.status} = 'contacted' THEN 1 END)`.as('contacted'),
        responded: sql<number>`COUNT(CASE WHEN ${leads.status} = 'responded' THEN 1 END)`.as('responded'),
        converted: sql<number>`COUNT(CASE WHEN ${leads.status} = 'converted' THEN 1 END)`.as('converted'),
      })
      .from(leads)
      .innerJoin(campaigns, eq(leads.campaignId, campaigns.id))
      .where(whereCondition);

    return {
      success: true,
      data: stats[0] || {
        total: 0,
        pending: 0,
        contacted: 0,
        responded: 0,
        converted: 0,
      },
    };
  } catch (error) {
    console.error('Error fetching leads stats:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch leads stats',
      data: {
        total: 0,
        pending: 0,
        contacted: 0,
        responded: 0,
        converted: 0,
      },
    };
  }
}