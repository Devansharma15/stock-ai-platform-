"use server"

import yahooFinance from 'yahoo-finance2'

export type StockQuote = {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  currency: string;
  marketState: string;
}

export async function getQuotes(symbols: string[]): Promise<StockQuote[]> {
  try {
    const quotes = await Promise.all(
      symbols.map(async (sym) => {
        try {
          const result: any = await yahooFinance.quote(sym);
          return {
            symbol: result.symbol,
            name: result.shortName || result.longName || result.symbol,
            price: result.regularMarketPrice || 0,
            change: result.regularMarketChange || 0,
            changePercent: result.regularMarketChangePercent || 0,
            currency: result.currency || 'USD',
            marketState: result.marketState || 'REGULAR',
          }
        } catch (err) {
          console.error(`Failed to fetch quote for ${sym}:`, err)
          return null
        }
      })
    )

    return quotes.filter((q): q is StockQuote => q !== null)
  } catch (error) {
    console.error("Error in getQuotes server action:", error)
    return []
  }
}

export async function getTopMovers(): Promise<{ gainers: StockQuote[], losers: StockQuote[] }> {
  try {
    // Yahoo Finance has screener capabilities, but to keep it simple and robust
    // we can request a batch of known highly active stocks, or use the query api.
    // For this example, we'll fetch daily screeners if available:
    const queryOptions = { count: 5, region: 'US', lang: 'en-US' };
    
    // Instead of raw screeners which might be finicky, let's fetch a fixed basket of popular stocks
    // and sort them to find our current 'movers' for the MVP:
    const basket = ['AAPL', 'MSFT', 'NVDA', 'TSLA', 'AMZN', 'META', 'GOOGL', 'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS']
    const quotes = await getQuotes(basket)
    
    // Sort all by changePercent descending
    const sorted = [...quotes].sort((a, b) => b.changePercent - a.changePercent)
    
    return {
      gainers: sorted.slice(0, 5),
      losers: sorted.slice().reverse().slice(0, 5)
    }
  } catch (error) {
    console.error("Error fetching top movers:", error)
    return { gainers: [], losers: [] }
  }
}

export type ChartDataPoint = {
  date: string;
  close: number;
}

export async function getHistoricalData(symbol: string, period: '1mo' | '3mo' | '1y' = '3mo'): Promise<ChartDataPoint[]> {
  try {
    const queryOptions: any = { period1: '' };
    const end = new Date();
    const start = new Date();
    
    if (period === '1mo') {
      start.setMonth(start.getMonth() - 1);
      queryOptions.interval = '1d';
    } else if (period === '3mo') {
      start.setMonth(start.getMonth() - 3);
      queryOptions.interval = '1d';
    } else if (period === '1y') {
      start.setFullYear(start.getFullYear() - 1);
      queryOptions.interval = '1wk';
    }
    
    queryOptions.period1 = start.toISOString().split('T')[0];
    // period2 is optional, defaults to now in yahoo-finance2

    const result: any[] = await yahooFinance.historical(symbol, queryOptions) as any[];
    
    return result.map((item: any) => ({
      date: item.date.toISOString().split('T')[0],
      close: item.close
    }));
  } catch (err) {
    console.error(`Failed to fetch historical data for ${symbol}:`, err);
    return [];
  }
}
