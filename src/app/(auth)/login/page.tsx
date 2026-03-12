import { Metadata } from "next"
import { AuthTabs } from "@/components/auth/AuthTabs"

export const metadata: Metadata = {
  title: "Authentication | TradeAI",
  description: "Login or create an account for TradeAI.",
}

export default function LoginPage() {
  return (
    <>
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email below to access your portfolio
        </p>
      </div>
      <AuthTabs />
    </>
  )
}
