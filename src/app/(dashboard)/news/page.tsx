"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Newspaper, Rss, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const NEWS_MOCK = [
  { id: 1, title: "RBI keeps repo rate unchanged at 6.5%, signals inflation wait-and-watch", source: "Financial Express", time: "2 hours ago", sentiment: "Neutral" },
  { id: 2, title: "Tech stocks rally on Wall Street following strong AI earnings reports", source: "Bloomberg", time: "5 hours ago", sentiment: "Positive" },
  { id: 3, title: "Oil prices surge amid Middle East tensions, impacting global markets", source: "Reuters", time: "8 hours ago", sentiment: "Negative" },
]

export default function NewsPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">News & IPOs</h2>
          <p className="text-muted-foreground">Market updates and upcoming public offerings.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="h-[600px] flex flex-col">
           <CardHeader>
             <CardTitle className="flex items-center gap-2"><Newspaper className="h-5 w-5" /> Financial News Feed</CardTitle>
             <CardDescription>Live updates from global and domestic markets.</CardDescription>
           </CardHeader>
           <CardContent className="flex-1 overflow-y-auto space-y-4">
             {NEWS_MOCK.map(news => (
               <div key={news.id} className="border-b last:border-0 pb-4 last:pb-0 space-y-2 group cursor-pointer">
                 <div className="flex justify-between items-start">
                    <Badge variant={news.sentiment === 'Positive' ? 'default' : news.sentiment === 'Negative' ? 'destructive' : 'secondary'} className="mb-2">
                      {news.sentiment}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center"><Rss className="h-3 w-3 mr-1" />{news.time}</span>
                 </div>
                 <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{news.title}</h4>
                 <p className="text-xs text-muted-foreground">Source: {news.source}</p>
               </div>
             ))}
           </CardContent>
        </Card>

        <div className="space-y-6">
           <Card>
             <CardHeader>
               <CardTitle>Upcoming IPOs</CardTitle>
               <CardDescription>Hot upcoming public offerings.</CardDescription>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg border">
                  <div>
                    <h4 className="font-bold text-sm">TechNova Solutions Ltd.</h4>
                    <p className="text-xs text-muted-foreground">Opens: Tomorrow | Price: ₹450-₹475</p>
                  </div>
                  <Badge className="bg-blue-500 hover:bg-blue-600">Subscribe</Badge>
                </div>
                <div className="flex justify-between items-center p-3 bg-muted rounded-lg border">
                  <div>
                    <h4 className="font-bold text-sm">GreenEnergy Power</h4>
                    <p className="text-xs text-muted-foreground">Opens: 15 Mar | Price: ₹120-₹135</p>
                  </div>
                  <Badge variant="outline">View Details</Badge>
                </div>
             </CardContent>
           </Card>

           <Card className="bg-primary/5 border-primary/20">
             <CardHeader>
               <CardTitle>News Sentiment Impact</CardTitle>
               <CardDescription>AI correlation between news and stock performance.</CardDescription>
             </CardHeader>
             <CardContent>
               <p className="text-sm">Our AI models predict that the current tech rally news has a <strong>82% probability</strong> of lifting <strong>TCS</strong> and <strong>INFY</strong> by 1-2% in the current session.</p>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  )
}
