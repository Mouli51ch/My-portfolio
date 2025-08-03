"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Award, Star, Medal } from "lucide-react"

interface Achievement {
  icon: React.ReactNode
  title: string
  description: string
  color: string
}

export default function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  const achievements: Achievement[] = [
    {
      icon: <Trophy className="h-8 w-8" />,
      title: "Superteam x CoinDCX Grant Winner",
      description: "Awarded at Radar Hackathon for innovative blockchain solution",
      color: "from-yellow-500 to-yellow-600",
    },
    {
      icon: <Award className="h-8 w-8" />,
      title: "Track Winner at Hacker House Goa",
      description: "Led development of cross-chain DeFi solutions",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Finalist at Hack On Blocks & EduChain",
      description: "Recognized for technical innovation and problem-solving",
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: <Medal className="h-8 w-8" />,
      title: "Finalist at Multiple Web3 Hackathons",
      description: "Consistently demonstrated technical excellence in competitive environments",
      color: "from-green-500 to-green-600",
    },
  ]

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

    const section = document.getElementById("achievements")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="achievements" className="py-24 px-4 md:px-8 max-w-6xl mx-auto">
      <div
        className={`space-y-4 text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0 translate-y-10"}`}
      >
        <div className="inline-block">
          <div className="terminal-window mx-auto">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="ml-2 text-xs text-muted-foreground font-mono">achievements.js</span>
            </div>
            <div className="terminal-body text-center py-2 px-4">
              <span className="code-keyword">const</span> <span className="code-function">Achievements</span> = (){" "}
              <span className="code-keyword">{`=>`}</span> {`{...}`}
            </div>
          </div>
        </div>
        <h2 className="text-3xl font-bold tracking-tight dev-gradient">Achievements</h2>
        <div className="w-20 h-1 bg-primary/50 mx-auto"></div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Recognition for my contributions to the blockchain and Web3 ecosystem
        </p>
      </div>

      <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {achievements.map((achievement, index) => (
          <Card
            key={index}
            className={`glass-card h-full transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <CardContent className="p-6 flex flex-col items-center text-center h-full">
              <div className={`mb-4 p-3 rounded-full bg-gradient-to-br ${achievement.color} text-white`}>
                {achievement.icon}
              </div>
              <h3 className="text-lg font-medium mb-2">{achievement.title}</h3>
              <p className="text-muted-foreground text-sm">{achievement.description}</p>

              <div className="mt-4 w-full pt-4 border-t border-border">
                <div className="terminal-body text-xs py-1 px-2 text-left">
                  <span className="code-comment">// Achievement unlocked: {achievement.title}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

