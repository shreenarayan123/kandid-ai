import { config } from 'dotenv';
config({ path: '.env.local' });

import { db } from '.';
import { 
  campaigns, 
  leads, 
  messageTemplates, 
  campaignSettings, 
  linkedinAccounts 
} from './schema';
import { user } from '../../auth-schema';

// Simple ID generator
function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export async function seedDatabase(userId?: string) {
  try {
    console.log('🌱 Starting database seeding...');

    // Use provided user ID or the existing one from your database
    const existingUserId = userId || '8JrIfBTLji5val6v4YPNarbfNJiVfBfj';
    
    console.log('✅ Using user ID:', existingUserId);

    // Clear existing data first to avoid duplicates
    console.log('🧹 Clearing existing data...');
    await db.delete(messageTemplates);
    await db.delete(campaignSettings);
    await db.delete(leads);
    await db.delete(campaigns);
    await db.delete(linkedinAccounts);
    console.log('✅ Existing data cleared');

    // 2. Seed LinkedIn Account
    const [linkedinAccount] = await db.insert(linkedinAccounts).values({
      id: generateId(),
      userId: existingUserId,
      name: 'Jivesh Lakhiani',
      username: 'jivesh-lakhiani',
      avatar: '/avatars/jivesh.jpg',
      isActive: true,
    }).returning();

    console.log('✅ LinkedIn account seeded');

    // 3. Seed Campaigns
    const campaignData = [
      {
        id: generateId(),
        name: 'Just Herbs',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 20,
        requestsSent: 0,
        requestsAccepted: 0,
        requestsReplied: 0,
        connectionsRejected: 0,
        connectionsAccepted: 0,
        messagesInQueue: 0,
        leadsContacted: '0.00',
        acceptanceRate: '0.00',
        replyRate: '0.00',
        conversionRate: '0.00',
        startDate: new Date('2023-09-02'),
      },
      {
        id: generateId(),
        name: 'Social Boat',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 15,
        requestsSent: 5,
        requestsAccepted: 3,
        requestsReplied: 1,
        connectionsRejected: 2,
        connectionsAccepted: 3,
        messagesInQueue: 2,
        leadsContacted: '33.33',
        acceptanceRate: '60.00',
        replyRate: '33.33',
        conversionRate: '6.67',
        startDate: new Date('2024-02-01'),
      },
      {
        id: generateId(),
        name: 'TechFlow Solutions',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 25,
        requestsSent: 12,
        requestsAccepted: 8,
        requestsReplied: 3,
        connectionsRejected: 4,
        connectionsAccepted: 8,
        messagesInQueue: 5,
        leadsContacted: '48.00',
        acceptanceRate: '66.67',
        replyRate: '37.50',
        conversionRate: '12.00',
        startDate: new Date('2024-03-15'),
      },
      {
        id: generateId(),
        name: 'FinanceHub Pro',
        status: 'paused' as const,
        userId: existingUserId,
        totalLeads: 18,
        requestsSent: 8,
        requestsAccepted: 5,
        requestsReplied: 2,
        connectionsRejected: 3,
        connectionsAccepted: 5,
        messagesInQueue: 3,
        leadsContacted: '44.44',
        acceptanceRate: '62.50',
        replyRate: '40.00',
        conversionRate: '11.11',
        startDate: new Date('2024-04-10'),
      },
      {
        id: generateId(),
        name: 'GreenTech Innovations',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 30,
        requestsSent: 18,
        requestsAccepted: 12,
        requestsReplied: 5,
        connectionsRejected: 6,
        connectionsAccepted: 12,
        messagesInQueue: 8,
        leadsContacted: '60.00',
        acceptanceRate: '66.67',
        replyRate: '41.67',
        conversionRate: '16.67',
        startDate: new Date('2024-05-20'),
      },
      {
        id: generateId(),
        name: 'HealthCare Plus',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 22,
        requestsSent: 10,
        requestsAccepted: 7,
        requestsReplied: 4,
        connectionsRejected: 3,
        connectionsAccepted: 7,
        messagesInQueue: 6,
        leadsContacted: '45.45',
        acceptanceRate: '70.00',
        replyRate: '57.14',
        conversionRate: '18.18',
        startDate: new Date('2024-06-05'),
      },
      {
        id: generateId(),
        name: 'EdTech Revolution',
        status: 'completed' as const,
        userId: existingUserId,
        totalLeads: 35,
        requestsSent: 25,
        requestsAccepted: 18,
        requestsReplied: 8,
        connectionsRejected: 7,
        connectionsAccepted: 18,
        messagesInQueue: 0,
        leadsContacted: '71.43',
        acceptanceRate: '72.00',
        replyRate: '44.44',
        conversionRate: '22.86',
        startDate: new Date('2024-01-15'),
      },
      {
        id: generateId(),
        name: 'RetailMax Solutions',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 28,
        requestsSent: 15,
        requestsAccepted: 10,
        requestsReplied: 6,
        connectionsRejected: 5,
        connectionsAccepted: 10,
        messagesInQueue: 7,
        leadsContacted: '53.57',
        acceptanceRate: '66.67',
        replyRate: '60.00',
        conversionRate: '21.43',
        startDate: new Date('2024-07-12'),
      },
      {
        id: generateId(),
        name: 'Digital Marketing Pro',
        status: 'paused' as const,
        userId: existingUserId,
        totalLeads: 20,
        requestsSent: 9,
        requestsAccepted: 6,
        requestsReplied: 3,
        connectionsRejected: 3,
        connectionsAccepted: 6,
        messagesInQueue: 4,
        leadsContacted: '45.00',
        acceptanceRate: '66.67',
        replyRate: '50.00',
        conversionRate: '15.00',
        startDate: new Date('2024-08-01'),
      },
      {
        id: generateId(),
        name: 'CloudSync Enterprise',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 32,
        requestsSent: 20,
        requestsAccepted: 14,
        requestsReplied: 7,
        connectionsRejected: 6,
        connectionsAccepted: 14,
        messagesInQueue: 9,
        leadsContacted: '62.50',
        acceptanceRate: '70.00',
        replyRate: '50.00',
        conversionRate: '21.88',
        startDate: new Date('2024-08-20'),
      },
      {
        id: generateId(),
        name: 'FoodTech Ventures',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 26,
        requestsSent: 13,
        requestsAccepted: 9,
        requestsReplied: 4,
        connectionsRejected: 4,
        connectionsAccepted: 9,
        messagesInQueue: 6,
        leadsContacted: '50.00',
        acceptanceRate: '69.23',
        replyRate: '44.44',
        conversionRate: '15.38',
        startDate: new Date('2024-09-01'),
      },
      {
        id: generateId(),
        name: 'AI Solutions Hub',
        status: 'active' as const,
        userId: existingUserId,
        totalLeads: 40,
        requestsSent: 24,
        requestsAccepted: 17,
        requestsReplied: 9,
        connectionsRejected: 7,
        connectionsAccepted: 17,
        messagesInQueue: 12,
        leadsContacted: '60.00',
        acceptanceRate: '70.83',
        replyRate: '52.94',
        conversionRate: '22.50',
        startDate: new Date('2024-09-10'),
      }
    ];

    const insertedCampaigns = await db.insert(campaigns).values(campaignData).returning();

    console.log('✅ Campaigns seeded');

    // 4. Seed Leads
    const leadsData = [
      {
        id: generateId(),
        name: 'Sumeet Malhotra',
        title: 'Co-founder, Just Herbs',
        company: 'Just Herbs',
        email: 'sumeet@justherbs.com',
        campaignId: insertedCampaigns[0].id,
        status: 'pending' as const,
        activity: 85,
        lastContact: new Date('2024-09-09T09:00:00Z'),
        avatar: '/avatars/sumeet.jpg',
        description: "Don't Stop When you Tired Stop when You're Done! | Acquired by Marico",
        linkedinUrl: 'https://linkedin.com/in/sumeetmalhotra',
      },
      {
        id: generateId(),
        name: 'Darshana G',
        title: 'Senior Growth & Client Success Manager',
        company: 'Social Boat',
        email: 'darshana@socialboat.com',
        campaignId: insertedCampaigns[1].id,
        status: 'contacted' as const,
        activity: 95,
        lastContact: new Date('2024-09-09T08:00:00Z'),
        avatar: '/avatars/darshana.jpg',
        description: 'Senior Growth & Client Success professional',
        linkedinUrl: 'https://linkedin.com/in/darshanag',
      },
      {
        id: generateId(),
        name: 'Rahul Sharma',
        title: 'CTO & Co-founder',
        company: 'TechFlow Solutions',
        email: 'rahul@techflow.com',
        campaignId: insertedCampaigns[2].id,
        status: 'responded' as const,
        activity: 92,
        lastContact: new Date('2024-09-08T14:30:00Z'),
        avatar: '/avatars/rahul.jpg',
        description: 'Technology leader with 10+ years in enterprise solutions',
        linkedinUrl: 'https://linkedin.com/in/rahulsharma',
      },
      {
        id: generateId(),
        name: 'Priya Patel',
        title: 'VP of Finance',
        company: 'FinanceHub Pro',
        email: 'priya@financehub.com',
        campaignId: insertedCampaigns[3].id,
        status: 'converted' as const,
        activity: 88,
        lastContact: new Date('2024-09-07T11:15:00Z'),
        avatar: '/avatars/priya.jpg',
        description: 'Financial strategist specializing in fintech solutions',
        linkedinUrl: 'https://linkedin.com/in/priyapatel',
      },
      {
        id: generateId(),
        name: 'Amit Kumar',
        title: 'Head of Sustainability',
        company: 'GreenTech Innovations',
        email: 'amit@greentech.com',
        campaignId: insertedCampaigns[4].id,
        status: 'contacted' as const,
        activity: 90,
        lastContact: new Date('2024-09-06T16:45:00Z'),
        avatar: '/avatars/amit.jpg',
        description: 'Environmental tech expert driving sustainable solutions',
        linkedinUrl: 'https://linkedin.com/in/amitkumar',
      },
      {
        id: generateId(),
        name: 'Dr. Sarah Johnson',
        title: 'Chief Medical Officer',
        company: 'HealthCare Plus',
        email: 'sarah@healthcareplus.com',
        campaignId: insertedCampaigns[5].id,
        status: 'responded' as const,
        activity: 94,
        lastContact: new Date('2024-09-05T09:20:00Z'),
        avatar: '/avatars/sarah.jpg',
        description: 'Healthcare innovation leader with focus on digital health',
        linkedinUrl: 'https://linkedin.com/in/sarahjohnson',
      },
      {
        id: generateId(),
        name: 'Michael Chen',
        title: 'Product Manager',
        company: 'EdTech Revolution',
        email: 'michael@edtech.com',
        campaignId: insertedCampaigns[6].id,
        status: 'converted' as const,
        activity: 87,
        lastContact: new Date('2024-09-04T13:10:00Z'),
        avatar: '/avatars/michael.jpg',
        description: 'EdTech product strategist transforming online learning',
        linkedinUrl: 'https://linkedin.com/in/michaelchen',
      },
      {
        id: generateId(),
        name: 'Lisa Rodriguez',
        title: 'Operations Director',
        company: 'RetailMax Solutions',
        email: 'lisa@retailmax.com',
        campaignId: insertedCampaigns[7].id,
        status: 'pending' as const,
        activity: 78,
        lastContact: new Date('2024-09-03T10:30:00Z'),
        avatar: '/avatars/lisa.jpg',
        description: 'Retail operations expert optimizing supply chain efficiency',
        linkedinUrl: 'https://linkedin.com/in/lisarodriguez',
      },
      {
        id: generateId(),
        name: 'David Thompson',
        title: 'Marketing Director',
        company: 'Digital Marketing Pro',
        email: 'david@digitalmarketing.com',
        campaignId: insertedCampaigns[8].id,
        status: 'contacted' as const,
        activity: 91,
        lastContact: new Date('2024-09-02T15:45:00Z'),
        avatar: '/avatars/david.jpg',
        description: 'Digital marketing strategist with expertise in B2B campaigns',
        linkedinUrl: 'https://linkedin.com/in/davidthompson',
      },
      {
        id: generateId(),
        name: 'Jennifer Lee',
        title: 'Cloud Solutions Architect',
        company: 'CloudSync Enterprise',
        email: 'jennifer@cloudsync.com',
        campaignId: insertedCampaigns[9].id,
        status: 'responded' as const,
        activity: 96,
        lastContact: new Date('2024-09-01T12:20:00Z'),
        avatar: '/avatars/jennifer.jpg',
        description: 'Cloud infrastructure specialist designing scalable solutions',
        linkedinUrl: 'https://linkedin.com/in/jenniferlee',
      },
      {
        id: generateId(),
        name: 'Robert Garcia',
        title: 'Food Innovation Manager',
        company: 'FoodTech Ventures',
        email: 'robert@foodtech.com',
        campaignId: insertedCampaigns[10].id,
        status: 'pending' as const,
        activity: 83,
        lastContact: new Date('2024-08-31T08:15:00Z'),
        avatar: '/avatars/robert.jpg',
        description: 'Food technology innovator developing sustainable food solutions',
        linkedinUrl: 'https://linkedin.com/in/robertgarcia',
      },
      {
        id: generateId(),
        name: 'Dr. Emily Wang',
        title: 'AI Research Director',
        company: 'AI Solutions Hub',
        email: 'emily@aisolutions.com',
        campaignId: insertedCampaigns[11].id,
        status: 'converted' as const,
        activity: 98,
        lastContact: new Date('2024-08-30T14:00:00Z'),
        avatar: '/avatars/emily.jpg',
        description: 'AI research leader developing cutting-edge machine learning solutions',
        linkedinUrl: 'https://linkedin.com/in/emilywang',
      }
    ];

    await db.insert(leads).values(leadsData);

    console.log('✅ Leads seeded');

    // 5. Seed Message Templates
    const messageTemplatesData = [
      {
        id: generateId(),
        campaignId: insertedCampaigns[0].id,
        type: 'request' as const,
        subject: 'Partnership Opportunity',
        content: "Hi {{firstName}}, I'm building consultative AI salespersons for personal care brands. Would love to connect!",
        availableFields: ['fullName', 'firstName', 'lastName', 'jobTitle']
      },
      {
        id: generateId(),
        campaignId: insertedCampaigns[0].id,
        type: 'connection' as const,
        subject: "Let's Connect",
        content: "Awesome to connect, {{firstName}}! Here's a video to help you visualize our solution better.",
        availableFields: ['firstName', 'fullName']
      }
    ];

    await db.insert(messageTemplates).values(messageTemplatesData);

    console.log('✅ Message templates seeded');

    // 6. Seed Campaign Settings
    const campaignSettingsData = insertedCampaigns.map((campaign) => ({
      id: generateId(),
      campaignId: campaign.id,
      autopilotMode: campaign.name === 'Just Herbs' ? true : false,
      requestWithoutPersonalization: campaign.name === 'Just Herbs' ? true : false,
      selectedLinkedinAccounts: [linkedinAccount.username]
    }));

    await db.insert(campaignSettings).values(campaignSettingsData);

    console.log('✅ Campaign settings seeded');

    console.log('🎉 Database seeding completed successfully!');
    
    return {
      users: 1,
      campaigns: insertedCampaigns.length,
      leads: leadsData.length,
      messageTemplates: messageTemplatesData.length,
      campaignSettings: campaignSettingsData.length,
      linkedinAccounts: 1
    };

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

// Run seeding script
if (require.main === module) {
  seedDatabase()
    .then((result) => {
      console.log('Seeding summary:', result);
      process.exit(0);
    })
    .catch((error) => {
      console.error('Seeding failed:', error);
      process.exit(1);
    });
}