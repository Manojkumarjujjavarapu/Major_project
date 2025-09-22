import { SecurityDashboard } from "@/components/security-dashboard"
import { Header } from "@/components/header"
import { Badge } from "@/components/ui/badge"
import { Shield, TrendingUp, Activity, BarChart3 } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Animated Background */}
      <div className="fixed inset-0 cyber-grid opacity-15"></div>
      
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 animate-fade-in">
              <div className="flex items-center gap-4 mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-green-400 rounded-xl blur-md opacity-40"></div>
                  <div className="relative flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r from-primary/20 to-green-400/20 border border-primary/30">
                    <BarChart3 className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div>
                  <Badge 
                    variant="secondary" 
                    className="mb-3 bg-primary/10 text-primary border-primary/30"
                  >
                    <Activity className="w-3 h-3 mr-1" />
                    Real-time Analytics
                  </Badge>
                  <h1 className="text-5xl font-bold text-balance mb-2">
                    <span className="gradient-text">Security</span>
                    <span className="text-foreground"> Dashboard</span>
                  </h1>
                  <p className="text-xl text-muted-foreground text-pretty max-w-4xl leading-relaxed">
                    Comprehensive threat intelligence and security metrics for QR code scanning activity. 
                    Monitor threats in real-time, analyze security patterns, and gain actionable insights.
                  </p>
                </div>
              </div>
            </div>

            <div className="animate-slide-up">
              <SecurityDashboard />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}