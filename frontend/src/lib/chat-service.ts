import { io, Socket } from 'socket.io-client'

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4001'

export class ChatService {
  private socket: Socket | null = null

  connect() {
    if (this.socket?.connected) return this.socket

    this.socket = io(WS_URL, {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    })

    this.socket.on('connect', () => {
      console.log('✅ Chat connected')
    })

    this.socket.on('disconnect', () => {
      console.log('❌ Chat disconnected')
    })

    return this.socket
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  joinStream(streamId: string, userId: string) {
    if (!this.socket) throw new Error('Socket not connected')
    return this.socket.emit('join-stream', { streamId, userId })
  }

  leaveStream(streamId: string, userId: string) {
    if (!this.socket) throw new Error('Socket not connected')
    return this.socket.emit('leave-stream', { streamId, userId })
  }

  sendMessage(streamId: string, userId: string, content: string, emotes?: any) {
    if (!this.socket) throw new Error('Socket not connected')
    return this.socket.emit('send-message', { streamId, userId, content, emotes })
  }

  onNewMessage(callback: (message: any) => void) {
    if (!this.socket) throw new Error('Socket not connected')
    this.socket.on('new-message', callback)
  }

  onViewerCount(callback: (data: { streamId: string; count: number }) => void) {
    if (!this.socket) throw new Error('Socket not connected')
    this.socket.on('viewer-count', callback)
  }

  getSocket() {
    return this.socket
  }
}

export const chatService = new ChatService()
