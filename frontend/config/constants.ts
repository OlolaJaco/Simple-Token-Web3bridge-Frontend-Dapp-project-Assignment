
export const CONTRACT_ADDRESS = (process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || '0x') as `0x${string}`
export const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || ''

// Token properties
export const TOKEN_DECIMALS = 18
export const CLAIM_AMOUNT_WEI = BigInt(100) * BigInt(10 ** TOKEN_DECIMALS) // 100 tokens in wei
export const MAX_SUPPLY_WEI = BigInt(10_000_000) * BigInt(10 ** TOKEN_DECIMALS) // 10M tokens in wei
export const CLAIM_INTERVAL_SECONDS = 24 * 60 * 60 // 24 hours

// Network chain IDs
export const SEPOLIA_CHAIN_ID = 11155111
export const MAINNET_CHAIN_ID = 1
export const ARBITRUM_CHAIN_ID = 42161

// Error messages
export const ERROR_MESSAGES = {
  NOT_CONNECTED: 'Please connect your wallet',
  WRONG_NETWORK: 'Please switch to a supported network',
  INSUFFICIENT_BALANCE: 'Insufficient balance for this transaction',
  COOLDOWN_ACTIVE: 'You must wait 24 hours between claims',
  EXCEEDS_MAX_SUPPLY: 'Minting would exceed maximum supply',
  INVALID_ADDRESS: 'Invalid Ethereum address',
  INVALID_AMOUNT: 'Amount must be greater than 0',
  USER_REJECTED: 'Transaction rejected by user',
} as const

export type ErrorMessage = keyof typeof ERROR_MESSAGES