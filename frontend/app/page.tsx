// app/page.tsx
'use client'

import { useAccount } from 'wagmi'
import { Header } from '@/components/Header'
import { TokenStats } from '@/components/TokenStats'
import { ClaimSection } from '@/components/ClaimSection'
// import { TransferSection } from '@/components/TransferSection'
// import { MintSection } from '@/components/MintSection'

export default function Home() {
  const { isConnected } = useAccount()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {!isConnected ? (
          // Not connected state
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center space-y-4">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Welcome to SimpleToken
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-md">
                Connect your wallet to claim tokens, transfer, and manage your crypto assets.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Click the "Connect Wallet" button in the header to get started.
              </p>
            </div>
          </div>
        ) : (
          // Connected state - show dashboard
          <div className="space-y-6">
            {/* Summary Stats */}
            <TokenStats />

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ClaimSection />
              {/* <TransferSection />
              <MintSection /> */}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}