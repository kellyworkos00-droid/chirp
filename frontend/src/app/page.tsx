import Link from 'next/link'
import { StreamGrid } from '@/components/stream/stream-grid'
import { Hero } from '@/components/home/hero'
import { TrendingStreams } from '@/components/home/trending-streams'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      
      <div className="max-w-7xl mx-auto px-4 py-12">
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Live Now 🔴</h2>
            <Link href="/browse" className="text-chirp-purple hover:text-purple-400">
              View All →
            </Link>
          </div>
          <StreamGrid />
        </section>

        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Trending 🔥</h2>
          </div>
          <TrendingStreams />
        </section>

        <section className="mb-12">
          <div className="card p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              Ready to start streaming?
            </h3>
            <p className="text-gray-400 mb-6">
              Join thousands of creators earning more and growing faster on Chirp
            </p>
            <Link href="/auth/register" className="btn-primary">
              Get Started
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
