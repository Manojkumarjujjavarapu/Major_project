import { QRScanner } from "@/components/qr-scanner"
import { Header } from "@/components/header"
import { Badge } from "@/components/ui/badge"
import { Shield, Zap, Lock, Eye } from "lucide-react"

export default function ScannerPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Animated Background */}
      <div className="fixed inset-0 cyber-grid opacity-20"></div>
      
      <div className="relative z-10">
        <Header />
        <main className="container mx-auto px-4 py-12">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <Badge 
                variant="outline" 
                className="mb-6 px-4 py-2 bg-primary/10 border-primary/30 text-primary animate-pulse-glow"
              >
                <Zap className="w-4 h-4 mr-2" />
                Advanced AI Detection
              </Badge>
              
              <h1 className="text-6xl font-bold mb-6 text-balance">
                <span className="gradient-text">QR Security</span>
                <br />
                <span className="text-foreground">Scanner</span>
              </h1>
              
              <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto mb-12 leading-relaxed">
                Experience our cutting-edge AI-powered security scanner that detects malicious URLs, 
                phishing attempts, and advanced persistent threats in real-time.
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap justify-center gap-4 mb-12">
                <div className="flex items-center gap-2 px-4 py-2 glass-effect rounded-full">
                  <Shield className="w-4 h-4 text-green-400" />
                  <span className="text-sm">99.9% Detection Rate</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 glass-effect rounded-full">
                  <Eye className="w-4 h-4 text-purple-400" />
                  <span className="text-sm">Deep Threat Analysis</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 glass-effect rounded-full">
                  <Lock className="w-4 h-4 text-blue-400" />
                  <span className="text-sm">Zero Data Retention</span>
                </div>
              </div>
            </div>

            <div className="animate-slide-up">
              <QRScanner />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}