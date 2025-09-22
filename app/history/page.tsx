"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScanHistoryManager, type ScanHistoryItem } from "@/lib/scan-history"
import {
  History,
  Search,
  Filter,
  Trash2,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Calendar,
  Globe,
  TrendingUp,
  Clock,
} from "lucide-react"

export default function HistoryPage() {
  const [history, setHistory] = useState<ScanHistoryItem[]>([])
  const [filteredHistory, setFilteredHistory] = useState<ScanHistoryItem[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [riskFilter, setRiskFilter] = useState<string>("all")
  const [stats, setStats] = useState({
    total: 0,
    safe: 0,
    suspicious: 0,
    malicious: 0,
    safePercentage: 0,
    suspiciousPercentage: 0,
    maliciousPercentage: 0,
  })

  useEffect(() => {
    const loadHistory = () => {
      const historyData = ScanHistoryManager.getHistory()
      const statsData = ScanHistoryManager.getStats()
      setHistory(historyData)
      setFilteredHistory(historyData)
      setStats(statsData)
    }

    loadHistory()

    // Listen for storage changes
    const handleStorageChange = () => loadHistory()
    window.addEventListener("storage", handleStorageChange)

    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  useEffect(() => {
    let filtered = history

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.domain.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Apply risk filter
    if (riskFilter !== "all") {
      filtered = filtered.filter((item) => item.riskLevel === riskFilter)
    }

    setFilteredHistory(filtered)
  }, [history, searchTerm, riskFilter])

  const clearHistory = () => {
    ScanHistoryManager.clearHistory()
    setHistory([])
    setFilteredHistory([])
    setStats({
      total: 0,
      safe: 0,
      suspicious: 0,
      malicious: 0,
      safePercentage: 0,
      suspiciousPercentage: 0,
      maliciousPercentage: 0,
    })
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "safe":
        return <CheckCircle className="w-4 h-4 text-green-400" />
      case "suspicious":
        return <AlertTriangle className="w-4 h-4 text-yellow-400" />
      case "malicious":
        return <XCircle className="w-4 h-4 text-red-400" />
      default:
        return null
    }
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case "safe":
        return "bg-green-500/10 text-green-400 border-green-500/20"
      case "suspicious":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "malicious":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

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
                  <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-400 rounded-xl blur-md opacity-40"></div>
                  <div className="relative flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r from-primary/20 to-purple-400/20 border border-primary/30">
                    <History className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div>
                  <Badge 
                    variant="secondary" 
                    className="mb-3 bg-primary/10 text-primary border-primary/30"
                  >
                    <Clock className="w-3 h-3 mr-1" />
                    Scan Analytics
                  </Badge>
                  <h1 className="text-5xl font-bold text-balance mb-2">
                    <span className="gradient-text">Scan</span>
                    <span className="text-foreground"> History</span>
                  </h1>
                  <p className="text-xl text-muted-foreground text-pretty max-w-4xl leading-relaxed">
                    Review your QR code scanning history and security analysis results. Track threats over time, 
                    analyze security patterns, and gain insights into your scanning activity.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 animate-slide-up">
              <Card className="glass-card hover-glow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Total Scans</p>
                      <p className="text-4xl font-bold text-primary">{stats.total}</p>
                    </div>
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 border border-primary/20">
                      <History className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card hover-glow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Safe URLs</p>
                      <p className="text-4xl font-bold text-green-400">{stats.safe}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stats.safePercentage}%</p>
                    </div>
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card hover-glow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Suspicious</p>
                      <p className="text-4xl font-bold text-yellow-400">{stats.suspicious}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stats.suspiciousPercentage}%</p>
                    </div>
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-yellow-500/10 border border-yellow-500/20">
                      <AlertTriangle className="w-6 h-6 text-yellow-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-card hover-glow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Malicious</p>
                      <p className="text-4xl font-bold text-red-400">{stats.malicious}</p>
                      <p className="text-xs text-muted-foreground mt-1">{stats.maliciousPercentage}%</p>
                    </div>
                    <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20">
                      <XCircle className="w-6 h-6 text-red-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Filter Controls */}
            <Card className="gradient-border mb-8 animate-slide-up">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                  <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search URLs or domains..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 glass-effect bg-background/50"
                      />
                    </div>
                    <Select value={riskFilter} onValueChange={setRiskFilter}>
                      <SelectTrigger className="w-full sm:w-48 glass-effect bg-background/50">
                        <Filter className="w-4 h-4 mr-2" />
                        <SelectValue placeholder="Filter by risk" />
                      </SelectTrigger>
                      <SelectContent className="glass-effect">
                        <SelectItem value="all">All Risk Levels</SelectItem>
                        <SelectItem value="safe">Safe Only</SelectItem>
                        <SelectItem value="suspicious">Suspicious Only</SelectItem>
                        <SelectItem value="malicious">Malicious Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    variant="outline"
                    onClick={clearHistory}
                    className="text-red-400 hover:text-red-300 glass-effect hover:bg-red-500/10 border-red-500/20"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear History
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* History List */}
            <div className="space-y-4 animate-slide-up">
              {filteredHistory.length === 0 ? (
                <Card className="glass-card">
                  <CardContent className="p-16 text-center">
                    <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-muted/20 border border-border mx-auto mb-6">
                      <History className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">No scan history found</h3>
                    <p className="text-muted-foreground text-lg">
                      {history.length === 0
                        ? "Start scanning QR codes to see your history here"
                        : "No results match your current filters"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredHistory.map((item, index) => (
                  <Card
                    key={item.id}
                    className="glass-card hover-lift group"
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-4">
                          {getRiskIcon(item.riskLevel)}
                          <div>
                            <h3 className="font-bold text-lg">{item.domain}</h3>
                            <p className="text-sm text-muted-foreground flex items-center gap-2">
                              <Calendar className="w-3 h-3" />
                              {item.timestamp.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge variant="outline" className={getRiskColor(item.riskLevel)}>
                            {item.riskLevel.toUpperCase()}
                          </Badge>
                          <span className="text-lg font-bold">{item.riskScore}%</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-2 font-medium">URL</p>
                          <p className="text-sm font-mono glass-effect p-3 rounded border break-all">{item.url}</p>
                        </div>

                        {item.threats.length > 0 && (
                          <div>
                            <p className="text-xs text-muted-foreground mb-3 font-medium">Detected Threats</p>
                            <div className="flex flex-wrap gap-2">
                              {item.threats.slice(0, 3).map((threat, index) => (
                                <Badge key={index} variant="outline" className="text-xs">
                                  {threat.type}
                                </Badge>
                              ))}
                              {item.threats.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{item.threats.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border/50">
                          <div className="flex items-center gap-6">
                            <span className="flex items-center gap-2">
                              <Globe className="w-4 h-4" />
                              {item.geolocation}
                            </span>
                            <span>SSL: {item.sslStatus}</span>
                            <span>Method: {item.scanMethod}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span>Risk Score: {item.riskScore}%</span>
                            <div className="w-16 bg-secondary rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${
                                  item.riskLevel === "safe"
                                    ? "bg-green-400"
                                    : item.riskLevel === "suspicious"
                                      ? "bg-yellow-400"
                                      : "bg-red-400"
                                }`}
                                style={{ width: `${item.riskScore}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}