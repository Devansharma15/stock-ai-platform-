"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDownLeft, ArrowUpRight, Clock, FileText, CheckCircle2 } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data representing a user's transaction history
const TRANSACTIONS = [
  { id: "TX-90218", type: "BUY", asset: "RELIANCE", amount: 25000, shares: 8.5, date: "2024-03-12T10:30:00Z", status: "COMPLETED", paymentMethod: "Web3 Wallet (ETH)" },
  { id: "TX-90217", type: "SELL", asset: "TCS", amount: 15200, shares: 4, date: "2024-03-10T14:15:00Z", status: "COMPLETED", paymentMethod: "Internal Balance" },
  { id: "TX-90216", type: "DEPOSIT", asset: "USD", amount: 50000, shares: null, date: "2024-03-01T09:00:00Z", status: "COMPLETED", paymentMethod: "Bank Transfer" },
  { id: "TX-90215", type: "BUY", asset: "HDFCBANK", amount: 35000, shares: 24, date: "2024-02-28T11:45:00Z", status: "COMPLETED", paymentMethod: "Internal Balance" },
  { id: "TX-90214", type: "BUY", asset: "INFY", amount: 12000, shares: 7.2, date: "2024-02-28T11:50:00Z", status: "PENDING", paymentMethod: "Web3 Wallet (ETH)" },
]

export default function TransactionsPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Order History</h2>
          <p className="text-muted-foreground">View your past trades, deposits, and Web3 transactions.</p>
        </div>
        <div className="flex items-center gap-2">
           <Badge variant="outline" className="px-3 py-1 font-medium"><CheckCircle2 className="mr-1 h-3 w-3 text-green-500"/> Web3 Sync Active</Badge>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5" /> Recent Transactions</CardTitle>
          <CardDescription>A comprehensive ledger of your platform activity.</CardDescription>
        </CardHeader>
        <CardContent>
           <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-between items-center mb-4">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="trades">Trades</TabsTrigger>
                <TabsTrigger value="funding">Funding</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="all" className="mt-0">
               <div className="rounded-md border">
                 <div className="grid grid-cols-5 md:grid-cols-7 gap-4 p-4 font-medium border-b bg-muted/50 text-sm">
                   <div className="col-span-2">Transaction ID / Date</div>
                   <div>Type</div>
                   <div>Asset</div>
                   <div className="text-right">Amount</div>
                   <div className="hidden md:block">Payment Method</div>
                   <div className="hidden md:block text-right">Status</div>
                 </div>
                 {TRANSACTIONS.map((tx) => (
                   <div key={tx.id} className="grid grid-cols-5 md:grid-cols-7 gap-4 p-4 border-b last:border-0 hover:bg-muted/50 transition-colors items-center text-sm">
                     <div className="col-span-2 flex flex-col">
                       <span className="font-bold">{tx.id}</span>
                       <span className="text-xs text-muted-foreground flex items-center">
                         <Clock className="mr-1 h-3 w-3" />
                         {new Date(tx.date).toLocaleDateString()} {new Date(tx.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                       </span>
                     </div>
                     <div>
                        <Badge 
                           variant={tx.type === 'BUY' ? 'default' : tx.type === 'SELL' ? 'destructive' : 'secondary'}
                           className={`font-bold ${tx.type === 'BUY' && 'bg-green-500 hover:bg-green-600'} ${tx.type === 'DEPOSIT' && 'bg-blue-500 hover:bg-blue-600'} ${tx.type === 'SELL' && 'bg-red-500 hover:bg-red-600'}`}
                        >
                           {tx.type === 'BUY' ? <ArrowDownLeft className="mr-1 h-3 w-3" /> : tx.type === 'SELL' ? <ArrowUpRight className="mr-1 h-3 w-3" /> : null}
                           {tx.type}
                        </Badge>
                     </div>
                     <div>
                       <span className="font-bold">{tx.asset}</span>
                       {tx.shares && <p className="text-xs text-muted-foreground">{tx.shares} shares</p>}
                     </div>
                     <div className="text-right font-medium">
                       ₹{tx.amount.toLocaleString()}
                     </div>
                     <div className="hidden md:block text-muted-foreground">{tx.paymentMethod}</div>
                     <div className="hidden md:block text-right">
                        <Badge variant={tx.status === 'COMPLETED' ? 'outline' : 'secondary'} className={tx.status === 'COMPLETED' ? 'text-green-500 border-green-500/20 bg-green-500/10' : 'text-yellow-500 border-yellow-500/20 bg-yellow-500/10'}>
                          {tx.status}
                        </Badge>
                     </div>
                   </div>
                 ))}
               </div>
            </TabsContent>
            
            {/* Trades Tab (Filtered) */}
            <TabsContent value="trades" className="mt-0">
               <div className="rounded-md border">
                 <div className="grid grid-cols-5 md:grid-cols-7 gap-4 p-4 font-medium border-b bg-muted/50 text-sm">
                   <div className="col-span-2">Transaction ID / Date</div>
                   <div>Type</div>
                   <div>Asset</div>
                   <div className="text-right">Amount</div>
                   <div className="hidden md:block">Payment Method</div>
                   <div className="hidden md:block text-right">Status</div>
                 </div>
                 {TRANSACTIONS.filter(t => t.type === 'BUY' || t.type === 'SELL').map((tx) => (
                   <div key={tx.id} className="grid grid-cols-5 md:grid-cols-7 gap-4 p-4 border-b last:border-0 hover:bg-muted/50 transition-colors items-center text-sm">
                      <div className="col-span-2 flex flex-col">
                       <span className="font-bold">{tx.id}</span>
                       <span className="text-xs text-muted-foreground">
                         {new Date(tx.date).toLocaleDateString()}
                       </span>
                     </div>
                     <div>
                        <Badge variant="outline" className={tx.type === 'BUY' ? 'text-green-500' : 'text-red-500'}>
                           {tx.type}
                        </Badge>
                     </div>
                     <div>
                       <span className="font-bold">{tx.asset}</span>
                       {tx.shares && <p className="text-xs text-muted-foreground">{tx.shares} shares</p>}
                     </div>
                     <div className="text-right font-medium">₹{tx.amount.toLocaleString()}</div>
                     <div className="hidden md:block text-muted-foreground">{tx.paymentMethod}</div>
                     <div className="hidden md:block text-right">
                        <span>{tx.status}</span>
                     </div>
                   </div>
                 ))}
               </div>
            </TabsContent>

             {/* Funding Tab (Filtered) */}
             <TabsContent value="funding" className="mt-0">
               <div className="rounded-md border p-8 text-center text-muted-foreground">
                 Funding history will appear here. No deposits found in current view.
               </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
      
    </div>
  )
}
