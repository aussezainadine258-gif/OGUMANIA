import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { siteConfig } from "@/lib/site"
import { ArrowRight, MessageSquare, Phone, Sparkles } from "lucide-react"
import Link from "next/link"

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(234,88,12,0.25),_transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,var(--foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--foreground)_1px,transparent_1px)] [background-size:64px_64px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/90 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Contacta-nos Agora!
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            {siteConfig.slogan} Fala connosco e descobre o que podemos fazer pelo teu negócio.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <Card className="bg-card border-border">
              <CardContent className="p-6 sm:p-8 flex flex-col h-full">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-600/10 rounded-lg p-3 flex-shrink-0">
                    <Phone className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">Telefone</h3>
                    <a
                      href={siteConfig.phoneHref}
                      className="text-2xl sm:text-3xl font-bold text-foreground hover:text-orange-500 transition-colors break-all"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    <p className="text-muted-foreground leading-relaxed mt-3">
                      Liga-nos para falar sobre o teu projeto, tirar dúvidas ou pedir um orçamento.
                    </p>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8">
                  <Button asChild size="lg" className="w-full bg-orange-600 hover:bg-orange-700 text-white">
                    <a href={siteConfig.phoneHref}>
                      <Phone className="w-5 h-5 mr-2" />
                      Ligar Agora
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-6 sm:p-8 flex flex-col h-full">
                <div className="flex items-start gap-4">
                  <div className="bg-orange-600/10 rounded-lg p-3 flex-shrink-0">
                    <MessageSquare className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">Pedir Orçamento</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Preferes explicar o projeto por escrito? Preenche o formulário de orçamento e entraremos em
                      contacto.
                    </p>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8">
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="w-full border-orange-600 text-orange-600 dark:text-orange-500 hover:bg-orange-600 hover:text-white bg-transparent"
                  >
                    <Link href="/orcamento">
                      Pedir Orçamento
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-orange-600/20 border border-orange-600/50 rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-orange-600 dark:text-orange-500 text-sm font-semibold">{siteConfig.campaign}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Transformamos ideias em soluções digitais
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Websites, sistemas de gestão, cadastro, vendas e stock, automatização e soluções personalizadas para o teu
            negócio.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
