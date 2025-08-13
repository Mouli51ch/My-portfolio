"use client"

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Loader2,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { cn, convertUrlsToMarkdown } from '@/lib/utils'
import ReactMarkdown from 'react-markdown'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm your AI assistant. I can answer questions about my resume, experience, skills, projects, and background. What would you like to know?",
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage.content,
          history: messages.map(msg => ({
            role: msg.role,
            content: msg.content
          }))
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Chat error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Sorry, I'm having trouble connecting right now. Please try again later.",
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {/* Chat Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="h-12 w-12 sm:h-14 sm:w-14 rounded-full cyber-button glow-effect shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
            boxShadow: '0 0 20px rgba(var(--primary), 0.4)'
          }}
        >
          <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className={cn(
          "w-[calc(100vw-2rem)] sm:w-80 h-[calc(100vh-8rem)] sm:h-96 max-w-sm max-h-[calc(100vh-8rem)] glass-card border-primary/20 shadow-2xl flex flex-col",
          isMinimized && "h-16 flex-row"
        )}>
          {/* Header */}
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-primary/20 bg-card/50 flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Bot className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <span className="font-semibold text-xs sm:text-sm dev-gradient">AI Assistant</span>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="h-6 w-6 p-0 hover:bg-primary/10"
              >
                {isMinimized ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-6 w-6 p-0 hover:bg-primary/10"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages */}
              <ScrollArea className="flex-1 p-3 sm:p-4 min-h-0 overflow-hidden" style={{ maxHeight: 'calc(100vh - 12rem)' }}>
                <div className="space-y-3 sm:space-y-4 pr-2 pb-2">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex gap-2 sm:gap-3",
                        message.role === 'user' ? 'justify-end' : 'justify-start'
                      )}
                    >
                      {message.role === 'assistant' && (
                        <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary/20 flex items-center justify-center">
                          <Bot className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                        </div>
                      )}
                      
                      <div
                        className={cn(
                          "max-w-[85%] sm:max-w-[80%] rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm",
                          message.role === 'user'
                            ? "bg-primary text-primary-foreground ml-auto"
                            : "bg-muted/50 text-foreground"
                        )}
                      >
                        <div className="prose prose-sm prose-invert max-w-none prose-headings:text-primary prose-strong:text-primary prose-code:text-cyan-400 prose-pre:bg-muted/50 prose-pre:border prose-pre:border-primary/20 prose-p:my-1 prose-ul:my-1 prose-li:my-0 prose-a:text-cyan-400 prose-a:no-underline break-words">
                          <ReactMarkdown
                            components={{
                              h1: ({children}) => <h1 className="text-lg font-bold text-primary mb-2">{children}</h1>,
                              h2: ({children}) => <h2 className="text-base font-bold text-primary mb-2">{children}</h2>,
                              h3: ({children}) => <h3 className="text-sm font-bold text-primary mb-1">{children}</h3>,
                              strong: ({children}) => <strong className="font-bold text-primary">{children}</strong>,
                              code: ({children}) => <code className="bg-muted/50 px-1 py-0.5 rounded text-cyan-400 text-xs">{children}</code>,
                              ul: ({children}) => <ul className="list-disc list-inside space-y-1 my-2">{children}</ul>,
                              li: ({children}) => <li className="text-sm">{children}</li>,
                              a: ({href, children}) => {
                                const isExternal = href?.startsWith('http');
                                return (
                                  <a 
                                    href={href} 
                                    target={isExternal ? "_blank" : undefined}
                                    rel={isExternal ? "noopener noreferrer" : undefined}
                                    className="text-cyan-400 hover:text-cyan-300 underline transition-colors duration-200 hover:no-underline cursor-pointer inline-flex items-center"
                                    title={isExternal ? `Open ${href} in new tab` : `Go to ${href}`}
                                  >
                                    {children}
                                    {isExternal && (
                                      <span className="inline-block ml-1 text-xs opacity-70 hover:opacity-100 transition-opacity">↗</span>
                                    )}
                                  </a>
                                );
                              },
                            }}
                          >
                            {convertUrlsToMarkdown(message.content)}
                          </ReactMarkdown>
                        </div>
                        <p className={cn(
                          "text-xs mt-1 opacity-70",
                          message.role === 'user' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                        )}>
                          {formatTime(message.timestamp)}
                        </p>
                      </div>

                      {message.role === 'user' && (
                        <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary flex items-center justify-center">
                          <User className="h-3 w-3 sm:h-4 sm:w-4 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {isLoading && (
                    <div className="flex gap-2 sm:gap-3 justify-start">
                      <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary/20 flex items-center justify-center">
                        <Bot className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                      </div>
                      <div className="bg-muted/50 rounded-lg px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm">
                        <div className="flex items-center space-x-2">
                          <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin text-primary" />
                          <span className="text-muted-foreground">Thinking...</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="p-3 sm:p-4 border-t border-primary/20 bg-card/30 flex-shrink-0">
                <div className="flex gap-2">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask about my experience, projects, skills..."
                    className="flex-1 bg-background/50 border-primary/20 focus:border-primary/50 text-xs sm:text-sm"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isLoading}
                    size="sm"
                    className="cyber-button h-8 w-8 sm:h-9 sm:w-auto px-2 sm:px-3"
                  >
                    {isLoading ? (
                      <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
                    ) : (
                      <Send className="h-3 w-3 sm:h-4 sm:w-4" />
                    )}
                  </Button>
                </div>
                <div className="flex items-center justify-center mt-2">
                  <Sparkles className="h-2 w-2 sm:h-3 sm:w-3 text-primary/50 mr-1" />
                  <span className="text-xs text-muted-foreground">
                    Powered by RAG & Gemini
                  </span>
                </div>
              </div>
            </>
          )}
        </Card>
      )}
    </div>
  )
} 