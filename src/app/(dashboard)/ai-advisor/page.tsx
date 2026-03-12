"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bot, MessageSquare, TrendingUp, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function AIAdvisorPage() {
  return (
    <div className="flex-1 space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">AI Advisor</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3 flex-1 overflow-hidden">
        <div className="md:col-span-1 space-y-6 overflow-y-auto pr-2 pb-8">
           <Card>
             <CardHeader className="pb-4">
               <CardTitle className="text-lg flex items-center gap-2"><TrendingUp className="h-5 w-5 text-green-500" /> Portfolio Optimization</CardTitle>
               <CardDescription>AI recommendations based on your holdings.</CardDescription>
             </CardHeader>
             <CardContent>
                <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-3">
                   <p className="font-medium">"Reduce IT exposure and increase banking stocks."</p>
                   <p className="text-muted-foreground text-xs">Your portfolio is currently 45% weighted towards IT. Banking shows strong breakout indicators this week.</p>
                   <Button size="sm" className="w-full mt-2">Apply Rebalance Simulation</Button>
                </div>
             </CardContent>
           </Card>

           <Card>
             <CardHeader className="pb-4">
               <CardTitle className="text-lg flex items-center gap-2"><AlertTriangle className="h-5 w-5 text-yellow-500" /> Risk Analysis</CardTitle>
               <CardDescription>Real-time threat detection.</CardDescription>
             </CardHeader>
             <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Overall Risk Factor</span>
                    <span className="font-bold text-yellow-500">Medium (6/10)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: "60%" }}></div>
                  </div>
                </div>
             </CardContent>
           </Card>
        </div>

        <Card className="md:col-span-2 flex flex-col h-full border-primary/20 bg-background/50">
           <CardHeader className="border-b bg-muted/20">
             <div className="flex items-center gap-3">
               <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                 <Bot className="h-6 w-6 text-primary" />
               </div>
               <div>
                 <CardTitle>TradeBot Assistant</CardTitle>
                 <CardDescription>Ask about stocks, predictions, or market news.</CardDescription>
               </div>
             </div>
           </CardHeader>
           <CardContent className="flex-1 p-0 overflow-hidden relative">
             <ScrollArea className="h-full p-4">
                <div className="space-y-4 w-full h-[400px]">
                  <div className="flex justify-end">
                    <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-[80%] text-sm">
                      Should I buy Tata Motors today?
                    </div>
                  </div>
                  <div className="flex justify-start">
                    <div className="bg-muted p-3 rounded-lg max-w-[80%] text-sm space-y-2">
                      <p>Based on my analysis of <strong>TATAMOTORS</strong>:</p>
                      <ul className="list-disc pl-4 space-y-1">
                        <li><strong>Technicals:</strong> RSI is at 62 (Neutral-Bullish). MACD just crossed above signal.</li>
                        <li><strong>Sentiment:</strong> Positive (78% from news items).</li>
                        <li><strong>Prediction (LSTM):</strong> 65% chance of upward movement over next 3 days.</li>
                      </ul>
                      <p className="font-medium text-green-500 pt-2">Verdict: Favorable for short-term swing trade.</p>
                    </div>
                  </div>
                </div>
             </ScrollArea>
           </CardContent>
           <div className="p-4 border-t bg-background">
              <form className="flex gap-2">
                <Input placeholder="E.g., Which stocks are trending today?" className="flex-1" />
                <Button type="submit"><MessageSquare className="h-4 w-4 mr-2" /> Ask AI</Button>
              </form>
           </div>
        </Card>
      </div>
    </div>
  )
}
