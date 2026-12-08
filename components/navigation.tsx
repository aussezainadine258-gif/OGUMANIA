"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { navLinks, siteConfig } from "@/lib/site"
import Link from "next/link"
import { Menu, Phone, X } from "lucide-react"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-foreground tracking-wide">
            {siteConfig.name}
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <ThemeToggle />
            <Button
              asChild
              variant="outline"
              className="hidden sm:inline-flex border-border text-foreground hover:bg-muted bg-transparent"
            >
              <a href={siteConfig.phoneHref}>
                <Phone className="w-4 h-4 mr-2" />
                {siteConfig.phoneDisplay}
              </a>
            </Button>
            <Button asChild className="hidden sm:inline-flex bg-orange-600 hover:bg-orange-700 text-white">
              <Link href="/orcamento">Pedir Orçamento</Link>
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-foreground p-2 hover:bg-muted rounded-lg transition-colors"
              aria-label="Abrir menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm md:hidden" onClick={closeMobileMenu} />
      )}

      <div
        className={`fixed top-20 right-0 bottom-0 w-64 bg-background shadow-xl transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground transition-colors text-lg"
              onClick={closeMobileMenu}
            >
              {link.label}
            </Link>
          ))}

          <div className="border-t border-border pt-6 flex flex-col gap-3">
            <Button
              asChild
              variant="outline"
              className="w-full border-border text-foreground hover:bg-muted bg-transparent"
            >
              <a href={siteConfig.phoneHref} onClick={closeMobileMenu}>
                <Phone className="w-4 h-4 mr-2" />
                {siteConfig.phoneDisplay}
              </a>
            </Button>
            <Button asChild className="w-full bg-orange-600 hover:bg-orange-700 text-white">
              <Link href="/orcamento" onClick={closeMobileMenu}>
                Pedir Orçamento
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
