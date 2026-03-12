import { getQuotes, getHistoricalData } from "@/actions/market-data"
import { notFound } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, ArrowUpRight, ArrowDownRight, TrendingUp, BarChart3, Clock } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { HistoricalChart } from "@/components/stock/HistoricalChart"
import { TradeModal } from "@/components/trading/trade-modal"

interface StockPageProps {
  params: {
    symbol: string
  }
}

export default async function StockPage({ params }: StockPageProps) {
  const decodedSymbol = decodeURIComponent(params.symbol).toUpperCase()
  
  // Fetch Quote and 3 Month History concurrently
  const [quotes, history] = await Promise.all([
     getQuotes([decodedSymbol]),
     getHistoricalData(decodedSymbol, '3mo')
  ]);

  if (!quotes || quotes.length === 0) {
    notFound(); // Redirects to 404 page if not found
  }

  const stock = quotes[0];
  const isUp = stock.change >= 0;

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
        <Link href="/markets" className="hover:text-foreground flex items-center transition-colors">
          <ArrowLeft className="mr-1 h-4 w-4" /> Back to Markets
        </Link>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between space-y-4 md:space-y-0 pb-4 border-b">
        <div>
          <div className="flex items-center gap-3">
             <h1 className="text-4xl font-bold tracking-tight">{stock.symbol}</h1>
             <span className="text-xl text-muted-foreground mt-1">{stock.name}</span>
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
             <Clock className="h-3 w-3" /> Market State: <span className="font-medium text-foreground">{stock.marketState}</span>
          </p>
        </div>
        <div className="text-left md:text-right">
           <h2 className="text-4xl font-bold">
               {stock.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-lg text-muted-foreground font-normal">{stock.currency}</span>
           </h2>
           <p className={`text-lg font-medium flex items-center md:justify-end ${isUp ? 'text-green-500' : 'text-red-500'}`}>
               {isUp ? <ArrowUpRight className="mr-1 h-5 w-5" /> : <ArrowDownRight className="mr-1 h-5 w-5" />}
               {stock.change > 0 ? '+' : ''}{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
           </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-2">
        {/* Main Chart Section */}
        <div className="md:col-span-3 space-y-6">
           <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                 <div>
                    <CardTitle>Price History</CardTitle>
                    <CardDescription>3 Month Performance</CardDescription>
                 </div>
                 <BarChart3 className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
              <CardContent className="h-[400px] pt-4">
                 <HistoricalChart data={history} />
              </CardContent>
           </Card>

           <Card>
             <CardHeader>
               <CardTitle>Company Overview</CardTitle>
               <CardDescription>Fundamental details will be populated via external API in Phase 4.</CardDescription>
             </CardHeader>
             <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4">
                   <div>
                     <p className="text-sm text-muted-foreground mb-1">Sector</p>
                     <p className="font-medium">—</p>
                   </div>
                   <div>
                     <p className="text-sm text-muted-foreground mb-1">Industry</p>
                     <p className="font-medium">—</p>
                   </div>
                   <div>
                     <p className="text-sm text-muted-foreground mb-1">Market Cap</p>
                     <p className="font-medium">—</p>
                   </div>
                   <div>
                     <p className="text-sm text-muted-foreground mb-1">P/E Ratio</p>
                     <p className="font-medium">—</p>
                   </div>
                </div>
             </CardContent>
           </Card>
        </div>

        {/* Action Sidebar */}
        <div className="space-y-6">
           <Card className="border-primary/20 shadow-sm">
             <CardHeader>
               <CardTitle>Trade Actions</CardTitle>
               <CardDescription>Simulated execution via Web3</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                 <TradeModal 
                  stockSymbol={stock.symbol} 
                  stockName={stock.name} 
                  currentPrice={stock.price} 
                  currency={stock.currency}
                  trigger={<Button className="w-full font-bold text-lg h-12">Buy {stock.symbol}</Button>}
                 />
                 <Button variant="outline" className="w-full text-foreground h-12">Sell Short</Button>
                 
                 <div className="pt-4 border-t mt-4 text-sm text-center text-muted-foreground">
                    Estimated Gas: <span className="font-bold text-foreground">~0.001 ETH</span>
                 </div>
             </CardContent>
           </Card>

           <Card>
             <CardHeader>
               <CardTitle>Watchlist</CardTitle>
             </CardHeader>
             <CardContent>
                 <Button variant="secondary" className="w-full flex items-center justify-center">
                    <TrendingUp className="mr-2 h-4 w-4" /> Add to Watchlist
                 </Button>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}
