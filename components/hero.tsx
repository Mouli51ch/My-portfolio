"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Terminal, Code, ChevronDown, Cpu, Database, Shield } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  const [typedText, setTypedText] = useState("")
  const fullText = "Blockchain Developer | Full Stack Developer | Web3 Innovator"
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1))
      }, 100)

      return () => clearTimeout(timeout)
    }
  }, [typedText, fullText])

  // Matrix-inspired background effect
  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const fontSize = 12
    const columns = Math.floor(canvas.width / fontSize)

    const drops: number[] = []
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100
    }

    const chars = "01"

    function draw() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      ctx.fillStyle = "rgba(77, 143, 255, 0.25)"
      ctx.font = `${fontSize}px var(--font-jetbrains-mono), monospace`

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)]
        ctx.fillText(text, i * fontSize, drops[i] * fontSize)

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0
        }

        drops[i]++
      }
    }

    const interval = setInterval(draw, 33)

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)

    return () => {
      clearInterval(interval)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-4 overflow-hidden pt-20 blockchain-grid">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/0 via-background/50 to-background" />

      <div
        className={`z-10 text-center space-y-8 max-w-4xl animate-fade-in w-full transition-all duration-1000 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <div className="terminal-window mx-auto w-full max-w-2xl neon-border">
          <div className="terminal-header">
            <div className="terminal-dot bg-red-500"></div>
            <div className="terminal-dot bg-yellow-500"></div>
            <div className="terminal-dot bg-green-500"></div>
            <span className="ml-2 text-xs text-muted-foreground font-mono">~/portfolio</span>
          </div>
          <div className="terminal-body">
            <p className="terminal-text mb-4">
              <span className="text-primary">~</span> <span className="text-muted-foreground">$</span> ./introduce.sh
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 dev-gradient tracking-tight">Mouli Chakraborty</h1>
            <div className="h-12 mt-4">
              <p className="text-xl md:text-2xl font-mono">
                <span className="text-muted-foreground">function</span> <span className="text-primary">role</span>(){" "}
                {"{"}
                <span className="text-white"> {typedText}</span>
                <span className="animate-blink">|</span> {"}"}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div
            className={`glass-card p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-700 delay-100 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Cpu className="h-8 w-8 text-neon-blue mb-2" />
            <h3 className="text-lg font-medium">Blockchain Expert</h3>
            <p className="text-sm text-muted-foreground text-center">Specialized in Solana & zkEVM</p>
          </div>

          <div
            className={`glass-card p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-700 delay-200 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Database className="h-8 w-8 text-neon-purple mb-2" />
            <h3 className="text-lg font-medium">Full Stack Developer</h3>
            <p className="text-sm text-muted-foreground text-center">Building seamless web experiences</p>
          </div>

          <div
            className={`glass-card p-4 rounded-lg flex flex-col items-center justify-center transition-all duration-700 delay-300 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <Shield className="h-8 w-8 text-neon-cyan mb-2" />
            <h3 className="text-lg font-medium">Web3 Innovator</h3>
            <p className="text-sm text-muted-foreground text-center">Pushing decentralized boundaries</p>
          </div>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground glass-card py-3 px-6 rounded-lg inline-block">
          Building the decentralized future with innovative blockchain solutions
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Button asChild size="lg" className="cyber-button bg-primary/90 hover:bg-primary group">
            <Link href="#projects">
              <Code className="mr-2 h-4 w-4" /> View Projects{" "}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild className="border-primary hover:bg-primary/10 cyber-button">
            <Link href="#contact" className="group">
              <Terminal className="mr-2 h-4 w-4" /> Get In Touch
            </Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center animate-bounce z-10">
        <Link href="#about" className="text-primary hover:text-primary/80 transition-colors">
          <ChevronDown className="h-8 w-8 animate-pulse-slow" />
          <span className="sr-only">Scroll down</span>
        </Link>
      </div>
    </section>
  )
}

