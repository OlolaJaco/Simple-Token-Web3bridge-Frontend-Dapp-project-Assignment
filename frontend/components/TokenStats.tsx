
'use client'

import { useSimpleToken } from '@/hooks/useSimpleToken'
import { Card } from './ui/Card'

export function TokenStats() {
  const { 
    totalSupply, 
    maxSupply,
    userBalance, 
    supplyPercentage,
    canClaim,
    timeUntilNextClaim,
    formatTokenAmount,
    formatTimeUntilClaim 
  } = useSimpleToken()

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 w-full">
      {/* Total Supply */}
      <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800">
        <div className="space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-300">Total Supply</p>
          <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
            {formatTokenAmount(totalSupply)}
          </p>
          <div className="w-full bg-gray-300 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${supplyPercentage}%` }} />
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {supplyPercentage.toFixed(2)}% of {formatTokenAmount(maxSupply)}
          </p>
        </div>
      </Card>

      {/* User Balance */}
      <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800">
        <div className="space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-300">Your Balance</p>
          <p className="text-2xl font-bold text-green-900 dark:text-green-100">
            {formatTokenAmount(userBalance)}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">SMT Tokens</p>
        </div>
      </Card>

      {/* Max Supply */}
      <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800">
        <div className="space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-300">Max Supply</p>
          <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">
            {formatTokenAmount(maxSupply)}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">Cap</p>
        </div>
      </Card>

      {/* Claim Status */}
      <Card className={canClaim ? 'bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800' : 'bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900 dark:to-yellow-800'}>
        <div className="space-y-2">
          <p className="text-sm text-gray-600 dark:text-gray-300">Next Claim</p>
          <p className={`text-2xl font-bold ${canClaim ? 'text-green-900 dark:text-green-100' : 'text-yellow-900 dark:text-yellow-100'}`}>
            {canClaim ? '✓ Ready' : formatTimeUntilClaim(timeUntilNextClaim)}
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {canClaim ? 'Claim now!' : 'Cooldown active'}
          </p>
        </div>
      </Card>
    </div>
  )
}