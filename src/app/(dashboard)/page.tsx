import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownRight, Activity, DollarSign, Users, Briefcase } from "lucide-react"
import { getQuotes, getTopMovers } from "@/actions/market-data"
import Link from "next/link"

export default async function DashboardPage() {
  const [indicesQuotes, { gainers }] = await Promise.all([
    getQuotes(["^NSEI", "^BSESN", "^IXIC"]),
    getTopMovers()
  ])

  // Mock data for user's portfolio since we haven't linked a DB yet
  const PORTFOLIO_MOCK = {
    balance: "₹1,45,231.89",
    change: "+₹20,345.00",
    changePct: "+14.5%",
    isUp: true
  }

  const friendlyNames: Record<string, string> = {
    "^NSEI": "NIFTY 50",
    "^BSESN": "SENSEX",
    "^IXIC": "NASDAQ",
  }

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{PORTFOLIO_MOCK.balance}</div>
            <p className={`text-xs ${PORTFOLIO_MOCK.isUp ? 'text-green-500' : 'text-red-500'}`}>
              {PORTFOLIO_MOCK.change} ({PORTFOLIO_MOCK.changePct})
            </p>
          </CardContent>
        </Card>

        {indicesQuotes.slice(0, 3).map((index) => {
          const isUp = index.change >= 0;
          return (
            <Card key={index.symbol}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{friendlyNames[index.symbol] || index.name}</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {index.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <p className={`text-xs flex items-center ${isUp ? 'text-green-500' : 'text-red-500'}`}>
                  {isUp ? <ArrowUpRight className="mr-1 h-3 w-3" /> : <ArrowDownRight className="mr-1 h-3 w-3" />}
                  {index.changePercent > 0 ? '+' : ''}{(index.changePercent).toFixed(2)}%
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Market Overview</CardTitle>
            <CardDescription className="text-muted-foreground flex items-center gap-1">
               <span className="relative flex h-2 w-2">
                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                 <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
               </span>
               Live Market Data Active
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center bg-muted/20 border-dashed border-2 rounded-xl m-4">
            <div className="text-center text-muted-foreground">
               <Activity className="h-10 w-10 mx-auto mb-2 opacity-50" />
               <p>Interactive Market Chart</p>
               <p className="text-xs">(Connecting to charting library in next phase)</p>
            </div>
          </CardContent>
        </Card>
        
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Top Movers Today</CardTitle>
            <CardDescription>Live data from active watch basket.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {gainers.slice(0, 5).map(stock => {
                const stockSymbolText = stock.symbol.replace('.NS', '');
                return (
                <div key={stock.symbol} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{stockSymbolText}</p>
                    <p className="text-xs text-muted-foreground truncate w-[120px]" title={stock.name}>
                      {stock.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{stock.price.toLocaleString(undefined, {minimumFractionDigits: 2})}</p>
                    <p className="text-xs text-green-500 font-medium">+{stock.changePercent.toFixed(2)}%</p>
                  </div>
                </div>
              )})}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Link href="/markets" className="text-sm text-primary hover:underline font-medium block text-center">
                 View Full Market Data &rarr;
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
