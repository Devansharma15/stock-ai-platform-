"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"

const portfolioHistory = [
  { name: "Jan", value: 120000 },
  { name: "Feb", value: 125000 },
  { name: "Mar", value: 122000 },
  { name: "Apr", value: 130000 },
  { name: "May", value: 138000 },
  { name: "Jun", value: 145231 },
]

const assetAllocation = [
  { name: "Technology", value: 45, color: "#3b82f6" },
  { name: "Finance", value: 25, color: "#10b981" },
  { name: "Energy", value: 15, color: "#f59e0b" },
  { name: "Healthcare", value: 10, color: "#ef4444" },
  { name: "Cash", value: 5, color: "#8b5cf6" },
]

export function PortfolioCharts() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 lg:col-span-5">
           <CardHeader>
              <CardTitle>Portfolio Performance</CardTitle>
              <CardDescription>6-month growth trajectory</CardDescription>
           </CardHeader>
           <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={portfolioHistory}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                   <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} />
                   <YAxis hide domain={['dataMin - 10000', 'dataMax + 10000']} />
                   <Tooltip 
                     formatter={(value) => [`₹${(value as number).toLocaleString()}`, 'Value']}
                     contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                   />
                   <Line type="monotone" dataKey="value" stroke="hsl(var(--primary))" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                 </LineChart>
              </ResponsiveContainer>
           </CardContent>
        </Card>

        <Card className="col-span-3 lg:col-span-2">
           <CardHeader>
              <CardTitle>Asset Allocation</CardTitle>
              <CardDescription>Sector distribution</CardDescription>
           </CardHeader>
           <CardContent className="flex flex-col items-center justify-center">
             <div className="h-[200px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                   <Pie
                     data={assetAllocation}
                     cx="50%"
                     cy="50%"
                     innerRadius={60}
                     outerRadius={80}
                     paddingAngle={5}
                     dataKey="value"
                   >
                     {assetAllocation.map((entry, index) => (
                       <Cell key={`cell-${index}`} fill={entry.color} />
                     ))}
                   </Pie>
                   <Tooltip formatter={(value) => [`${value}%`, 'Allocation']} />
                 </PieChart>
               </ResponsiveContainer>
             </div>
             <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full mt-4 text-xs font-medium">
               {assetAllocation.map(asset => (
                 <div key={asset.name} className="flex items-center gap-2">
                   <div className="h-3 w-3 rounded-sm" style={{ backgroundColor: asset.color }} />
                   <span className="truncate">{asset.name}</span>
                 </div>
               ))}
             </div>
           </CardContent>
        </Card>
      </div>
  )
}
