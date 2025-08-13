"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, ChevronRight, ChevronLeft, Code, Terminal, Trophy, Award } from "lucide-react"
import Link from "next/link"

interface Project {
  id: number
  title: string
  description: string
  image: string
  technologies: string[]
  achievements: string[]
  codeSnippet: string
  award?: string
  links: {
    demo?: string
    github?: string
  }
}

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentProject, setCurrentProject] = useState(0)
  const [showCode, setShowCode] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const codeRef = useRef<HTMLDivElement>(null)

  const projects: Project[] = [
    {
      id: 1,
      title: "Mintellect.xyz – Decentralized Education Platform",
      description:
        "A blockchain-powered decentralized education platform that leverages AI and blockchain technologies to create a secure, transparent learning ecosystem. This award-winning application won at the Semester 3 hackathon.",
      image: "https://ik.imagekit.io/0whwkbkhd/Screenshot%202025-08-13%20113842.png",
      technologies: ["Blockchain", "AI", "Next.js", "TypeScript", "TailwindCSS", "Web3"],
      achievements: [
        "Built a decentralized education platform with blockchain integration",
        "Implemented AI-powered features for enhanced learning experience",
        "Won the Semester 3 hackathon for innovative blockchain education solution",
        "Created secure and transparent learning ecosystem",
      ],
      award: "Semester 3 Hackathon Winner",
      codeSnippet: `// Decentralized education platform core
async function createLearningSession(student, course, blockchain) {
  // Initialize blockchain connection
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();
  
  // Create learning session on blockchain
  const session = await educationContract.createSession(
    student.address,
    course.id,
    Date.now(),
    { gasLimit: 500000 }
  );
  
  // Integrate AI for personalized learning
  const aiRecommendations = await aiService.getRecommendations(
    student.learningHistory,
    course.content
  );
  
  return {
    sessionId: session.hash,
    recommendations: aiRecommendations,
    timestamp: Date.now()
  };
}`,
      links: {
        demo: "https://v0-mintellect-frontend-application.vercel.app/",
        github: "https://github.com/mouli51ch/mintellect",
      },
    },
    {
      id: 2,
      title: "SatsFi – Bitcoin DeFi Platform",
      description:
        "A user-centric DeFi platform focused on the Bitcoin ecosystem, providing innovative financial services and tools for Bitcoin users. Built with modern Web3 technologies and a focus on user experience.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
      technologies: ["Bitcoin", "DeFi", "React.js", "TypeScript", "Web3.js", "Bitcoin Lightning"],
      achievements: [
        "Developed comprehensive DeFi platform for Bitcoin ecosystem",
        "Integrated Bitcoin Lightning Network for fast transactions",
        "Built user-friendly interface for complex DeFi operations",
        "Implemented secure wallet integration and transaction management",
      ],
      codeSnippet: `// Bitcoin DeFi platform integration
async function connectBitcoinWallet() {
  // Connect to Bitcoin wallet (Unisat, Xverse, etc.)
  const provider = await detectBitcoinProvider();
  
  if (provider) {
    const accounts = await provider.request({ 
      method: 'eth_requestAccounts' 
    });
    
    // Initialize DeFi services
    const defiServices = new BitcoinDeFiServices(provider);
    
    // Get user's Bitcoin balance and DeFi positions
    const balance = await defiServices.getBalance(accounts[0]);
    const positions = await defiServices.getPositions(accounts[0]);
    
    return {
      address: accounts[0],
      balance: balance,
      positions: positions
    };
  }
}`,
      links: {
        demo: "https://satsfi.vercel.app",
        github: "https://github.com/mouli51ch/satsfi",
      },
    },
    {
      id: 3,
      title: "Revee – Decentralized Review System",
      description:
        "A blockchain-based platform for authentic, tamper-proof reviews using token-curated registries to prevent sybil attacks. Built for high throughput and low transaction costs with privacy-preserving features.",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/hhg.jpg-YkLxiL0iJY3BN4JajuCPv5yNpH5Of9.jpeg",
      technologies: ["zkEVM", "TypeScript", "React.js", "Web3.js", "Privacy"],
      achievements: [
        "Developed anti-sybil attack mechanism with token-curated registries",
        "Achieved 2.4s average transaction confirmation time with optimized runtime",
        "Won the Anon Aadhar track prize at Hacker House Goa for privacy-preserving identity verification",
        "Implemented zero-knowledge proofs for privacy protection",
      ],
      award: "Anon Aadhar Track Winner",
      codeSnippet: `// Simplified program for review verification
async function verifyReview(review: Review, signature: Signature) {
  // Verify the review signature using ed25519
  const isValid = await ed25519.verify(
    review.publicKey,
    review.content,
    signature
  );

  if (!isValid) {
    throw new Error("Invalid review signature");
  }

  // Check token stake requirements
  const stakeAccount = await program.account.stake.fetch(review.stakeAccount);
  if (stakeAccount.amount.lt(MINIMUM_STAKE)) {
    throw new Error("Insufficient stake to submit review");
  }

  return true;
}`,
      links: {
        github: "https://github.com/rajsha10/revee",
      },
    },
    {
      id: 4,
      title: "Portfolio with RAG Chatbot",
      description:
        "A modern portfolio website with an AI-powered chatbot that can answer questions about my resume and experience using Retrieval-Augmented Generation (RAG) technology. Features a cyberpunk theme and responsive design.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Google Gemini AI", "Pinecone", "RAG"],
      achievements: [
        "Implemented RAG (Retrieval-Augmented Generation) for intelligent responses",
        "Built responsive design with cyberpunk theme",
        "Integrated Google Gemini AI and Pinecone vector database",
        "Created interactive AI chatbot with markdown rendering",
      ],
      codeSnippet: `// RAG Chatbot implementation
async function generateResponse(userQuestion, context) {
  // Retrieve relevant information from vector database
  const relevantDocs = await pinecone.query({
    vector: await embedText(userQuestion),
    topK: 5,
    includeMetadata: true
  });
  
  // Generate response using Gemini AI
  const prompt = \`Based on this context: \${relevantDocs.join(' ')}
  
  Answer the user's question: \${userQuestion}\`;
  
  const response = await gemini.generateContent(prompt);
  return response.text();
}`,
      links: {
        demo: "https://mouli.dev",
        github: "https://github.com/mouli51ch/blockchain-portfolio",
      },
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

    const section = document.getElementById("projects")
    if (section) observer.observe(section)

    return () => observer.disconnect()
  }, [])

  const nextProject = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentProject((prev) => (prev + 1) % projects.length)
      setIsAnimating(false)
    }, 300)
  }

  const prevProject = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length)
      setIsAnimating(false)
    }, 300)
  }

  useEffect(() => {
    if (showCode && codeRef.current) {
      const codeLines = codeRef.current.querySelectorAll("p")
      codeLines.forEach((line, index) => {
        setTimeout(() => {
          line.style.opacity = "1"
        }, index * 50)
      })
    }
  }, [showCode, currentProject])

  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-6xl mx-auto">
      <div
        className={`space-y-4 text-center mb-12 transition-all duration-700 ${isVisible ? "opacity-100" : "opacity-0 translate-y-10"}`}
      >
        <div className="inline-block">
          <div className="terminal-window mx-auto neon-border">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="ml-2 text-xs text-muted-foreground font-mono">projects.js</span>
            </div>
            <div className="terminal-body text-center py-2 px-4">
              <span className="code-keyword">export</span> <span className="code-keyword">default</span>{" "}
              <span className="code-function">Projects</span>()
            </div>
          </div>
        </div>
        <h2 className="text-3xl font-bold tracking-tight dev-gradient">Key Projects</h2>
        <div className="w-20 h-1 bg-primary/50 mx-auto"></div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Showcasing my work in blockchain development, DeFi platforms, decentralized education, and Web3 innovation
        </p>
      </div>

      <div
        className={`relative transition-all duration-700 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <Card
          className={`glass-card overflow-hidden transition-all duration-300 ${isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"} neon-border`}
        >
          <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary/50"></div>
          <CardContent className="p-6 mt-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden glass-card">
                  <div className="relative h-full">
                    <img
                      src={projects[currentProject].image || "/placeholder.svg"}
                      alt={projects[currentProject].title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                      <div className="p-4 w-full">
                        <h3 className="text-xl font-bold text-white">{projects[currentProject].title}</h3>
                      </div>
                    </div>
                    {projects[currentProject].award && (
                      <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-amber-500 text-black px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-lg shadow-yellow-500/20 animate-pulse-slow">
                        <Trophy className="h-4 w-4 mr-2" /> {projects[currentProject].award}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {projects[currentProject].technologies.map((tech, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-secondary/50 backdrop-blur-sm border border-primary/20 hover:border-primary/50 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCode(!showCode)}
                    className="border-primary/50 hover:bg-primary/10 text-primary cyber-button"
                  >
                    {showCode ? (
                      <>
                        <Terminal className="mr-2 h-4 w-4" /> Hide Code
                      </>
                    ) : (
                      <>
                        <Code className="mr-2 h-4 w-4" /> View Code
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                {showCode ? (
                  <div className="terminal-window h-full">
                    <div className="terminal-header">
                      <div className="terminal-dot bg-red-500"></div>
                      <div className="terminal-dot bg-yellow-500"></div>
                      <div className="terminal-dot bg-green-500"></div>
                      <span className="ml-2 text-xs text-muted-foreground">
                        {currentProject === 0 ? "mintellect-core.ts" : 
                         currentProject === 1 ? "satsfi-integration.ts" :
                         currentProject === 2 ? "review-verification.ts" : "rag-chatbot.ts"}
                      </span>
                    </div>
                    <div className="terminal-body overflow-auto max-h-[300px]" ref={codeRef}>
                      {projects[currentProject].codeSnippet.split("\n").map((line, i) => (
                        <p
                          key={i}
                          className="opacity-0 transition-opacity duration-300 whitespace-pre"
                          style={{ transitionDelay: `${i * 50}ms` }}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold dev-gradient">{projects[currentProject].title}</h3>
                    <p className="text-muted-foreground">{projects[currentProject].description}</p>

                    <div className="space-y-2">
                      <h4 className="font-medium flex items-center">
                        <Award className="mr-2 h-4 w-4 text-primary" />
                        Key Achievements:
                      </h4>
                      <ul className="space-y-2">
                        {projects[currentProject].achievements.map((achievement, index) => (
                          <li key={index} className="flex items-start">
                            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-1.5 mr-2"></span>
                            <span className="text-muted-foreground">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {(currentProject === 0 || currentProject === 2) && (
                      <div className="mt-4 p-4 bg-gradient-to-r from-yellow-500/10 to-amber-500/10 rounded-lg border border-yellow-500/20">
                        <div className="flex items-center">
                          <Trophy className="h-5 w-5 text-yellow-500 mr-2" />
                          <h4 className="font-medium text-yellow-500">
                            {currentProject === 0 ? "Semester 3 Hackathon Winner" : "Track Winner at Hacker House Goa"}
                          </h4>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2">
                          {currentProject === 0 
                            ? "This project won the Semester 3 hackathon for its innovative approach to decentralized education using blockchain and AI technologies."
                            : "This project won the Anon Aadhar track prize at Hacker House Goa for its innovative approach to privacy-preserving identity verification in decentralized reviews."
                          }
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </CardContent>

          <CardFooter className="p-6 flex flex-wrap justify-between gap-4">
            <div className="flex gap-2">
              {projects[currentProject].links.github && (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="border-primary/50 hover:bg-primary/10 text-primary cyber-button"
                >
                  <Link href={projects[currentProject].links.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" /> GitHub
                  </Link>
                </Button>
              )}

              {projects[currentProject].links.demo && (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="border-primary/50 hover:bg-primary/10 text-primary cyber-button"
                >
                  <Link href={projects[currentProject].links.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                  </Link>
                </Button>
              )}
            </div>

            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={prevProject}
                disabled={projects.length <= 1 || isAnimating}
                className="hover:bg-primary/10 text-primary"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="sr-only">Previous project</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={nextProject}
                disabled={projects.length <= 1 || isAnimating}
                className="hover:bg-primary/10 text-primary"
              >
                <ChevronRight className="h-4 w-4" />
                <span className="sr-only">Next project</span>
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </section>
  )
}

