"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Code, Database, Layers, PenToolIcon as Tool } from "lucide-react"

interface Skill {
  name: string
  level: number
  color?: string
}

interface SkillCategory {
  icon: React.ReactNode
  skills: Skill[]
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState("blockchain")
  const [isVisible, setIsVisible] = useState(false)

  const skillCategories: Record<string, SkillCategory> = {
    blockchain: {
      icon: <Database className="h-5 w-5" />,
      skills: [
        { name: "Solana", level: 90, color: "#14F195" },
        { name: "Ethereum", level: 85, color: "#627EEA" },
        { name: "Polygon", level: 80, color: "#8247E5" },
      ],
    },
    smartContracts: {
      icon: <Code className="h-5 w-5" />,
      skills: [
        { name: "Solidity", level: 90, color: "#363636" },
        { name: "Rust", level: 85, color: "#DEA584" },
      ],
    },
    tools: {
      icon: <Tool className="h-5 w-5" />,
      skills: [
        { name: "Hardhat", level: 90, color: "#FFF100" },
        { name: "Truffle", level: 85, color: "#5E464D" },
        { name: "MongoDB", level: 88, color: "#4DB33D" },
        { name: "Express.js", level: 85, color: "#000000" },
      ],
    },
    frameworks: {
      icon: <Layers className="h-5 w-5" />,
      skills: [
        { name: "React.js", level: 90, color: "#61DAFB" },
        { name: "Next.js", level: 88, color: "#000000" },
        { name: "Node.js", level: 85, color: "#339933" },
        { name: "GraphQL", level: 75, color: "#E10098" },
      ],
    },
  }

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

    const section = document.getElementById("skills")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const handleTabChange = (value: string) => {
    setActiveTab(value)
  }

  return (
    <section id="skills" className="py-24 px-4 md:px-8 bg-secondary/20">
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
                <span className="ml-2 text-xs text-muted-foreground font-mono">skills.js</span>
              </div>
              <div className="terminal-body text-center py-2 px-4">
                <span className="code-keyword">export</span> <span className="code-keyword">const</span>{" "}
                <span className="code-function">Skills</span> = () <span className="code-keyword">{`=>`}</span>{" "}
                {`{...}`}
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight dev-gradient">Technical Proficiencies</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary via-accent to-primary/50 mx-auto"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My expertise spans across various blockchain technologies, smart contract languages, and development tools
          </p>
        </div>

        <div
          className={`w-full transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Tabs defaultValue="blockchain" value={activeTab} onValueChange={handleTabChange} className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 bg-secondary/50 p-1">
                <TabsTrigger
                  value="blockchain"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <Database className="h-4 w-4" />
                  <span className="hidden md:inline">Blockchain</span>
                </TabsTrigger>
                <TabsTrigger
                  value="smartContracts"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <Code className="h-4 w-4" />
                  <span className="hidden md:inline">Smart Contracts</span>
                </TabsTrigger>
                <TabsTrigger
                  value="tools"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <Tool className="h-4 w-4" />
                  <span className="hidden md:inline">Tools</span>
                </TabsTrigger>
                <TabsTrigger
                  value="frameworks"
                  className="flex items-center gap-2 data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  <Layers className="h-4 w-4" />
                  <span className="hidden md:inline">Frameworks</span>
                </TabsTrigger>
              </TabsList>
            </div>

            {Object.entries(skillCategories).map(([key, category]) => (
              <TabsContent key={key} value={key} className="mt-0">
                <Card className="glass-card border-none">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        {category.skills.slice(0, Math.ceil(category.skills.length / 2)).map((skill) => (
                          <div key={skill.name} className="space-y-2">
                            <div className="flex justify-between">
                              <span className="font-medium flex items-center">
                                <span
                                  className="inline-block w-3 h-3 rounded-full mr-2"
                                  style={{ backgroundColor: skill.color }}
                                ></span>
                                {skill.name}
                              </span>
                              <span className="text-muted-foreground font-mono">{skill.level}%</span>
                            </div>
                            <div className="skill-progress">
                              <div
                                className="skill-progress-bar transition-all duration-1000 ease-out"
                                style={{
                                  width: `${skill.level}%`,
                                  backgroundColor: skill.color || "hsl(var(--primary))",
                                }}
                              ></div>
                            </div>
                            <div className="terminal-body text-xs py-1 px-2">
                              <span className="code-comment">
                                // {skill.level >= 80 ? "Expert" : skill.level >= 70 ? "Advanced" : "Intermediate"}{" "}
                                level
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="space-y-6">
                        {category.skills.slice(Math.ceil(category.skills.length / 2)).map((skill) => (
                          <div key={skill.name} className="space-y-2">
                            <div className="flex justify-between">
                              <span className="font-medium flex items-center">
                                <span
                                  className="inline-block w-3 h-3 rounded-full mr-2"
                                  style={{ backgroundColor: skill.color }}
                                ></span>
                                {skill.name}
                              </span>
                              <span className="text-muted-foreground font-mono">{skill.level}%</span>
                            </div>
                            <div className="skill-progress">
                              <div
                                className="skill-progress-bar transition-all duration-1000 ease-out"
                                style={{
                                  width: `${skill.level}%`,
                                  backgroundColor: skill.color || "hsl(var(--primary))",
                                }}
                              ></div>
                            </div>
                            <div className="terminal-body text-xs py-1 px-2">
                              <span className="code-comment">
                                // {skill.level >= 80 ? "Expert" : skill.level >= 70 ? "Advanced" : "Intermediate"}{" "}
                                level
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  )
}

