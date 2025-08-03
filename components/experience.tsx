"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar, Code } from "lucide-react"

export default function Experience() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )

    const section = document.getElementById("experience")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="py-24 px-4 md:px-8 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div
          className={`space-y-4 text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-block">
            <div className="terminal-window mx-auto">
              <div className="terminal-header">
                <div className="terminal-dot bg-red-500"></div>
                <div className="terminal-dot bg-yellow-500"></div>
                <div className="terminal-dot bg-green-500"></div>
                <span className="ml-2 text-xs text-muted-foreground font-mono">experience.js</span>
              </div>
              <div className="terminal-body text-center py-2 px-4">
                <span className="code-keyword">export</span> <span className="code-keyword">default</span>{" "}
                <span className="code-function">Experience</span>()
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight dev-gradient">Experience</h2>
          <div className="w-20 h-1 bg-primary/50 mx-auto"></div>
        </div>

        <div className="space-y-8">
          <Card
            className={`glass-card overflow-hidden transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary/50"></div>
            <CardContent className="p-6 mt-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold flex items-center">
                    <Briefcase className="mr-2 h-5 w-5 text-primary" />
                    Blockchain Developer | Web3 Innovator
                  </h3>
                  <p className="text-muted-foreground flex items-center mt-1">
                    <Code className="mr-2 h-4 w-4" />
                    Freelance
                  </p>
                </div>
                <Badge variant="outline" className="w-fit border-primary/50 text-primary">
                  <Calendar className="mr-2 h-4 w-4" />
                  Present
                </Badge>
              </div>

              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                <li>Specializing in Solana, zkEVM, smart contracts, decentralized identity (DID)</li>
                <li>Built scalable DApps leveraging Solana's high throughput (65,000 TPS) and low transaction fees</li>
                <li>Implemented zero-knowledge proofs for privacy-preserving identity verification systems</li>
              </ul>
            </CardContent>
          </Card>

          <Card
            className={`glass-card overflow-hidden transition-all duration-700 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary/50"></div>
            <CardContent className="p-6 mt-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold flex items-center">
                    <Briefcase className="mr-2 h-5 w-5 text-primary" />
                    Core Contributor
                  </h3>
                  <p className="text-muted-foreground flex items-center mt-1">
                    <Code className="mr-2 h-4 w-4" />
                    Superteam Kolkata
                  </p>
                </div>
                <Badge variant="outline" className="w-fit border-primary/50 text-primary">
                  <Calendar className="mr-2 h-4 w-4" />
                  2023 - Present
                </Badge>
              </div>

              <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                <li>Awarded Superteam x CoinDCX Grant at Radar Hackathon</li>
                <li>Led development of cross-chain DeFi solutions at Hacker House Goa (Track Winner)</li>
                <li>Architected smart contracts for decentralized identity management systems</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

