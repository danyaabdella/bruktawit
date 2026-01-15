"use client"

import { ChevronDown } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background via-background to-primary/5">
      <div className="max-w-4xl w-full">
        <div className="space-y-6 text-center">
          <div className="flex justify-center mb-8">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 bg-muted">
              <img src="/professional-developer-portrait.jpg" alt="Developer portrait" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-4">
              Hello, I'm <span className="text-primary">Bruktawit Wondmenew</span>
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto">
              Frontend Engineer crafting beautiful, performant, and accessible digital experiences
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center pt-8">
            <Link
              href="#projects"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3 border border-primary text-primary rounded-lg font-semibold hover:bg-primary/10 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="flex justify-center mt-20 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground" />
        </div>
      </div>
    </section>
  )
}
