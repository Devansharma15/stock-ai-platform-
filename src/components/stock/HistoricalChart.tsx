"use client"

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"
import { type ChartDataPoint } from "@/actions/market-data"
import { format } from "date-fns"

interface HistoricalChartProps {
  data: ChartDataPoint[]
}

export function HistoricalChart({ data }: HistoricalChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-muted-foreground">
        No historical data available for this period.
      </div>
    )
  }

  // Calculate the min and max for the Y axis to make the chart look better
  const minClose = Math.min(...data.map(d => d.close));
  const maxClose = Math.max(...data.map(d => d.close));
  
  // Add some padding to the domain
  const padding = (maxClose - minClose) * 0.1;
  const domainMin = Math.max(0, minClose - padding);
  const domainMax = maxClose + padding;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.2} />
        <XAxis 
          dataKey="date" 
          axisLine={false} 
          tickLine={false} 
          tickMargin={10} 
          tickFormatter={(value) => {
             // value is 'YYYY-MM-DD'
             try {
               const date = new Date(value);
               return format(date, "MMM d");
             } catch (e) {
               return value;
             }
          }}
          minTickGap={30}
        />
        <YAxis 
          domain={[domainMin, domainMax]} 
          axisLine={false} 
          tickLine={false} 
          tickFormatter={(value) => value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          width={60}
        />
        <Tooltip 
          contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          labelFormatter={(label) => {
             try {
               return format(new Date(label as string), "MMMM d, yyyy");
             } catch (e) {
               return label;
             }
          }}
          formatter={(value: number) => [value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 'Price']}
        />
        <Line 
           type="monotone" 
           dataKey="close" 
           stroke="hsl(var(--primary))" 
           strokeWidth={2} 
           dot={false} 
           activeDot={{ r: 6, strokeWidth: 0 }} 
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
