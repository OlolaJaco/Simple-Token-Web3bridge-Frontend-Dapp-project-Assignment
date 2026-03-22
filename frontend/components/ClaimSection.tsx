
'use client'

import { useSimpleToken } from '@/hooks/useSimpleToken'
import { useToast } from '@/hooks/useToast'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import { Spinner } from './ui/Spinner'
import { useEffect } from 'react'

export function ClaimSection() {
  const {
    canClaim,
    timeUntilNextClaim,
    isRequestTokenPending,
    isRequestTokenSuccess,
    isRequestTokenError,
    requestTokenError,
    requestToken,
    formatTimeUntilClaim,
    refetchTimerData,
  } = useSimpleToken()

  const { showToast } = useToast()

  // Show success toast and refetch timer data
  useEffect(() => {
    if (isRequestTokenSuccess) {
      showToast({
        message: 'Successfully claimed 100 SMT tokens!',
        type: 'success',
      })
      // Start refetching the timer immediately after successful claim
      refetchTimerData()
    }
  }, [isRequestTokenSuccess, showToast, refetchTimerData])

  // Show error toast
  useEffect(() => {
    if (isRequestTokenError && requestTokenError) {
      showToast({
        message: `Error: ${requestTokenError.message}`,
        type: 'error',
      })
    }
  }, [isRequestTokenError, requestTokenError, showToast])

  return (
    <Card title="Claim Tokens (Faucet)">
      <div className="space-y-4">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Claim 100 SMT tokens every 24 hours
        </p>

        {canClaim ? (
          // User can claim now
          <Button
            onClick={requestToken}
            isLoading={isRequestTokenPending}
            variant="primary"
            className="w-full"
          >
            {isRequestTokenPending ? (
              <>
                <Spinner /> Claiming...
              </>
            ) : (
              'Claim 100 SMT Now'
            )}
          </Button>
        ) : (
          // User is on cooldown - show countdown timer
          <div className="space-y-3">
            <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-lg text-center">
              <p className="text-lg font-bold text-yellow-900 dark:text-yellow-100">
                {formatTimeUntilClaim(timeUntilNextClaim)}
              </p>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                Retry in...
              </p>
            </div>
            <Button
              disabled
              variant="secondary"
              className="w-full"
            >
              Claim Disabled (Cooldown)
            </Button>
          </div>
        )}

        <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
          (This timer updates every second from the blockchain)
        </p>
      </div>
    </Card>
  )
}