import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'crypto';

@Injectable()
export class StreamingService {
  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {}

  async createStream(userId: string, data: {
    title: string;
    description?: string;
    category: string;
  }) {
    // Generate unique stream key
    const streamKey = this.generateStreamKey();
    
    const stream = await this.prisma.stream.create({
      data: {
        ...data,
        userId,
        streamKey,
        rtmpUrl: `rtmp://stream.chirp.com/live/${streamKey}`,
      },
      include: {
        user: true,
      },
    });

    return stream;
  }

  async getStream(streamId: string) {
    return this.prisma.stream.findUnique({
      where: { id: streamId },
      include: {
        user: true,
      },
    });
  }

  async getUserStreams(userId: string) {
    return this.prisma.stream.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getLiveStreams(category?: string, skip?: number, take?: number) {
    return this.prisma.stream.findMany({
      where: {
        isLive: true,
        ...(category && { category }),
      },
      include: {
        user: true,
      },
      orderBy: { viewerCount: 'desc' },
      skip,
      take: take || 20,
    });
  }

  async startStream(streamKey: string) {
    const stream = await this.prisma.stream.findUnique({
      where: { streamKey },
    });

    if (!stream) {
      throw new Error('Stream not found');
    }

    return this.prisma.stream.update({
      where: { id: stream.id },
      data: {
        isLive: true,
        startedAt: new Date(),
      },
    });
  }

  async endStream(streamKey: string) {
    const stream = await this.prisma.stream.findUnique({
      where: { streamKey },
    });

    if (!stream) {
      throw new Error('Stream not found');
    }

    return this.prisma.stream.update({
      where: { id: stream.id },
      data: {
        isLive: false,
        endedAt: new Date(),
      },
    });
  }

  async updateViewerCount(streamId: string, count: number) {
    return this.prisma.stream.update({
      where: { id: streamId },
      data: {
        viewerCount: count,
        peakViewers: {
          set: Math.max(count, (await this.prisma.stream.findUnique({ where: { id: streamId } }))?.peakViewers || 0),
        },
      },
    });
  }

  async createClip(userId: string, streamId: string, data: {
    title: string;
    url: string;
    duration: number;
    thumbnailUrl?: string;
  }) {
    return this.prisma.clip.create({
      data: {
        ...data,
        userId,
        streamId,
      },
    });
  }

  private generateStreamKey(): string {
    return randomBytes(16).toString('hex');
  }
}
