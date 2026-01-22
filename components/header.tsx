"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="font-serif text-2xl font-bold text-primary tracking-tight">
              Venezuela Hoy
            </span>
            <span className="text-xs text-muted-foreground tracking-widest uppercase">
              Libertad y Democracia
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#libertad"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Libertad
            </Link>
            <Link
              href="#democracia"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Democracia
            </Link>
            <Link
              href="#destacadas"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Destacadas
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-2 flex flex-col gap-4">
            <Link
              href="#libertad"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Libertad
            </Link>
            <Link
              href="#democracia"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Democracia
            </Link>
            <Link
              href="#destacadas"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Destacadas
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
