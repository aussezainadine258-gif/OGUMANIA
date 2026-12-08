import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { projectTypes, siteConfig } from "@/lib/site"
import Link from "next/link"

const steps = [
  {
    title: "Conversa inicial",
    description: "Ouvimos a tua ideia e percebemos o que o teu negócio precisa.",
  },
  {
    title: "Planeamento",
    description: "Definimos funcionalidades, prazos e a melhor abordagem para o projeto.",
  },
  {
    title: "Desenvolvimento",
    description: "Construímos a solução com foco na qualidade, segurança e experiência do utilizador.",
  },
  {
    title: "Entrega e suporte",
    description: "Testamos, entregamos e acompanhamos o projeto depois do lançamento.",
  },
]

export default function ProjetosPage() {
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
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Projetos</h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Conhece alguns dos tipos de soluções digitais que desenvolvemos. Cada projeto é pensado à medida das
            necessidades do negócio.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {projectTypes.map((project) => (
              <div
                key={project.title}
                className={`relative aspect-[4/3] rounded-xl overflow-hidden border border-border bg-gradient-to-br ${project.gradient} p-5 sm:p-6 flex flex-col justify-between group hover:border-orange-600/60 transition-colors`}
              >
                <project.icon className="w-9 h-9 sm:w-10 sm:h-10 text-orange-600 dark:text-orange-400" />
                <div>
                  <span className="text-orange-600 dark:text-orange-400 text-xs font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <p className="text-foreground font-bold text-lg sm:text-xl mb-1">{project.title}</p>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-orange-600 dark:text-orange-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">
              Como trabalhamos
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-2 mb-3 sm:mb-4 px-4">
              Do primeiro contacto à entrega
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg px-4">Um processo simples, próximo e transparente.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <Card key={step.title} className="bg-card border-border">
                <CardContent className="p-5 sm:p-6">
                  <div className="text-orange-600 dark:text-orange-500 font-bold text-2xl mb-3">{String(index + 1).padStart(2, "0")}</div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Tens uma ideia para o teu negócio?
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {siteConfig.slogan} Fala connosco e transformamos a tua ideia numa solução digital.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-orange-600 hover:bg-orange-700 text-white text-lg px-8">
              <Link href="/orcamento">Pedir Orçamento</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-muted text-lg px-8 bg-transparent"
            >
              <Link href="/contacto">Contacta-nos Agora!</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
