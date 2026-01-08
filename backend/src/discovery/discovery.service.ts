import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';

@Injectable()
export class DiscoveryService {
  constructor(private prisma: PrismaService) {}

  async getFeed(userId?: string, skip?: number, take = 20) {
    // Get live streams and clips
    const [liveStreams, clips] = await Promise.all([
      this.prisma.stream.findMany({
        where: { isLive: true },
        include: { user: true },
        orderBy: { viewerCount: 'desc' },
        take: take / 2,
        skip,
      }),
      this.prisma.clip.findMany({
        include: { user: true, stream: true },
        orderBy: { createdAt: 'desc' },
        take: take / 2,
        skip,
      }),
    ]);

    // Combine and shuffle
    const feed = [...liveStreams, ...clips].sort(() => Math.random() - 0.5);

    return feed;
  }

  async getTrending(category?: string) {
    return this.prisma.stream.findMany({
      where: {
        isLive: true,
        ...(category && { category }),
      },
      include: { user: true },
      orderBy: [
        { viewerCount: 'desc' },
        { startedAt: 'desc' },
      ],
      take: 20,
    });
  }

  async getRecommendations(userId: string) {
    // Simplified recommendation logic
    // In production, use ML/AI for personalized recommendations
    
    // Get user's followed creators
    const follows = await this.prisma.follow.findMany({
      where: { followerId: userId },
      select: { followingId: true },
    });

    const followingIds = follows.map((f) => f.followingId);

    // Get live streams from followed creators
    const followedStreams = await this.prisma.stream.findMany({
      where: {
        isLive: true,
        userId: { in: followingIds },
      },
      include: { user: true },
      orderBy: { startedAt: 'desc' },
    });

    // Get popular streams in similar categories
    const categories = await this.prisma.stream.findMany({
      where: {
        userId: { in: followingIds },
      },
      select: { category: true },
      distinct: ['category'],
    });

    const categoryNames = categories.map((c) => c.category);

    const similarStreams = await this.prisma.stream.findMany({
      where: {
        isLive: true,
        category: { in: categoryNames },
        userId: { notIn: followingIds },
      },
      include: { user: true },
      orderBy: { viewerCount: 'desc' },
      take: 10,
    });

    return {
      following: followedStreams,
      recommended: similarStreams,
    };
  }

  async searchStreams(query: string, category?: string) {
    return this.prisma.stream.findMany({
      where: {
        isLive: true,
        OR: [
          { title: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
          { user: { username: { contains: query, mode: 'insensitive' } } },
        ],
        ...(category && { category }),
      },
      include: { user: true },
      orderBy: { viewerCount: 'desc' },
    });
  }
}
