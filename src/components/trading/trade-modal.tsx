"use client"

import { useState } from "react"
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from "wagmi"
import { parseEther } from "viem"
import { Loader2, Zap } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MOCK_ROUTER_ABI, CONTRACT_ADDRESS, calculateEthRequired } from "@/utils/web3/contracts"

interface TradeModalProps {
  stockSymbol: string;
  stockName: string;
  currentPrice: number;
  currency: string;
  trigger?: React.ReactNode;
}

export function TradeModal({ stockSymbol, stockName, currentPrice, currency, trigger }: TradeModalProps) {
  const [open, setOpen] = useState(false)
  const [quantity, setQuantity] = useState<number>(1)
  const { isConnected } = useAccount()
  
  // Use wagmi to orchestrate the transaction
  const { writeContract, data: hash, isPending } = useWriteContract()
  
  // Wait for the tx to be mined
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  // Basic math for the UI
  const estimatedCost = currentPrice * quantity;
  // Mock exchange rate: 1 USD = 0.0003 ETH
  const ethRequired = (estimatedCost * 0.0003).toFixed(5);

  const handleTrade = async () => {
    if (!isConnected) return;
    
    try {
      // Execute the smart contract call
      writeContract({
        address: CONTRACT_ADDRESS,
        abi: MOCK_ROUTER_ABI,
        functionName: 'buyStockWithEth',
        args: [stockSymbol, BigInt(quantity)],
        value: parseEther(ethRequired), // Send the estimated ETH
      })
    } catch (e) {
      console.error("Transaction failed:", e)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger ? trigger : <Button variant="default" size="sm">Trade {stockSymbol}</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Buy {stockName}</DialogTitle>
          <DialogDescription>
             Purchase simulated shares of {stockSymbol} directly with your Web3 wallet via smart contract.
          </DialogDescription>
        </DialogHeader>
        
        {isSuccess ? (
           <div className="flex flex-col items-center justify-center p-6 space-y-4">
             <div className="h-16 w-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center">
               <Zap className="h-8 w-8" />
             </div>
             <h3 className="text-xl font-bold">Trade Successful!</h3>
             <p className="text-sm text-center text-muted-foreground">
               You bought {quantity} shares of {stockSymbol}.<br/>
               Transaction Hash: <span className="font-mono text-xs">{hash?.substring(0,10)}...</span>
             </p>
             <Button className="mt-4 w-full" onClick={() => setOpen(false)}>Close</Button>
           </div>
        ) : (
          <div className="grid gap-6 py-4">
            <div className="flex justify-between items-center bg-muted/50 p-4 rounded-lg">
               <div>
                 <p className="text-sm text-muted-foreground">Current Price</p>
                 <p className="text-xl font-bold">{currentPrice.toFixed(2)} {currency}</p>
               </div>
               <div className="text-right">
                 <p className="text-sm text-muted-foreground">Web3 Rate</p>
                 <p className="text-sm font-medium">1 USD ≈ 0.0003 ETH</p>
               </div>
            </div>
            
            <div className="grid gap-2">
              <Label htmlFor="quantity">Quantity (Shares)</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              />
            </div>

            <div className="border-t pt-4 space-y-2">
               <div className="flex justify-between text-sm">
                 <span className="text-muted-foreground">Estimated Total ({currency})</span>
                 <span className="font-medium">{estimatedCost.toFixed(2)}</span>
               </div>
               <div className="flex justify-between items-center p-3 bg-primary/10 rounded-md border border-primary/20">
                 <span className="font-bold text-primary">Required ETH</span>
                 <span className="font-bold text-lg flex items-center">
                   {ethRequired} ETH
                 </span>
               </div>
            </div>

            {!isConnected ? (
              <div className="p-3 bg-yellow-500/10 text-yellow-600 rounded-md text-sm text-center font-medium">
                 Please connect your wallet from the Navbar to trade.
              </div>
            ) : (
              <Button 
                onClick={handleTrade} 
                disabled={isPending || isConfirming}
                className="w-full"
              >
                {isPending || isConfirming ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Confirming in Wallet...</>
                ) : (
                  `Pay with MetaMask`
                )}
              </Button>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
