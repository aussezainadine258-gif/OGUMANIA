import Link from "next/link"
import { Phone } from "lucide-react"
import { navLinks, siteConfig } from "@/lib/site"

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border py-8 sm:py-12">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">{siteConfig.name}</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{siteConfig.slogan}</p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-2">{siteConfig.campaign}</p>
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Navegação</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm sm:text-base text-muted-foreground hover:text-orange-600 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Contacto</h4>
            <div className="space-y-2 text-sm sm:text-base text-muted-foreground">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-foreground hover:text-orange-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {siteConfig.phoneDisplay}
              </a>
              <p className="leading-relaxed">Fala connosco para transformar a tua ideia numa solução digital.</p>
              <Link
                href="/contacto"
                className="inline-block text-orange-600 dark:text-orange-500 hover:text-orange-500 dark:hover:text-orange-400 font-semibold transition-colors"
              >
                Contacta-nos Agora!
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-xs sm:text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {siteConfig.footerTagline}</p>
        </div>
      </div>
    </footer>
  )
}
