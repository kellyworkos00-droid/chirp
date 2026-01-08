'use client'

import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import { StreamCard } from '../stream/stream-card'

export function TrendingStreams() {
  const { data: streams, isLoading } = useQuery({
    queryKey: ['trending-streams'],
    queryFn: async () => {
      const response = await api.get('/discovery/trending')
      return response.data
    },
  })

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="card animate-pulse h-48" />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {streams?.map((stream: any) => (
        <StreamCard key={stream.id} stream={stream} />
      ))}
    </div>
  )
}
