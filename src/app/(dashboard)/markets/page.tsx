import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, TrendingUp, TrendingDown, Clock, Loader2, ArrowRightLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getQuotes, getTopMovers } from "@/actions/market-data"
import { TradeModal } from "@/components/trading/trade-modal"

export default async function MarketsPage() {
  // Fetch real-time data using Server Actions directly in the Server Component
  const indicesSymbols = ["^NSEI", "^BSESN", "^IXIC", "^GSPC"]
  const [indicesQuotes, { gainers, losers }] = await Promise.all([
    getQuotes(indicesSymbols),
    getTopMovers()
  ])

  // Map symbols to friendly names for UI display
  const friendlyNames: Record<string, string> = {
    "^NSEI": "NIFTY 50",
    "^BSESN": "SENSEX",
    "^IXIC": "NASDAQ",
    "^GSPC": "S&P 500"
  }

  return (
    <div className="flex-1 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Markets</h2>
          <p className="text-muted-foreground flex items-center gap-1 mt-1 text-sm">
             Live Market Data (Yahoo Finance)
          </p>
        </div>
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Search for stocks or indices..." 
            className="pl-8 bg-background"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {indicesQuotes.length > 0 ? indicesQuotes.map((index) => {
          const isUp = index.change >= 0;
          return (
            <Card key={index.symbol} className="overflow-hidden">
              <CardHeader className="p-4 pb-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {friendlyNames[index.symbol] || index.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-2 flex items-baseline justify-between">
                <div className="text-2xl font-bold">{index.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div className={`flex items-center text-sm font-medium ${isUp ? 'text-green-500' : 'text-red-500'}`}>
                  {isUp ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
                  {index.changePercent > 0 ? '+' : ''}{(index.changePercent).toFixed(2)}%
                </div>
              </CardContent>
            </Card>
          )
        }) : (
          <div className="col-span-full flex justify-center p-8 text-muted-foreground">
            <Loader2 className="h-6 w-6 animate-spin mr-2" /> Loading Live Indices...
          </div>
        )}
      </div>

      <Tabs defaultValue="gainers" className="w-full">
        <TabsList>
          <TabsTrigger value="gainers">Top Movers (Gainers)</TabsTrigger>
          <TabsTrigger value="losers">Top Movers (Losers)</TabsTrigger>
        </TabsList>
        <TabsContent value="gainers" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Gainers</CardTitle>
              <CardDescription>Live top performing stocks from active basket.</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="rounded-md border">
                 <div className="grid grid-cols-5 md:grid-cols-6 gap-4 p-4 font-medium border-b bg-muted/50 text-sm items-center">
                   <div className="col-span-2">Company</div>
                   <div>Price</div>
                   <div>Change</div>
                   <div className="hidden md:block">Currency</div>
                   <div className="text-right">Action</div>
                 </div>
                 {gainers.map((stock) => {
                   const stockSymbolText = stock.symbol.replace('.NS', '');
                   return (
                   <div key={stock.symbol} className="grid grid-cols-5 md:grid-cols-6 gap-4 p-4 border-b last:border-0 hover:bg-muted/50 transition-colors items-center text-sm">
                     <div className="col-span-2 flex flex-col">
                       <span className="font-bold">{stockSymbolText}</span>
                       <span className="text-xs text-muted-foreground truncate" title={stock.name}>{stock.name}</span>
                     </div>
                     <div className="font-medium">{stock.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
                     <div className="text-green-500 font-medium">+{stock.changePercent.toFixed(2)}%</div>
                     <div className="hidden md:block text-muted-foreground">{stock.currency}</div>
                     <div className="text-right">
                        <TradeModal 
                          stockSymbol={stockSymbolText} 
                          stockName={stock.name} 
                          currentPrice={stock.price} 
                          currency={stock.currency}
                          trigger={<Button size="sm" variant="outline" className="h-8"><ArrowRightLeft className="mr-2 h-4 w-4"/> Buy</Button>}
                        />
                     </div>
                   </div>
                 );
               })}
               </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="losers" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Top Losers</CardTitle>
              <CardDescription>Live underperforming stocks from active basket.</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="rounded-md border">
                 <div className="grid grid-cols-5 md:grid-cols-6 gap-4 p-4 font-medium border-b bg-muted/50 text-sm items-center">
                   <div className="col-span-2">Company</div>
                   <div>Price</div>
                   <div>Change</div>
                   <div className="hidden md:block">Currency</div>
                   <div className="text-right">Action</div>
                 </div>
                 {losers.map((stock) => {
                   const stockSymbolText = stock.symbol.replace('.NS', '');
                   return (
                   <div key={stock.symbol} className="grid grid-cols-5 md:grid-cols-6 gap-4 p-4 border-b last:border-0 hover:bg-muted/50 transition-colors items-center text-sm">
                     <div className="col-span-2 flex flex-col">
                       <span className="font-bold">{stockSymbolText}</span>
                       <span className="text-xs text-muted-foreground truncate" title={stock.name}>{stock.name}</span>
                     </div>
                     <div className="font-medium">{stock.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</div>
                     <div className="text-red-500 font-medium">{stock.changePercent.toFixed(2)}%</div>
                     <div className="hidden md:block text-muted-foreground">{stock.currency}</div>
                     <div className="text-right">
                        <TradeModal 
                          stockSymbol={stockSymbolText} 
                          stockName={stock.name} 
                          currentPrice={stock.price} 
                          currency={stock.currency}
                          trigger={<Button size="sm" variant="outline" className="h-8"><ArrowRightLeft className="mr-2 h-4 w-4"/> Buy</Button>}
                        />
                     </div>
                   </div>
                 );
               })}
               </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <div className="grid md:grid-cols-3 gap-6 pt-6">
        <div className="md:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Market Insights</CardTitle>
                <CardDescription>AI generated sentiment on current market conditions.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 bg-primary/10 rounded-md border border-primary/20 space-y-2">
                  <div className="flex items-center gap-2">
                     <div className="h-2 w-2 rounded-full bg-green-500" />
                     <h4 className="font-medium text-sm">Bullish Sentiment (Match Score: 78%)</h4>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    The market is showing strong upward momentum driven by the IT and Banking sectors. Global markets are mixed, showing caution.
                  </p>
                  <Button variant="link" className="p-0 h-auto text-sm text-primary">Read full AI analysis &rarr;</Button>
                </div>
              </CardContent>
            </Card>
        </div>
        <div>
           <Card className="h-full">
              <CardHeader>
                <CardTitle>Your Watchlist</CardTitle>
                <CardDescription>Quick glance at your saved stocks.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { symbol: "TCS.NS", price: "₹4,120.00", change: "-0.5%" },
                    { symbol: "INFY.NS", price: "₹1,650.00", change: "-1.1%" },
                    { symbol: "ITC.NS", price: "₹450.20", change: "+2.3%" }
                  ].map(stock => (
                    <div key={stock.symbol} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                      <div className="font-medium text-sm">{stock.symbol}</div>
                      <div className="text-sm font-medium">{stock.price}</div>
                      <div className={`text-xs ${stock.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                        {stock.change}
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full text-xs h-8">View Full Watchlist</Button>
                </div>
              </CardContent>
            </Card>
        </div>
      </div>
    </div>
  )
}
