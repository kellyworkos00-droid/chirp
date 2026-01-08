import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';

@WebSocketGateway({
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private chatService: ChatService) {}

  async handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  async handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
    await this.chatService.handleUserDisconnect(client.id);
  }

  @SubscribeMessage('join-stream')
  async handleJoinStream(
    @MessageBody() data: { streamId: string; userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    await client.join(`stream:${data.streamId}`);
    await this.chatService.addViewerToStream(data.streamId, data.userId, client.id);
    
    const viewerCount = await this.chatService.getStreamViewerCount(data.streamId);
    
    this.server.to(`stream:${data.streamId}`).emit('viewer-count', {
      streamId: data.streamId,
      count: viewerCount,
    });

    return { success: true, viewerCount };
  }

  @SubscribeMessage('leave-stream')
  async handleLeaveStream(
    @MessageBody() data: { streamId: string; userId: string },
    @ConnectedSocket() client: Socket,
  ) {
    await client.leave(`stream:${data.streamId}`);
    await this.chatService.removeViewerFromStream(data.streamId, data.userId, client.id);
    
    const viewerCount = await this.chatService.getStreamViewerCount(data.streamId);
    
    this.server.to(`stream:${data.streamId}`).emit('viewer-count', {
      streamId: data.streamId,
      count: viewerCount,
    });

    return { success: true };
  }

  @SubscribeMessage('send-message')
  async handleMessage(
    @MessageBody() data: {
      streamId: string;
      userId: string;
      content: string;
      emotes?: any;
    },
  ) {
    const message = await this.chatService.saveMessage(
      data.streamId,
      data.userId,
      data.content,
      data.emotes,
    );

    this.server.to(`stream:${data.streamId}`).emit('new-message', message);

    return { success: true, message };
  }

  @SubscribeMessage('delete-message')
  async handleDeleteMessage(
    @MessageBody() data: { messageId: string; streamId: string },
  ) {
    await this.chatService.deleteMessage(data.messageId);

    this.server.to(`stream:${data.streamId}`).emit('message-deleted', {
      messageId: data.messageId,
    });

    return { success: true };
  }

  @SubscribeMessage('ban-user')
  async handleBanUser(
    @MessageBody() data: { streamId: string; userId: string },
  ) {
    await this.chatService.banUser(data.streamId, data.userId);

    this.server.to(`stream:${data.streamId}`).emit('user-banned', {
      userId: data.userId,
    });

    return { success: true };
  }

  @SubscribeMessage('slow-mode')
  async handleSlowMode(
    @MessageBody() data: { streamId: string; enabled: boolean; seconds?: number },
  ) {
    await this.chatService.setSlowMode(data.streamId, data.enabled, data.seconds);

    this.server.to(`stream:${data.streamId}`).emit('slow-mode', {
      enabled: data.enabled,
      seconds: data.seconds,
    });

    return { success: true };
  }

  @SubscribeMessage('sub-only-mode')
  async handleSubOnlyMode(
    @MessageBody() data: { streamId: string; enabled: boolean },
  ) {
    await this.chatService.setSubOnlyMode(data.streamId, data.enabled);

    this.server.to(`stream:${data.streamId}`).emit('sub-only-mode', {
      enabled: data.enabled,
    });

    return { success: true };
  }
}
