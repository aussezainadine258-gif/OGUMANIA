import {
  Database,
  Globe,
  Headphones,
  LayoutDashboard,
  Lightbulb,
  Puzzle,
  ShieldCheck,
  ShoppingCart,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react"

export const siteConfig = {
  name: "OGUMANIA",
  slogan: "Conectamos ideias, criamos soluções.",
  campaign: "Juntos, construímos o futuro digital.",
  description: "Nós desenvolvemos soluções digitais à medida das tuas necessidades!",
  footerTagline: "Ogumania – Transformamos ideias em soluções digitais.",
  phoneDisplay: "+258 84 663 3971",
  phoneHref: "tel:+258846633971",
  whatsappNumber: "258846633971",
  whatsappDisplay: "+258 84 663 3971",
}

export const navLinks = [
  { href: "/servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/sobre-nos", label: "Sobre Nós" },
  { href: "/contacto", label: "Contacto" },
]

export type Service = {
  icon: LucideIcon
  title: string
  description: string
  features: string[]
}

export const services: Service[] = [
  {
    icon: Globe,
    title: "Websites Profissionais",
    description:
      "Websites modernos, rápidos e responsivos, pensados para apresentar o teu negócio e atrair mais clientes.",
    features: [
      "Design moderno e responsivo",
      "Otimizado para telemóvel",
      "Carregamento rápido",
      "Estrutura pensada para converter",
      "Fácil de atualizar",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Sistemas de Gestão",
    description: "Centraliza a gestão do teu negócio numa plataforma simples, segura e feita à medida.",
    features: [
      "Gestão centralizada",
      "Controlo de utilizadores e permissões",
      "Relatórios e indicadores",
      "Acesso em qualquer dispositivo",
      "Integração com os teus processos",
    ],
  },
  {
    icon: Database,
    title: "Sistemas de Cadastro",
    description: "Regista, organiza e consulta toda a informação dos teus clientes, produtos ou serviços num só lugar.",
    features: [
      "Cadastro organizado",
      "Pesquisa e filtros rápidos",
      "Validação de dados",
      "Histórico de registos",
      "Exportação de informação",
    ],
  },
  {
    icon: ShoppingCart,
    title: "Sistemas de Vendas e Stock",
    description: "Controla vendas, produtos e stock em tempo real, com informação sempre atualizada.",
    features: [
      "Registo de vendas",
      "Controlo de stock em tempo real",
      "Alertas de stock mínimo",
      "Histórico de movimentos",
      "Relatórios de vendas",
    ],
  },
  {
    icon: Workflow,
    title: "Automatização de Processos",
    description: "Reduz tarefas manuais e ganha tempo com processos automáticos e integrados.",
    features: [
      "Menos tarefas repetitivas",
      "Fluxos automáticos",
      "Integração entre sistemas",
      "Notificações automáticas",
      "Mais tempo para o que importa",
    ],
  },
  {
    icon: Puzzle,
    title: "Soluções Personalizadas",
    description: "Cada negócio é diferente. Criamos a solução certa para as tuas necessidades específicas.",
    features: [
      "Análise das tuas necessidades",
      "Desenvolvimento à medida",
      "Solução escalável",
      "Acompanhamento próximo",
      "Suporte contínuo",
    ],
  },
]

export type Differential = {
  icon: LucideIcon
  title: string
  description: string
}

export const differentials: Differential[] = [
  {
    icon: Zap,
    title: "Soluções Rápidas",
    description: "Desenvolvemos com agilidade, sem comprometer a qualidade, para que o teu projeto avance depressa.",
  },
  {
    icon: ShieldCheck,
    title: "Qualidade e Segurança",
    description: "Código limpo, boas práticas e atenção à segurança em cada solução que criamos.",
  },
  {
    icon: Headphones,
    title: "Suporte Contínuo",
    description: "Acompanhamos o teu projeto depois da entrega, com apoio sempre que precisares.",
  },
  {
    icon: Lightbulb,
    title: "Inovação Sempre",
    description: "Procuramos as melhores tecnologias para criar soluções atuais e preparadas para o futuro.",
  },
]

export type ProjectType = {
  icon: LucideIcon
  category: string
  title: string
  description: string
  gradient: string
}

export const projectTypes: ProjectType[] = [
  {
    icon: Globe,
    category: "Websites",
    title: "Website Profissional",
    description: "Presença online moderna, rápida e responsiva para apresentar o teu negócio ao mundo.",
    gradient: "from-orange-600/40 via-card to-background",
  },
  {
    icon: LayoutDashboard,
    category: "Gestão",
    title: "Sistema de Gestão",
    description: "Uma plataforma à medida para centralizar a informação e simplificar a gestão diária.",
    gradient: "from-amber-600/30 via-card to-background",
  },
  {
    icon: ShoppingCart,
    category: "Vendas & Stock",
    title: "Vendas e Controlo de Stock",
    description: "Regista vendas e controla produtos e stock em tempo real, com informação sempre atualizada.",
    gradient: "from-rose-600/30 via-card to-background",
  },
  {
    icon: Workflow,
    category: "Automação",
    title: "Processos Automatizados",
    description: "Menos trabalho manual e mais eficiência, com fluxos automáticos adaptados ao teu negócio.",
    gradient: "from-emerald-600/30 via-card to-background",
  },
  {
    icon: Database,
    category: "Cadastro",
    title: "Sistema de Cadastro",
    description: "Organiza clientes, produtos e serviços num cadastro simples, rápido e sempre acessível.",
    gradient: "from-sky-600/30 via-card to-background",
  },
  {
    icon: Puzzle,
    category: "Personalizado",
    title: "Solução Personalizada",
    description: "Uma solução pensada de raiz para as necessidades específicas do teu negócio.",
    gradient: "from-violet-600/30 via-card to-background",
  },
]
