import { Shield, Settings, History, BarChart3, Scan, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-border/20 backdrop-blur-xl bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-green-400 rounded-xl blur-md opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-primary/20 to-green-400/20 border border-primary/30 group-hover:border-primary/50 transition-all duration-300">
                <Shield className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-green-400 bg-clip-text text-transparent">
                SecureQR
              </h1>
              <p className="text-sm text-muted-foreground">AI-Powered Security</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild className="hover-glow relative group">
              <Link href="/scanner">
                <Scan className="w-4 h-4 mr-2 group-hover:text-primary transition-colors" />
                Scanner
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="hover-glow relative group">
              <Link href="/dashboard">
                <BarChart3 className="w-4 h-4 mr-2 group-hover:text-primary transition-colors" />
                Dashboard
              </Link>
            </Button>
            <Button variant="ghost" size="sm" asChild className="hover-glow relative group">
              <Link href="/history">
                <History className="w-4 h-4 mr-2 group-hover:text-primary transition-colors" />
                History
              </Link>
            </Button>
          </nav>

          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="sm" 
              className="hidden sm:flex hover-glow"
            >
              <Settings className="w-4 h-4" />
            </Button>
            
            <Link href="/scanner" className="hidden sm:block">
              <Button size="sm" className="neon-button">
                Get Started
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden mt-4 p-4 glass-card rounded-lg animate-fade-in">
            <div className="flex flex-col gap-2">
              <Button variant="ghost" size="sm" asChild className="justify-start">
                <Link href="/scanner" onClick={() => setIsMenuOpen(false)}>
                  <Scan className="w-4 h-4 mr-2" />
                  Scanner
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="justify-start">
                <Link href="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Dashboard
                </Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="justify-start">
                <Link href="/history" onClick={() => setIsMenuOpen(false)}>
                  <History className="w-4 h-4 mr-2" />
                  History
                </Link>
              </Button>
              <div className="border-t border-border/20 my-2"></div>
              <Link href="/scanner">
                <Button size="sm" className="w-full neon-button" onClick={() => setIsMenuOpen(false)}>
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}