'use client'

import Link from 'next/link'
import Image from 'next/image'

interface StreamCardProps {
  stream: {
    id: string
    title: string
    category: string
    viewerCount: number
    thumbnailUrl?: string
    user: {
      username: string
      displayName?: string
      avatar?: string
      isVerified: boolean
    }
  }
}

export function StreamCard({ stream }: StreamCardProps) {
  return (
    <Link href={`/stream/${stream.id}`} className="group">
      <div className="card hover:border-chirp-purple transition-colors overflow-hidden">
        <div className="relative aspect-video bg-gray-800 mb-3">
          {stream.thumbnailUrl ? (
            <Image
              src={stream.thumbnailUrl}
              alt={stream.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl">📺</div>
            </div>
          )}
          <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
            LIVE
          </div>
          <div className="absolute bottom-2 left-2 bg-black/75 text-white px-2 py-1 rounded text-sm">
            {stream.viewerCount.toLocaleString()} viewers
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-chirp-purple flex items-center justify-center flex-shrink-0">
            {stream.user.avatar ? (
              <Image
                src={stream.user.avatar}
                alt={stream.user.username}
                width={40}
                height={40}
                className="rounded-full"
              />
            ) : (
              <span className="text-lg">👤</span>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-medium truncate group-hover:text-chirp-purple transition-colors">
              {stream.title}
            </h3>
            <p className="text-sm text-gray-400 truncate">
              {stream.user.displayName || stream.user.username}
              {stream.user.isVerified && ' ✓'}
            </p>
            <p className="text-xs text-gray-500">{stream.category}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
