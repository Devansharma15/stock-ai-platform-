"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { PlayCircle, BookOpen, ExternalLink, Award } from "lucide-react"
import { Button } from "@/components/ui/button"

const VIDEOS = [
  { id: 1, title: "Stock Market Basics", duration: "12 mins", level: "Beginner" },
  { id: 2, title: "Reading Candlestick Charts", duration: "18 mins", level: "Intermediate" },
  { id: 3, title: "How RSI & MACD Work", duration: "25 mins", level: "Intermediate" },
  { id: 4, title: "Risk Management Strategies", duration: "15 mins", level: "Advanced" },
]

export default function LearnPage() {
  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between space-y-2">
         <div>
          <h2 className="text-3xl font-bold tracking-tight">Learning Hub</h2>
          <p className="text-muted-foreground">Master trading concepts before risking real capital.</p>
         </div>
         <Button><Award className="mr-2 h-4 w-4" /> Go to Quizzes</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 pt-4">
        {VIDEOS.map((video) => (
          <Card key={video.id} className="overflow-hidden group cursor-pointer hover:border-primary transition-colors">
            <div className="relative aspect-video bg-muted flex items-center justify-center">
              <PlayCircle className="absolute h-12 w-12 text-foreground/50 group-hover:text-primary transition-colors z-10" />
              <img src={`https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&q=80`} alt="Thumbnail" className="object-cover w-full h-full opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-0.5 text-xs rounded">
                {video.duration}
              </div>
            </div>
            <CardHeader className="p-4">
              <CardTitle className="text-lg">{video.title}</CardTitle>
              <CardDescription>{video.level}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t">
         <h3 className="text-xl font-bold mb-4">Reading Materials</h3>
         <div className="grid gap-4 md:grid-cols-2">
            <Card>
               <CardHeader>
                 <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5" /> Introduction to AI Trading</CardTitle>
               </CardHeader>
               <CardContent>
                 <p className="text-sm text-muted-foreground mb-4">Learn how machine learning algorithms predict stock movements using historical pattern recognition.</p>
                 <Button variant="outline" className="w-full justify-between">Read Chapter 1 <ExternalLink className="h-4 w-4" /></Button>
               </CardContent>
            </Card>
            <Card>
               <CardHeader>
                 <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5" /> Fundamental vs Technical Analysis</CardTitle>
               </CardHeader>
               <CardContent>
                 <p className="text-sm text-muted-foreground mb-4">Understand the difference between evaluating balance sheets and crunching price charts.</p>
                 <Button variant="outline" className="w-full justify-between">Read Chapter 2 <ExternalLink className="h-4 w-4" /></Button>
               </CardContent>
            </Card>
         </div>
      </div>
    </div>
  )
}
