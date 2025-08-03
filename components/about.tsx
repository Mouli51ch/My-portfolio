"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, GraduationCap, Mail, Users, Code, Layers, Database } from "lucide-react"

export default function About() {
  const [activeTab, setActiveTab] = useState("profile")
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

    const section = document.getElementById("about")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const handleTabChange = (value: string) => {
    setActiveTab(value)
  }

  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-6xl mx-auto">
      <div
        className={`space-y-4 text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0 translate-y-10"}`}
      >
        <div className="inline-block">
          <div className="terminal-window mx-auto neon-border">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="ml-2 text-xs text-muted-foreground font-mono">about.js</span>
            </div>
            <div className="terminal-body text-center py-2 px-4">
              <span className="code-keyword">const</span> <span className="code-function">About</span> = (){" "}
              <span className="code-keyword">{`=>`}</span> {`{...}`}
            </div>
          </div>
        </div>
        <h2 className="text-3xl font-bold tracking-tight dev-gradient">About Me</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-primary via-accent to-primary/50 mx-auto"></div>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-center transition-all duration-700 delay-300 ${isVisible ? "opacity-100" : "opacity-0 translate-y-10"}`}
      >
        <div className="space-y-6">
          <Tabs defaultValue="profile" value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6 bg-secondary/50 p-1">
              <TabsTrigger value="profile" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <User className="h-4 w-4 mr-2" /> Profile
              </TabsTrigger>
              <TabsTrigger value="education" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <GraduationCap className="h-4 w-4 mr-2" /> Education
              </TabsTrigger>
              <TabsTrigger value="community" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                <Users className="h-4 w-4 mr-2" /> Community
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile" className="space-y-4">
              <div className="terminal-window">
                <div className="terminal-body">
                  <p className="mb-2">
                    <span className="code-comment">// Personal profile</span>
                  </p>
                  <p className="mb-2">
                    <span className="code-keyword">const</span> developer = {"{"}
                  </p>
                  <p className="ml-4 mb-1">
                    name: <span className="code-string">"Mouli Chakraborty"</span>,
                  </p>
                  <p className="ml-4 mb-1">
                    role:{" "}
                    <span className="code-string">"Blockchain Developer | Full Stack Developer | Web3 Innovator"</span>,
                  </p>
                  <p className="ml-4 mb-1">
                    expertise: [<span className="code-string">"Solana"</span>,{" "}
                    <span className="code-string">"zkEVM"</span>, <span className="code-string">"Smart Contracts"</span>
                    , <span className="code-string">"DID"</span>, <span className="code-string">"Full Stack"</span>],
                  </p>
                  <p className="ml-4 mb-1">
                    achievements: <span className="code-number">4</span>,
                  </p>
                  <p className="mb-2">{"}"}</p>
                </div>
              </div>

              <p className="text-lg text-muted-foreground">
                I'm a passionate <span className="text-primary font-medium">Blockchain Developer</span>,{" "}
                <span className="text-accent font-medium">Full Stack Developer</span> and{" "}
                <span className="text-primary font-medium">Web3 Innovator</span> specializing in building scalable
                decentralized applications on Solana and implementing zero-knowledge proofs for privacy-preserving
                systems.
              </p>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="flex flex-col items-center p-3 glass-card rounded-lg">
                  <Database className="h-6 w-6 text-neon-blue mb-2" />
                  <span className="text-sm font-medium">Blockchain</span>
                </div>
                <div className="flex flex-col items-center p-3 glass-card rounded-lg">
                  <Code className="h-6 w-6 text-neon-purple mb-2" />
                  <span className="text-sm font-medium">Full Stack</span>
                </div>
                <div className="flex flex-col items-center p-3 glass-card rounded-lg">
                  <Layers className="h-6 w-6 text-neon-cyan mb-2" />
                  <span className="text-sm font-medium">Web3</span>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="education" className="space-y-4">
              <div className="terminal-window">
                <div className="terminal-body">
                  <p className="mb-2">
                    <span className="code-comment">// Education details</span>
                  </p>
                  <p className="mb-2">
                    <span className="code-keyword">const</span> education = {"{"}
                  </p>
                  <p className="ml-4 mb-1">
                    degree: <span className="code-string">"B.Tech in Computer Science and Engineering"</span>,
                  </p>
                  <p className="ml-4 mb-1">
                    institution: <span className="code-string">"Sister Nivedita University"</span>,
                  </p>
                  <p className="ml-4 mb-1">duration: {"{"}</p>
                  <p className="ml-8 mb-1">
                    start: <span className="code-number">2022</span>,
                  </p>
                  <p className="ml-8 mb-1">
                    end: <span className="code-number">2026</span>
                  </p>
                  <p className="ml-4 mb-1">{"}"},</p>
                  <p className="mb-2">{"}"}</p>
                </div>
              </div>

              <p className="text-lg text-muted-foreground">
                Currently pursuing my B.Tech in Computer Science and Engineering at Sister Nivedita University
                (2022-2026), focusing on blockchain technologies and decentralized systems.
              </p>

              <div className="mt-6 p-4 glass-card rounded-lg border border-primary/20">
                <div className="flex items-center mb-2">
                  <GraduationCap className="h-5 w-5 text-primary mr-2" />
                  <h3 className="text-lg font-medium">Education Timeline</h3>
                </div>
                <div className="relative pl-6 border-l border-primary/30">
                  <div className="mb-4 relative">
                    <div className="absolute w-3 h-3 bg-primary rounded-full -left-[19px] top-1"></div>
                    <h4 className="text-base font-medium">B.Tech in Computer Science</h4>
                    <p className="text-sm text-muted-foreground">Sister Nivedita University • 2022-2026</p>
                  </div>
                  <div className="relative">
                    <div className="absolute w-3 h-3 bg-primary/50 rounded-full -left-[19px] top-1"></div>
                    <h4 className="text-base font-medium">Blockchain Specialization</h4>
                    <p className="text-sm text-muted-foreground">Self-paced learning & certifications</p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="community" className="space-y-4">
              <div className="terminal-window">
                <div className="terminal-body">
                  <p className="mb-2">
                    <span className="code-comment">// Community involvement</span>
                  </p>
                  <p className="mb-2">
                    <span className="code-keyword">const</span> community = [
                  </p>
                  <p className="ml-4 mb-1">{"{"}</p>
                  <p className="ml-8 mb-1">
                    role: <span className="code-string">"Active Developer"</span>,
                  </p>
                  <p className="ml-8 mb-1">
                    organization: <span className="code-string">"Superteam Kolkata"</span>
                  </p>
                  <p className="ml-4 mb-1">{"}"},</p>
                  <p className="ml-4 mb-1">{"{"}</p>
                  <p className="ml-8 mb-1">
                    role: <span className="code-string">"President"</span>,
                  </p>
                  <p className="ml-8 mb-1">
                    organization: <span className="code-string">"Geeks for Geeks SNU"</span>
                  </p>
                  <p className="ml-4 mb-1">{"}"},</p>
                  <p className="mb-2">]</p>
                </div>
              </div>

              <p className="text-lg text-muted-foreground">
                I'm actively involved in the blockchain community as a Core Contributor at Superteam Kolkata and serve
                as the President of Geeks for Geeks SNU. I regularly participate in Web3 hackathons to push the
                boundaries of what's possible in the decentralized space.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="p-4 glass-card rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                  <h4 className="font-medium flex items-center">
                    <Users className="h-4 w-4 text-primary mr-2" />
                    Superteam Kolkata
                  </h4>
                  <p className="text-sm text-muted-foreground">Active Developer & Core Contributor</p>
                  <p className="text-sm text-muted-foreground mt-1">Collaborating on Solana ecosystem projects</p>
                </div>
                <div className="p-4 glass-card rounded-lg border border-primary/20 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1">
                  <h4 className="font-medium flex items-center">
                    <Users className="h-4 w-4 text-primary mr-2" />
                    Geeks for Geeks SNU
                  </h4>
                  <p className="text-sm text-muted-foreground">President</p>
                  <p className="text-sm text-muted-foreground mt-1">Leading technical workshops and hackathons</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex flex-wrap gap-2 pt-4">
            <Badge variant="outline" className="text-primary border-primary/50 hover:bg-primary/10">
              Blockchain
            </Badge>
            <Badge variant="outline" className="text-primary border-primary/50 hover:bg-primary/10">
              Smart Contracts
            </Badge>
            <Badge variant="outline" className="text-primary border-primary/50 hover:bg-primary/10">
              DeFi
            </Badge>
            <Badge variant="outline" className="text-primary border-primary/50 hover:bg-primary/10">
              Zero-Knowledge Proofs
            </Badge>
            <Badge variant="outline" className="text-primary border-primary/50 hover:bg-primary/10">
              Decentralized Identity
            </Badge>
            <Badge variant="outline" className="text-accent border-accent/50 hover:bg-accent/10">
              Full Stack
            </Badge>
          </div>
        </div>

        <Card className="glass-card overflow-hidden glow-effect">
          <CardContent className="p-6 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl font-medium flex items-center">
                <GraduationCap className="mr-2 h-5 w-5 text-primary" />
                Education
              </h3>
              <p className="text-muted-foreground">B.Tech in Computer Science and Engineering</p>
              <p className="text-sm text-muted-foreground">Sister Nivedita University • 2022-2026</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium flex items-center">
                <Mail className="mr-2 h-5 w-5 text-primary" />
                Contact
              </h3>
              <p className="text-muted-foreground">m.chakrabortystudent24@gmail.com</p>
              <p className="text-muted-foreground">+91 8768644883</p>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-medium flex items-center">
                <Users className="mr-2 h-5 w-5 text-primary" />
                Community
              </h3>
              <p className="text-muted-foreground">Active Developer at Superteam Kolkata</p>
              <p className="text-muted-foreground">President of Geeks for Geeks SNU</p>
              <p className="text-muted-foreground">Regular Web3 Hackathon Participant</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

