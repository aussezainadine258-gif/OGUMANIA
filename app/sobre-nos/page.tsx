import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { differentials, siteConfig } from "@/lib/site"
import Link from "next/link"

const reasons = [
  {
    title: "Soluções à medida",
    description: "Cada negócio é diferente. Desenvolvemos a solução certa para as tuas necessidades, sem excessos.",
  },
  {
    title: "Tecnologia atual",
    description: "Usamos tecnologias modernas para criar soluções rápidas, seguras e preparadas para o futuro.",
  },
  {
    title: "Foco no teu negócio",
    description: "Preocupamo-nos em perceber o teu dia a dia para criar ferramentas que realmente ajudam.",
  },
  {
    title: "Acompanhamento próximo",
    description: "Estamos contigo antes, durante e depois do projeto, com suporte contínuo sempre que precisares.",
  },
]

export default function SobreNosPage() {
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
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">Sobre a OGUMANIA</h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            {siteConfig.slogan}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card border-border">
              <CardContent className="p-6 sm:p-8 md:p-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-6">A Nossa História</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    A OGUMANIA nasceu com uma ideia simples: conectar ideias e criar soluções digitais que façam a
                    diferença no dia a dia das empresas.
                  </p>
                  <p>
                    Acreditamos que a tecnologia deve simplificar, não complicar. Por isso, desenvolvemos websites e
                    sistemas à medida, pensados para as necessidades reais de cada negócio.
                  </p>
                  <p>
                    Do primeiro contacto à entrega, trabalhamos de perto com cada cliente. Cada projeto recebe a mesma
                    atenção, seja um website profissional, um sistema de gestão ou uma solução totalmente personalizada.
                  </p>
                  <p>
                    O nosso compromisso vai além da entrega: acompanhamos o projeto com suporte contínuo e procuramos
                    sempre inovar, para que a tua solução continue a crescer contigo.
                  </p>
                  <p className="font-semibold text-foreground">{siteConfig.campaign}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-4">Os Nossos Valores</h2>
          <p className="text-muted-foreground text-center mb-10 sm:mb-12 text-base sm:text-lg">Aquilo que nos define</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {differentials.map((value) => (
              <Card key={value.title} className="bg-card border-border text-center">
                <CardContent className="p-6">
                  <value.icon className="w-10 h-10 sm:w-12 sm:h-12 text-orange-600 mb-4 mx-auto" />
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-10 sm:mb-12">
              Porque escolher a OGUMANIA?
            </h2>
            <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
              {reasons.map((reason) => (
                <Card key={reason.title} className="bg-card border-border">
                  <CardContent className="p-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3">{reason.title}</h3>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{reason.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-muted">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Vamos construir o futuro digital juntos?
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contacta-nos ou pede já o teu orçamento gratuito.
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
