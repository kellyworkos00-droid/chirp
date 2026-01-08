'use client'

import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'
import { StreamCard } from './stream-card'

export function StreamGrid() {
  const { data: streams, isLoading } = useQuery({
    queryKey: ['live-streams'],
    queryFn: async () => {
      const response = await api.get('/streams/live')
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

  if (!streams || streams.length === 0) {
    return (
      <div className="card p-12 text-center">
        <p className="text-gray-400 text-lg">No live streams at the moment</p>
        <p className="text-gray-500 mt-2">Check back soon!</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {streams.map((stream: any) => (
        <StreamCard key={stream.id} stream={stream} />
      ))}
    </div>
  )
}
