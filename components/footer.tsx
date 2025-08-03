import Link from "next/link"
import { Github, Linkedin, Mail, Code, Terminal, ArrowUp } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-4 border-t border-primary/20 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="font-bold text-lg flex items-center justify-center md:justify-start">
              <Code className="mr-2 h-5 w-5 text-primary" />
              <span className="dev-gradient">Mouli Chakraborty</span>
            </h3>
            <p className="text-muted-foreground text-sm font-mono mt-1">
              <span className="text-primary">~</span> <span className="text-muted-foreground">$</span> echo "Blockchain
              Developer | Full Stack Developer | Web3 Innovator"
            </p>
          </div>

          <div className="flex gap-6">
            <Link
              href="https://github.com/Mouli51ch"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors group"
            >
              <Github className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href="https://www.linkedin.com/in/mouli-chakraborty-9711681b8/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors group"
            >
              <Linkedin className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="sr-only">LinkedIn</span>
            </Link>
            <Link
              href="mailto:m.chakrabortystudent24@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors group"
            >
              <Mail className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span className="sr-only">Email</span>
            </Link>
          </div>

          <div className="text-center md:text-right text-sm text-muted-foreground">
            <p className="flex items-center justify-center md:justify-end">
              <Terminal className="mr-2 h-4 w-4 text-primary" />
              <span className="font-mono">
                <span className="text-primary">~</span> <span className="text-muted-foreground">$</span> echo "&copy;{" "}
                {currentYear} All rights reserved."
              </span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            href="#"
            className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors group"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </div>
    </footer>
  )
}

