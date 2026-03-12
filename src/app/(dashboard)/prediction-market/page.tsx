"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Users, AlertCircle } from "lucide-react"
import { useState } from "react"

const MOCK_PREDICTIONS = [
  {
    id: 1,
    title: "Will the S&P 500 close above 5,200 by end of current week?",
    description: "Stake tokens to vote on whether the index will finish above the 5,200 resistance level.",
    volume: "1,450.50 ETH",
    participants: 342,
    yesPercentage: 65,
    noPercentage: 35,
    endDate: "2026-03-15",
    status: "Active"
  },
  {
    id: 2,
    title: "Will NIFTY 50 reach 23,000 this month?",
    description: "Prediction market on Indian market momentum.",
    volume: "890.25 ETH",
    participants: 215,
    yesPercentage: 42,
    noPercentage: 58,
    endDate: "2026-03-31",
    status: "Active"
  },
  {
    id: 3,
    title: "Fed Interest Rate Cut in Q2?",
    description: "Vote on macroeconomic policy decisions.",
    volume: "3,200.00 ETH",
    participants: 1045,
    yesPercentage: 80,
    noPercentage: 20,
    endDate: "2026-04-01",
    status: "Active"
  }
]

export default function PredictionMarketPage() {
  const [votedMarkets, setVotedMarkets] = useState<number[]>([])

  const handleVote = (id: number, type: 'yes' | 'no') => {
    // In actual implementation, this would trigger a Web3 contract transaction to stake ETH
    if (!votedMarkets.includes(id)) {
      setVotedMarkets([...votedMarkets, id])
      alert(`Simulated Web3 Transaction: Staked 0.05 ETH on '${type.toUpperCase()}' for Market #${id}`)
    }
  }

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <div>
           <h2 className="text-3xl font-bold tracking-tight">Prediction Markets</h2>
           <p className="text-muted-foreground mt-1 text-lg">Stake crypto, vote on market outcomes, and earn rewards if you're right.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_PREDICTIONS.map((market) => {
          const hasVoted = votedMarkets.includes(market.id);
          
          return (
          <Card key={market.id} className="flex flex-col relative overflow-hidden transition-all hover:shadow-md border-primary/10">
            {hasVoted && (
               <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg z-10">
                  Voted
               </div>
            )}
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                 <span className="inline-flex items-center rounded-full bg-green-500/10 px-2 py-1 text-xs font-medium text-green-500 ring-1 ring-inset ring-green-500/20">
                   {market.status}
                 </span>
                 <span className="text-xs text-muted-foreground flex items-center">
                   <Users className="h-3 w-3 mr-1" /> {market.participants}
                 </span>
              </div>
              <CardTitle className="text-xl leading-tight">{market.title}</CardTitle>
              <CardDescription className="pt-2 text-sm">{market.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
               <div>
                  <div className="flex justify-between text-sm mb-1 font-medium">
                     <span className="text-green-500 flex items-center"><TrendingUp className="h-3 w-3 mr-1"/> Yes {market.yesPercentage}%</span>
                     <span className="text-red-500 flex items-center">No {market.noPercentage}% <TrendingDown className="h-3 w-3 ml-1"/></span>
                  </div>
                  <Progress value={market.yesPercentage} className="h-2 bg-red-100 dark:bg-red-950" indicatorColor="bg-green-500" />
               </div>

               <div className="bg-muted p-3 rounded-md text-sm flex justify-between">
                  <span className="text-muted-foreground">Volume Staked:</span>
                  <span className="font-bold">{market.volume}</span>
               </div>
               
               <div className="text-xs text-muted-foreground flex items-center gap-1">
                 <AlertCircle className="h-3 w-3" /> Resolves on {market.endDate}
               </div>
            </CardContent>
            <CardFooter className="pt-4 border-t flex gap-3">
               <Button 
                 disabled={hasVoted} 
                 onClick={() => handleVote(market.id, 'yes')} 
                 className="w-full bg-green-500 hover:bg-green-600 text-white"
               >
                  Bet YES
               </Button>
               <Button 
                  disabled={hasVoted} 
                  onClick={() => handleVote(market.id, 'no')} 
                  className="w-full bg-red-500 hover:bg-red-600 text-white"
               >
                  Bet NO
               </Button>
            </CardFooter>
          </Card>
        )})}
      </div>
    </div>
  )
}
