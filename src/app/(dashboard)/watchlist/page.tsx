"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Eye, Bell, Trash2, ArrowUpRight, ArrowDownRight, Loader2 } from "lucide-react"
import { getQuotes, type StockQuote } from "@/actions/market-data"
import Link from "next/link"

// Default mock watchlist until connected to DB
const DEFAULT_WATCHLIST = ["AAPL", "GOOGL", "MSFT", "RELIANCE.NS", "TCS.NS"]

export default function WatchlistPage() {
  const [watchlistSymbols, setWatchlistSymbols] = useState<string[]>(DEFAULT_WATCHLIST)
  const [quotes, setQuotes] = useState<StockQuote[]>([])
  const [loading, setLoading] = useState(true)
  const [searchSymbol, setSearchSymbol] = useState("")

  useEffect(() => {
    async function fetchWatchlist() {
      setLoading(true)
      if (watchlistSymbols.length > 0) {
        const data = await getQuotes(watchlistSymbols)
        setQuotes(data)
      } else {
        setQuotes([])
      }
      setLoading(false)
    }
    
    fetchWatchlist()
    
    // Refresh interval every 30s
    const interval = setInterval(fetchWatchlist, 30000)
    return () => clearInterval(interval)
  }, [watchlistSymbols])

  const handleAddStock = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchSymbol.trim()) return
    
    const sym = searchSymbol.trim().toUpperCase()
    if (watchlistSymbols.includes(sym)) {
      setSearchSymbol("")
      return
    }

    setWatchlistSymbols([...watchlistSymbols, sym])
    setSearchSymbol("")
  }

  const handleRemoveStock = (symbolToRemove: string) => {
    setWatchlistSymbols(prev => prev.filter(sym => sym !== symbolToRemove))
  }

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Your Watchlist</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Add Asset</CardTitle>
              <CardDescription>Monitor new stocks or indices.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddStock} className="flex gap-2 relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Symbol (e.g. TSLA)" 
                  className="pl-8" 
                  value={searchSymbol}
                  onChange={(e) => setSearchSymbol(e.target.value)}
                />
                <Button type="submit">Add</Button>
              </form>
            </CardContent>
          </Card>
          
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-medium text-sm">
                 <Bell className="h-4 w-4 text-primary" />
                 Price Alerts
              </CardTitle>
            </CardHeader>
            <CardContent>
               <p className="text-sm text-muted-foreground mb-4">You have no active price alerts.</p>
               <Button variant="outline" size="sm" className="w-full">Create New Alert</Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:w-2/3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                 <Eye className="h-5 w-5" /> Active Monitors ({watchlistSymbols.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading && quotes.length === 0 ? (
                <div className="flex justify-center p-8">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : watchlistSymbols.length === 0 ? (
                 <div className="text-center p-8 text-muted-foreground border-2 border-dashed rounded-md">
                   Your watchlist is empty. Add a symbol to start monitoring.
                 </div>
              ) : (
                <div className="rounded-md border">
                  <div className="grid grid-cols-5 md:grid-cols-6 gap-4 p-4 font-medium border-b bg-muted/50 text-sm">
                    <div className="col-span-2">Symbol</div>
                    <div>Price</div>
                    <div>Change %</div>
                    <div className="hidden md:block">Market State</div>
                    <div className="text-right">Actions</div>
                  </div>
                  {quotes.map((stock) => {
                    const isUp = stock.change >= 0;
                    return (
                    <div key={stock.symbol} className="grid grid-cols-5 md:grid-cols-6 gap-4 p-4 border-b last:border-0 hover:bg-muted/50 transition-colors items-center text-sm">
                      <div className="col-span-2 flex flex-col">
                        <Link href={`/stock/${stock.symbol}`} className="font-bold hover:underline">{stock.symbol.replace('.NS', '')}</Link>
                        <span className="text-xs text-muted-foreground truncate" title={stock.name}>{stock.name}</span>
                      </div>
                      <div className="font-medium">
                        {stock.price.toLocaleString(undefined, {minimumFractionDigits: 2})} <span className="text-xs text-muted-foreground">{stock.currency}</span>
                      </div>
                      <div className={`font-medium flex items-center ${isUp ? 'text-green-500' : 'text-red-500'}`}>
                        {isUp ? <ArrowUpRight className="mr-1 h-3 w-3" /> : <ArrowDownRight className="mr-1 h-3 w-3" />}
                        {isUp ? '+' : ''}{stock.changePercent.toFixed(2)}%
                      </div>
                      <div className="hidden md:block text-muted-foreground text-xs">{stock.marketState}</div>
                      <div className="text-right flex items-center justify-end gap-2">
                         <Button variant="ghost" size="icon" onClick={() => handleRemoveStock(stock.symbol)} className="h-8 w-8 text-muted-foreground hover:text-red-500">
                           <Trash2 className="h-4 w-4" />
                         </Button>
                      </div>
                    </div>
                  )})}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
