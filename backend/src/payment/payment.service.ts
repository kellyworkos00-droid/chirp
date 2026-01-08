import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../common/prisma/prisma.service';
import Stripe from 'stripe';

@Injectable()
export class PaymentService {
  private stripe: Stripe;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {
    this.stripe = new Stripe(
      this.configService.get<string>('STRIPE_SECRET_KEY') || '',
      { apiVersion: '2024-12-18.acacia' },
    );
  }

  async createSubscription(userId: string, creatorId: string, tier: string) {
    // Determine amount based on tier
    const amounts = {
      bronze: 4.99,
      silver: 9.99,
      gold: 24.99,
    };

    const amount = amounts[tier] || 4.99;

    // Create Stripe subscription (simplified)
    // In production, you'd create a customer, attach payment method, etc.

    const subscription = await this.prisma.subscription.create({
      data: {
        userId,
        creatorId,
        tier,
        amount,
        currency: 'USD',
        status: 'active',
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
      },
    });

    return subscription;
  }

  async sendGift(userId: string, creatorId: string, giftData: {
    name: string;
    amount: number;
    streamId?: string;
  }) {
    return this.prisma.gift.create({
      data: {
        ...giftData,
        userId,
        creatorId,
        currency: 'USD',
      },
    });
  }

  async getCreatorEarnings(creatorId: string, startDate?: Date, endDate?: Date) {
    const [subscriptions, gifts] = await Promise.all([
      this.prisma.subscription.findMany({
        where: {
          creatorId,
          status: 'active',
          ...(startDate && endDate && {
            createdAt: {
              gte: startDate,
              lte: endDate,
            },
          }),
        },
      }),
      this.prisma.gift.findMany({
        where: {
          creatorId,
          ...(startDate && endDate && {
            createdAt: {
              gte: startDate,
              lte: endDate,
            },
          }),
        },
      }),
    ]);

    const subscriptionTotal = subscriptions.reduce((sum, sub) => sum + sub.amount, 0);
    const giftTotal = gifts.reduce((sum, gift) => sum + gift.amount, 0);

    return {
      subscriptions: subscriptionTotal,
      gifts: giftTotal,
      total: subscriptionTotal + giftTotal,
      subscriptionCount: subscriptions.length,
      giftCount: gifts.length,
    };
  }

  async processStripeWebhook(signature: string, payload: any) {
    // Verify webhook signature
    const event = this.stripe.webhooks.constructEvent(
      payload,
      signature,
      this.configService.get<string>('STRIPE_WEBHOOK_SECRET') || '',
    );

    // Handle different event types
    switch (event.type) {
      case 'customer.subscription.created':
        // Handle subscription created
        break;
      case 'customer.subscription.deleted':
        // Handle subscription cancelled
        break;
      case 'invoice.paid':
        // Handle successful payment
        break;
      case 'invoice.payment_failed':
        // Handle failed payment
        break;
    }

    return { received: true };
  }
}
