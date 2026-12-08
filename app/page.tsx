import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { differentials, projectTypes, services, siteConfig } from "@/lib/site"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-background/80 to-background" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(234,88,12,0.25),_transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,var(--foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--foreground)_1px,transparent_1px)] [background-size:64px_64px]" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-orange-600/20 border border-orange-600/50 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 animate-fade-in-up">
            <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-orange-500" />
            <span className="text-orange-600 dark:text-orange-500 text-xs sm:text-sm font-semibold">{siteConfig.campaign}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up [animation-delay:100ms] px-2">
            Precisas de um <span className="text-orange-500">Website</span> ou{" "}
            <span className="text-orange-500">Sistema</span> para o teu negócio?
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-3xl mx-auto text-balance animate-fade-in-up [animation-delay:200ms] px-4">
            {siteConfig.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up [animation-delay:300ms] px-4">
            <Button
              asChild
              size="lg"
              className="bg-orange-600 hover:bg-orange-700 text-white text-base sm:text-lg px-6 sm:px-8 shadow-lg shadow-orange-600/30 hover:shadow-orange-600/50 transition-all hover:scale-105 w-full sm:w-auto"
            >
              <Link href="/contacto">Contacta-nos Agora!</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-muted text-base sm:text-lg px-6 sm:px-8 bg-transparent hover:border-orange-600 transition-all w-full sm:w-auto"
            >
              <Link href="/servicos">Ver Serviços</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-muted border-y border-border">
        <div className="container mx-auto px-4 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {differentials.map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="bg-orange-600/10 rounded-lg p-2 flex-shrink-0">
                  <item.icon className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-semibold text-foreground mb-1">{item.title}</div>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-orange-600 dark:text-orange-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">
              O que fazemos
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-2 mb-3 sm:mb-4 px-4">
              Os Nossos Serviços
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg px-4">{siteConfig.slogan}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={service.title}
                className="bg-card/80 backdrop-blur border-border hover:border-orange-600 transition-all duration-300 hover:shadow-lg hover:shadow-orange-600/20 hover:-translate-y-1 group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="bg-orange-600/10 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-orange-600/20 transition-colors">
                    <service.icon className="w-7 h-7 sm:w-8 sm:h-8 text-orange-500" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8 sm:mt-10">
            <Button
              asChild
              variant="outline"
              className="border-orange-600 text-orange-600 dark:text-orange-500 hover:bg-orange-600 hover:text-white bg-transparent transition-all"
            >
              <Link href="/servicos">
                Conhecer todos os serviços
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-muted">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-orange-600 dark:text-orange-500 font-semibold text-xs sm:text-sm uppercase tracking-wider">Projetos</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-2 mb-3 sm:mb-4 px-4">
              Soluções em Destaque
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg px-4">
              Alguns dos tipos de soluções digitais que desenvolvemos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto mb-6 sm:mb-8">
            {projectTypes.slice(0, 3).map((project) => (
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

          <div className="text-center px-4">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border text-foreground hover:bg-muted bg-transparent hover:border-orange-600 transition-all w-full sm:w-auto"
            >
              <Link href="/projetos">Ver todos os projetos</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="relative py-20 sm:py-24 lg:py-32 overflow-hidden bg-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-orange-900/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,_rgba(234,88,12,0.35),_transparent_55%)]" />
          <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(to_right,var(--foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--foreground)_1px,transparent_1px)] [background-size:64px_64px]" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            Pronto para <span className="text-orange-500">transformar</span> a tua ideia em realidade?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-4">
            {siteConfig.campaign}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-orange-600 hover:bg-orange-700 text-white text-lg sm:text-xl px-8 sm:px-12 py-5 sm:py-6 shadow-2xl shadow-orange-600/40 hover:shadow-orange-600/60 transition-all hover:scale-105 w-full sm:w-auto mx-4"
          >
            <Link href="/contacto">Contacta-nos Agora!</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
