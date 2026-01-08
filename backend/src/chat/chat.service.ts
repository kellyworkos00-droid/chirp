import { Injectable } from '@nestjs/common';
import { PrismaService } from '../common/prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

@Injectable()
export class ChatService {
  private redis: Redis;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {
    this.redis = new Redis(
      this.configService.get<string>('REDIS_URL') || 'redis://localhost:6379',
    );
  }

  async saveMessage(
    streamId: string,
    userId: string,
    content: string,
    emotes?: any,
  ) {
    const message = await this.prisma.chatMessage.create({
      data: {
        streamId,
        userId,
        content,
        emotes,
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            isVerified: true,
          },
        },
      },
    });

    return message;
  }

  async deleteMessage(messageId: string) {
    await this.prisma.chatMessage.delete({
      where: { id: messageId },
    });
  }

  async addViewerToStream(streamId: string, userId: string, socketId: string) {
    await this.redis.sadd(`stream:${streamId}:viewers`, userId);
    await this.redis.hset(`user:${userId}:socket`, 'socketId', socketId);
  }

  async removeViewerFromStream(streamId: string, userId: string, socketId: string) {
    await this.redis.srem(`stream:${streamId}:viewers`, userId);
    await this.redis.hdel(`user:${userId}:socket`, 'socketId');
  }

  async handleUserDisconnect(socketId: string) {
    // Find all streams where this user is viewing
    const keys = await this.redis.keys('user:*:socket');
    for (const key of keys) {
      const storedSocketId = await this.redis.hget(key, 'socketId');
      if (storedSocketId === socketId) {
        const userId = key.split(':')[1];
        // Find streams and remove user
        const streamKeys = await this.redis.keys('stream:*:viewers');
        for (const streamKey of streamKeys) {
          await this.redis.srem(streamKey, userId);
        }
        await this.redis.del(key);
      }
    }
  }

  async getStreamViewerCount(streamId: string): Promise<number> {
    return this.redis.scard(`stream:${streamId}:viewers`);
  }

  async banUser(streamId: string, userId: string) {
    await this.redis.sadd(`stream:${streamId}:banned`, userId);
  }

  async isUserBanned(streamId: string, userId: string): Promise<boolean> {
    const isBanned = await this.redis.sismember(`stream:${streamId}:banned`, userId);
    return isBanned === 1;
  }

  async setSlowMode(streamId: string, enabled: boolean, seconds?: number) {
    if (enabled) {
      await this.redis.setex(`stream:${streamId}:slowmode`, 86400, String(seconds || 3));
    } else {
      await this.redis.del(`stream:${streamId}:slowmode`);
    }
  }

  async setSubOnlyMode(streamId: string, enabled: boolean) {
    if (enabled) {
      await this.redis.set(`stream:${streamId}:subonly`, '1');
    } else {
      await this.redis.del(`stream:${streamId}:subonly`);
    }
  }

  async getStreamMessages(streamId: string, limit = 50) {
    return this.prisma.chatMessage.findMany({
      where: { streamId },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            displayName: true,
            avatar: true,
            isVerified: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }
}
