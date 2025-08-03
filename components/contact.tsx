"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Send, Terminal } from "lucide-react"

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "mouli@blockchain-dev:~$ ./contact.sh",
    "Initializing contact form...",
    "Ready to receive message. Please fill out the form.",
  ])
  const terminalRef = useRef<HTMLDivElement>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Add terminal lines for submission
    addTerminalLine(`Sending message from ${formState.email}...`)

    // Simulate form submission
    setTimeout(() => {
      addTerminalLine("Validating input...")

      setTimeout(() => {
        addTerminalLine("Processing message...")

        setTimeout(() => {
          addTerminalLine("Message sent successfully!")
          addTerminalLine("mouli@blockchain-dev:~$ _")

          setIsSubmitting(false)
          setIsSubmitted(true)
          setFormState({ name: "", email: "", message: "" })

          // Reset success message after 5 seconds
          setTimeout(() => {
            setIsSubmitted(false)
          }, 5000)
        }, 800)
      }, 600)
    }, 1000)
  }

  const addTerminalLine = (line: string) => {
    setTerminalLines((prev) => [...prev, line])
  }

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [terminalLines])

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

    const section = document.getElementById("contact")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="py-24 px-4 md:px-8 bg-secondary/20">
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
                <span className="ml-2 text-xs text-muted-foreground font-mono">contact.js</span>
              </div>
              <div className="terminal-body text-center py-2 px-4">
                <span className="code-keyword">const</span> <span className="code-function">Contact</span> = (){" "}
                <span className="code-keyword">{`=>`}</span> {`{...}`}
              </div>
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight dev-gradient">Get In Touch</h2>
          <div className="w-20 h-1 bg-primary/50 mx-auto"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Interested in working together? Feel free to reach out for collaborations or just a friendly chat
          </p>
        </div>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-8 transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="h-5 w-5 text-primary" />
                Terminal
              </CardTitle>
              <CardDescription>Command line interface</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="terminal-window h-[300px]">
                <div className="terminal-header">
                  <div className="terminal-dot bg-red-500"></div>
                  <div className="terminal-dot bg-yellow-500"></div>
                  <div className="terminal-dot bg-green-500"></div>
                  <span className="ml-2 text-xs text-muted-foreground">terminal</span>
                </div>
                <div ref={terminalRef} className="terminal-body h-full overflow-auto font-mono text-sm terminal-text">
                  {terminalLines.map((line, index) => (
                    <div key={index} className="mb-1">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-none">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5 text-primary" />
                Send a Message
              </CardTitle>
              <CardDescription>Fill out the form below and I'll get back to you as soon as possible</CardDescription>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="bg-green-500/10 text-green-500 p-4 rounded-md text-center">
                  Thank you for your message! I'll get back to you soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Your name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="bg-background/50 border-primary/30 focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Your email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="bg-background/50 border-primary/30 focus:border-primary"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Your message"
                      rows={4}
                      value={formState.message}
                      onChange={handleChange}
                      required
                      className="bg-background/50 border-primary/30 focus:border-primary"
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary/90 hover:bg-primary" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

