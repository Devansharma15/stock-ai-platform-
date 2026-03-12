import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BatteryCharging, PieChart as PieChartIcon, TrendingUp, Wallet } from "lucide-react"
import { getQuotes } from "@/actions/market-data"
import { PortfolioCharts } from "./portfolio-charts" // Need to extract client components for Recharts

// Our mock database state for portfolio holdings
const PORTFOLIO_DB = [
  { symbol: "TCS.NS", name: "Tata Consultancy", qty: 10, avgPrice: 3800 },
  { symbol: "HDFCBANK.NS", name: "HDFC Bank", qty: 25, avgPrice: 1500 },
  { symbol: "RELIANCE.NS", name: "Reliance Ind.", qty: 15, avgPrice: 2850 },
  { symbol: "AAPL", name: "Apple Inc.", qty: 5, avgPrice: 165 }, // Added US stock
]

export default async function PortfolioPage() {
  // Fetch LIVE data for holdings
  const quotes = await getQuotes(PORTFOLIO_DB.map(h => h.symbol));

  // Calculate live portfolio metrics
  let totalCurrentValue = 0;
  let totalInvested = 0;
  let todaysPL = 0;

  const enrichedHoldings = PORTFOLIO_DB.map(holding => {
    const liveData = quotes.find(q => q.symbol === holding.symbol);
    const ltp = liveData?.price || holding.avgPrice; // Fallback to avg if API fails
    const currentVal = ltp * holding.qty;
    const invested = holding.avgPrice * holding.qty;
    
    totalCurrentValue += currentVal;
    totalInvested += invested;
    todaysPL += (liveData?.change || 0) * holding.qty;

    const returnPct = ((ltp - holding.avgPrice) / holding.avgPrice) * 100;

    return {
      ...holding,
      ltp,
      currentVal,
      returnPct: returnPct.toFixed(2),
      isProfitable: returnPct >= 0
    }
  });

  const totalReturn = totalCurrentValue - totalInvested;
  const totalReturnPct = (totalReturn / totalInvested) * 100;
  let currencyChar = "₹/$" // simplified since we mix INR/USD in this mockup

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Portfolio</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <Wallet className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{currencyChar}{totalCurrentValue.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
            <p className={`text-xs font-medium ${totalReturn >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {totalReturn >= 0 ? '+' : ''}{currencyChar}{totalReturn.toLocaleString(undefined, { maximumFractionDigits: 2 })} ({totalReturnPct.toFixed(2)}%)
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Invested Amount</CardTitle>
            <BatteryCharging className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{currencyChar}{totalInvested.toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
            <p className="text-xs text-muted-foreground">Original capital deployed</p>
          </CardContent>
        </Card>
        <Card>
           <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's P&L (Est.)</CardTitle>
            <TrendingUp className={`h-4 w-4 ${todaysPL >= 0 ? 'text-green-500' : 'text-red-500'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold ${todaysPL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
              {todaysPL >= 0 ? '+' : ''}{currencyChar}{todaysPL.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </div>
            <p className="text-xs text-muted-foreground">Based on current market</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Cash</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{currencyChar}12,450.00</div>
            <p className="text-xs text-muted-foreground">Buying power</p>
          </CardContent>
        </Card>
      </div>

      {/* We extracted the charts out into a separate Client Component so this page can remain a Server Component */}
      <PortfolioCharts /> 

      <Card>
        <CardHeader>
          <CardTitle>Current Holdings (Live Pricing)</CardTitle>
          <CardDescription>Real-time valuation of stocks in your portfolio.</CardDescription>
        </CardHeader>
        <CardContent>
           <div className="rounded-md border">
              <div className="grid grid-cols-4 md:grid-cols-6 gap-4 p-4 font-medium border-b bg-muted/50 text-sm items-center">
                <div className="col-span-2">Stock</div>
                <div>Qty / Avg</div>
                <div className="hidden md:block">Invested</div>
                <div>LTP / Current</div>
                <div className="text-right">Return</div>
              </div>
              {enrichedHoldings.map((stock) => (
                <div key={stock.symbol} className="grid grid-cols-4 md:grid-cols-6 gap-4 p-4 border-b last:border-0 hover:bg-muted/50 transition-colors items-center text-sm">
                  <div className="col-span-2 flex flex-col">
                    <span className="font-bold">{stock.symbol.replace('.NS', '')}</span>
                    <span className="text-xs text-muted-foreground truncate" title={stock.name}>{stock.name}</span>
                  </div>
                  <div className="flex flex-col">
                    <span>{stock.qty}</span>
                    <span className="text-xs text-muted-foreground">{currencyChar}{stock.avgPrice.toLocaleString()}</span>
                  </div>
                  <div className="hidden md:block">{currencyChar}{stock.currentVal.toLocaleString(undefined, {maximumFractionDigits: 1})} / {currencyChar}{(stock.avgPrice * stock.qty).toLocaleString(undefined, {maximumFractionDigits:0})}</div>
                  <div className="flex flex-col">
                    <span className="font-medium">{currencyChar}{stock.ltp.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
                  </div>
                  <div className={`text-right font-bold flex flex-col items-end ${stock.isProfitable ? 'text-green-500' : 'text-red-500'}`}>
                    <span>{stock.isProfitable ? '+' : ''}{stock.returnPct}%</span>
                  </div>
                </div>
              ))}
            </div>
        </CardContent>
      </Card>
      
    </div>
  )
}
