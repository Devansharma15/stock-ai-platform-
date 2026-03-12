"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  LineChart,
  Wallet,
  Newspaper,
  BookOpen,
  GraduationCap,
  Settings,
  Bot,
  Briefcase,
  History,
  Eye,
  Gavel,
  Shield
} from "lucide-react"

import { cn } from "@/lib/utils"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Markets", href: "/markets", icon: LineChart },
  { name: "Watchlist", href: "/watchlist", icon: Eye },
  { name: "Portfolio", href: "/portfolio", icon: Briefcase },
  { name: "Transactions", href: "/transactions", icon: History },
  { name: "AI Advisor", href: "/ai-advisor", icon: Bot },
  { name: "Prediction Market", href: "/prediction-market", icon: Gavel },
  { name: "News & IPOs", href: "/news", icon: Newspaper },
  { name: "Learning", href: "/learn", icon: GraduationCap },
  { name: "Admin Portal", href: "/admin", icon: Shield },
  { name: "Settings", href: "/settings", icon: Settings },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-full w-64 flex-col border-r bg-background">
      <div className="flex h-16 items-center px-6 border-b">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <LineChart className="h-6 w-6 text-primary" />
          <span>TradeAI</span>
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "group flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 shrink-0",
                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
