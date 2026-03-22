"use client";

import { useReadContract, useWriteContract, useAccount } from "wagmi";
import { simpleTokenABI } from "@/config/simpleTokenABI";
import { CONTRACT_ADDRESS, TOKEN_DECIMALS } from "@/config/constants";
import { formatUnits, parseUnits } from "viem";


export const useSimpleToken = () => {
    const { address: connectedAddress } = useAccount();

    // ===== Read functions =====


    const { data: totalSupply } = useReadContract({
        abi: simpleTokenABI,
        address: CONTRACT_ADDRESS,
        functionName: "totalSupply",
    })


    const { data: userBalance } = useReadContract({
        abi: simpleTokenABI,
        address: CONTRACT_ADDRESS,
        functionName: "balanceOf",
        args: [connectedAddress!],
        query: { enabled: !!connectedAddress },
    })


    const { data: maxSupply } = useReadContract({
        abi: simpleTokenABI,
        address: CONTRACT_ADDRESS,
        functionName: 'MAX_SUPPLY',
    })



    const { data: canClaim } = useReadContract({
        abi: simpleTokenABI,
        address: CONTRACT_ADDRESS,
        functionName: 'canClaim',
        args: [connectedAddress!],
        query: { enabled: !!connectedAddress },
    })


    const { data: timeUntilNextClaim, refetch: refetchTimerData } = useReadContract({
        abi: simpleTokenABI,
        address: CONTRACT_ADDRESS,
        functionName: "timeUntilNextClaim",
        args: [connectedAddress!],
        query: {
            enabled: !!connectedAddress,
            refetchInterval: 1000,
        }
    })

    const { data: owner } = useReadContract({
        abi: simpleTokenABI,
        address: CONTRACT_ADDRESS,
        functionName: "owner",
    })


    // ===== Derived State =====
    const isOwner = connectedAddress && owner ? connectedAddress.toLowerCase() === owner.toLowerCase() : false;

    const supplyPercentage = totalSupply && maxSupply ? (Number(totalSupply) / Number(maxSupply)) * 100 : 0;

    const { writeContract: requestToken, isPending: isRequestTokenPending, isSuccess: isRequestTokenSuccess, error: requestTokenError } = useWriteContract();

    const handleRequestToken = () => {
        requestToken({
            abi: simpleTokenABI,
            address: CONTRACT_ADDRESS,
            functionName: "requestToken",
        })
    }


    const { writeContract: mint, isPending: isMintPending, isSuccess: isMintSuccess, error: mintError } = useWriteContract();

    const handleMint = (to: `0x${string}`, amount: bigint) => {
        mint({
            abi: simpleTokenABI,
            address: CONTRACT_ADDRESS,
            functionName: "mint",
            args: [to, amount],
        })
    }


    const { writeContract: transfer, isPending: isTransferPending, isSuccess: isTransferSuccess, error: transferError, } = useWriteContract();

    const handleTransfer = (to: `0x${string}`, amount: bigint) => {
        transfer({
            abi: simpleTokenABI,
            address: CONTRACT_ADDRESS,
            functionName: "transfer",
            args: [to, amount],
        })
    }



    // ===== Helper Functions =====

    const formatTokenAmount = (weiAmount: bigint | undefined): string => {
        if (!weiAmount) return '0.00';
        const formatted = formatUnits(weiAmount, TOKEN_DECIMALS);
        // SHOW TOW DECIMAL PLACES
        return parseFloat(formatted).toFixed(2);
    }


    const formatTimeUntilClaim = (seconds: bigint | undefined): string => {
        if (!seconds || seconds === 0n) return "Ready to claim";

        const totalSeconds = Number(seconds)
        const hours = Math.floor(totalSeconds / 3600)
        const minutes = Math.floor((totalSeconds % 3600) / 60)
        const secs = totalSeconds % 60

        return `${hours}h ${minutes}m ${secs}s`
    }


    const parseTokenAmount = (decimalAmount: string): bigint => {
        try { 
            return parseUnits(decimalAmount, TOKEN_DECIMALS)
        } catch {
            return 0n
        }
    }


    const isValidAddress = (addr: string): boolean => {
    return /^0x[a-fA-F0-9]{40}$/.test(addr)
  }


// ===== RETURN OBJECT =====

  return {
    // Connected account
    connectedAddress,
    isOwner,

    // Read data (BigInt)
    totalSupply,
    userBalance,
    maxSupply,
    canClaim,
    timeUntilNextClaim,
    owner,

    // Derived
    supplyPercentage,

    // Write functions
    requestToken: handleRequestToken,
    isMintPending,
    mint: handleMint,
    isTransferPending,
    transfer: handleTransfer,

    // Status
    isRequestTokenPending,
    isRequestTokenSuccess,
    isRequestTokenError: !!requestTokenError,
    requestTokenError,

    isMintSuccess,
    isMintError: !!mintError,
    mintError,

    isTransferSuccess,
    isTransferError: !!transferError,
    transferError,

    // Helpers
    formatTokenAmount,
    formatTimeUntilClaim,
    parseTokenAmount,
    isValidAddress,
    refetchTimerData,
  }
}