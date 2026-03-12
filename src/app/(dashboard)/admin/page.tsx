import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Server, Activity, Cpu } from "lucide-react"

export default function AdminDashboardPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <div>
           <h2 className="text-3xl font-bold tracking-tight">Admin Portal</h2>
           <p className="text-muted-foreground mt-1 text-lg">System Monitoring and User Management Dashboard</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">14,231</div>
            <p className="text-xs text-muted-foreground">+573 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.98%</div>
            <p className="text-xs text-muted-foreground">0 outages in 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Market Data Feed</CardTitle>
            <Activity className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Online</div>
            <p className="text-xs text-muted-foreground">32ms avg latency via Yahoo Finance API</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Service Loads</CardTitle>
            <Cpu className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24% CPU</div>
            <p className="text-xs text-muted-foreground">FastAPI Predictor Node healthy</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7 pt-4 border-t mt-4">
         <Card className="col-span-4">
            <CardHeader>
               <CardTitle>Recent User Signups</CardTitle>
               <CardDescription>Latest accounts registered on the platform</CardDescription>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                  {[1, 2, 3, 4].map(idx => (
                    <div key={idx} className="flex items-center gap-4">
                       <div className="bg-primary/10 h-10 w-10 flex items-center justify-center rounded-full text-primary font-bold">
                          U{idx}
                       </div>
                       <div>
                          <p className="text-sm font-medium">user{idx}@example.com</p>
                          <p className="text-xs text-muted-foreground">Joined {idx} hours ago</p>
                       </div>
                       <div className="ml-auto font-medium text-xs text-green-500">Active</div>
                    </div>
                  ))}
               </div>
            </CardContent>
         </Card>

         <Card className="col-span-3">
            <CardHeader>
               <CardTitle>AI Prediction Accuracy</CardTitle>
               <CardDescription>Rolling 30-day performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 flex flex-col items-center justify-center">
               <div className="text-center">
                  <div className="text-5xl font-bold text-primary">68.4%</div>
                  <p className="mt-2 text-sm text-muted-foreground">Directional Hit Rate (LSTM Mock Model)</p>
               </div>
               
               <div className="w-full space-y-2 mt-4 text-sm font-medium border-t pt-4">
                  <div className="flex justify-between">
                     <span>Tech Sector (AAPL, MSFT)</span>
                     <span className="text-green-500">72.1%</span>
                  </div>
                  <div className="flex justify-between">
                     <span>Indian Market (RELIANCE, TCS)</span>
                     <span className="text-green-500">65.8%</span>
                  </div>
                  <div className="flex justify-between">
                     <span>Automotive (TSLA, F)</span>
                     <span className="text-yellow-600">54.0%</span>
                  </div>
               </div>
            </CardContent>
         </Card>
      </div>
    </div>
  )
}
