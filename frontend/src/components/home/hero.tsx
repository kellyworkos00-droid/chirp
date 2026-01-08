'use client'

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-purple-900/20 via-gray-950 to-pink-900/20">
      <div className="max-w-7xl mx-auto px-4 py-24 sm:py-32">
        <div className="text-center">
          <h1 className="text-5xl sm:text-7xl font-bold mb-6">
            <span className="text-gradient">Where Creators</span>
            <br />
            <span className="text-white">Grow Faster</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Ultra-low latency streaming, AI-powered discovery, and creator-first monetization.
            Join the next generation of live streaming.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="/auth/register" className="btn-primary text-lg px-8 py-3">
              Start Streaming
            </a>
            <a href="/browse" className="btn-secondary text-lg px-8 py-3">
              Explore Streams
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-2">Ultra-Low Latency</h3>
            <p className="text-gray-400">
              Real-time interaction with sub-second latency
            </p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-bold mb-2">AI Discovery</h3>
            <p className="text-gray-400">
              Get discovered based on engagement, not followers
            </p>
          </div>
          <div className="card text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold mb-2">Creator-First Revenue</h3>
            <p className="text-gray-400">
              Keep 90-95% of your earnings
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
