"use client"

import { useState, useEffect } from "react"
import { QRScanner } from "@/components/qr-scanner"
import { Header } from "@/components/header"
import { Shield, Scan, BarChart3, History, Zap, Eye, Lock, ArrowRight, Star, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast Detection",
    description: "Advanced AI algorithms analyze QR codes in milliseconds",
    color: "from-yellow-400 to-orange-500"
  },
  {
    icon: Eye,
    title: "Deep Threat Analysis",
    description: "Multi-layer security scanning with comprehensive threat reports", 
    color: "from-purple-400 to-pink-500"
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Bank-grade encryption and security protocols protect your data",
    color: "from-green-400 to-blue-500"
  }
]

const stats = [
  { label: "QR Codes Scanned", value: "2.4M+", suffix: "" },
  { label: "Threats Detected", value: "125K+", suffix: "" },
  { label: "False Positives", value: "0.1%", suffix: "" },
  { label: "Detection Rate", value: "99.9%", suffix: "" }
]

export default function HomePage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 cyber-grid opacity-30"></div>
      
      {/* Mouse follower effect */}
      <div 
        className="fixed w-96 h-96 pointer-events-none z-0 opacity-30"
        style={{
          background: `radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)`,
          left: mousePosition.x - 192,
          top: mousePosition.y - 192,
          transition: 'all 0.3s ease-out'
        }}
      />

      <div className="relative z-10">
        <Header />

        {/* Hero Section */}
        <section className="relative">
          <div className="container mx-auto px-4 py-20">
            <div className="max-w-6xl mx-auto text-center">
              <div className="animate-fade-in">
                <Badge 
                  variant="outline" 
                  className="mb-6 px-4 py-2 text-sm bg-primary/10 border-primary/30 text-primary animate-pulse-glow"
                >
                  <Star className="w-4 h-4 mr-2" />
                  Next-Gen Security Platform
                </Badge>
                
                <h1 className="text-7xl font-bold mb-8 leading-tight">
                  <span className="gradient-text">Secure QR</span>
                  <br />
                  <span className="text-foreground">Code Scanner</span>
                </h1>
                
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
                  Advanced AI-powered security platform that detects malicious URLs, phishing attempts, 
                  and zero-day threats in QR codes. Protect your organization with enterprise-grade security.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                  <Link href="/scanner">
                    <Button size="lg" className="neon-button text-lg px-8 py-4 h-auto">
                      Start Scanning Now
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/dashboard">
                    <Button variant="outline" size="lg" className="glass-effect text-lg px-8 py-4 h-auto">
                      View Dashboard
                      <BarChart3 className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                  {stats.map((stat, index) => (
                    <div 
                      key={index}
                      className="animate-scale-in glass-card p-6 hover-glow"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Features Grid */}
              <div className="animate-slide-up">
                <h2 className="text-4xl font-bold mb-4">Why Choose SecureQR?</h2>
                <p className="text-xl text-muted-foreground mb-12">
                  Advanced technology meets intuitive design for the ultimate security experience
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                  {features.map((feature, index) => (
                    <Card 
                      key={index}
                      className="glass-card hover-lift group cursor-pointer"
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <CardContent className="p-8 text-center">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} p-4 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                          <feature.icon className="w-full h-full text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scanner Section */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <h2 className="text-5xl font-bold mb-6 gradient-text">Try It Now</h2>
                <p className="text-xl text-muted-foreground">
                  Experience our advanced QR security scanner in action
                </p>
              </div>
              
              <div className="animate-slide-up">
                <QRScanner />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="gradient-border p-12 animate-fade-in">
                <h2 className="text-4xl font-bold mb-6">Ready to Secure Your Organization?</h2>
                <p className="text-xl text-muted-foreground mb-8">
                  Join thousands of companies protecting themselves with our advanced QR security platform
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/dashboard">
                    <Button size="lg" className="neon-button text-lg px-8 py-4 h-auto">
                      <BarChart3 className="w-5 h-5 mr-2" />
                      Explore Dashboard
                    </Button>
                  </Link>
                  <Link href="/history">
                    <Button variant="outline" size="lg" className="glass-effect text-lg px-8 py-4 h-auto">
                      <History className="w-5 h-5 mr-2" />
                      View Scan History
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}