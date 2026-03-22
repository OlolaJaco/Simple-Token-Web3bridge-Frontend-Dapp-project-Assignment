// components/Header.tsx
'use client'

import { AppKitButton } from '@reown/appkit/react';
// import { useNetwork } from 'wagmi';

export function Header() {
  const { chain } = useNetwork();

  return (
    <header className="bg-gradient-to-r from-gray-200 to-black text-white px-6 py-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">SimpleToken</h1>
          <span className="text-xs bg-white/20 px-3 py-1 rounded-full">dApp</span>
        </div>

        <div className="flex items-center gap-4">
          {chain && (
            <div className="text-sm bg-white/20 px-3 py-1 rounded-lg">
              Network: {chain.name}
            </div>
          )}
          <AppKitButton />
        </div>
      </div>
    </header>
  )
}