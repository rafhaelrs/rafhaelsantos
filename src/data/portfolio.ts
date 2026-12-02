export type Locale = "pt" | "en" | "es";

export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  organization: string;
  metric: string;
  context: string;
  action: string;
  result: string;
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  featured: boolean;
  summary: string;
  highlights: string[];
  skills: string[];
}

export interface PillarItem {
  icon: "governance" | "ai" | "infrastructure" | "education";
  title: string;
  subtitle: string;
  description: string;
}

export interface RecommendationItem {
  id: string;
  name: string;
  role: string;
  date: string;
  linkedin?: string;
  isOfficialLetter?: boolean;
  quote: string;
  privacyNote?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credential?: string;
}

export interface VolunteeringItem {
  role: string;
  period: string;
  description: string;
}

export interface PortfolioContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    about: string;
    cases: string;
    experience: string;
    skills: string;
    recommendations: string;
    contact: string;
    cvButton: string;
    themeLight: string;
    themeDark: string;
  };
  hero: {
    badge: string;
    name: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaCv: string;
    ctaLinkedin: string;
    photoAlt: string;
    locationLabel: string;
  };
  kpis: { value: string; label: string; detail: string }[];
  about: {
    eyebrow: string;
    title: string;
    quote: string;
    bio1: string;
    bio2: string;
    pillars: PillarItem[];
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    videoBadge: string;
    videoTitle: string;
    videoDescription: string;
    videoCta: string;
    labels: {
      context: string;
      action: string;
      result: string;
    };
    items: CaseStudy[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    showMore: string;
    showLess: string;
    earlierLabel: string;
    items: ExperienceItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: SkillGroup[];
    educationTitle: string;
    certificationsTitle: string;
    coursesTitle: string;
    education: EducationItem[];
    certifications: CertificationItem[];
    courses: string[];
  };
  volunteering: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: VolunteeringItem[];
  };
  recommendations: {
    eyebrow: string;
    title: string;
    subtitle: string;
    officialBadge: string;
    viewLinkedin: string;
    featuredLetter: RecommendationItem;
    items: RecommendationItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    availability: string;
    emailLabel: string;
    whatsappLabel: string;
    linkedinLabel: string;
    locationLabel: string;
    locationValue: string;
    whatsappAction: string;
    emailAction: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
  };
  cvPage: {
    backToPortfolio: string;
    printButton: string;
    summaryTitle: string;
    experienceTitle: string;
    casesTitle: string;
    skillsTitle: string;
    educationTitle: string;
    certificationsTitle: string;
    volunteeringTitle: string;
    referencesNote: string;
  };
}

export const SHARED_CONTACT = {
  fullName: "Rafhael Rodrigo Santos",
  shortName: "Rafhael Santos",
  email: "rafhaelrs@gmail.com",
  phoneDisplay: "+55 (17) 99745-6653",
  whatsappUrl: "https://wa.me/5517997456653",
  linkedinUrl: "https://www.linkedin.com/in/rafhael-rodrigo-santos-06829a2b/",
  youtubeEmbedUrl: "https://www.youtube.com/embed/eNbfkc9QhhY?rel=0",
  youtubeWatchUrl: "https://www.youtube.com/watch?v=eNbfkc9QhhY",
  photoPath: "/images/rafhael.png",
};

export const PORTFOLIO_DATA: Record<Locale, PortfolioContent> = {
  pt: {
    meta: {
      title: "Rafhael Santos | Gestor de Tecnologia, Governança, P&D e IA",
      description:
        "Mais de 26 anos de experiência em liderança de TI, governança de processos, gestão de contratos críticos, P&D, Inteligência Artificial e formação de talentos.",
    },
    nav: {
      about: "Sobre",
      cases: "Cases",
      experience: "Trajetória",
      skills: "Competências",
      recommendations: "Recomendações",
      contact: "Contato",
      cvButton: "CV / PDF",
      themeLight: "Ativar modo claro",
      themeDark: "Ativar modo escuro",
    },
    hero: {
      badge: "Senai SP · +26 anos em TI · Governança & IA",
      name: "Rafhael Rodrigo Santos",
      headline:
        "Gestor de Tecnologia, Governança, P&D & Inteligência Artificial",
      subheadline:
        "Uno pessoas, processos e tecnologia para transformar operações complexas em resultados mensuráveis — atuando em liderança de TI, consultoria de governança e BPO, automação com IA e educação tecnológica (Senai SP).",
      ctaPrimary: "Falar no WhatsApp",
      ctaCv: "Baixar / Imprimir CV",
      ctaLinkedin: "LinkedIn",
      photoAlt: "Retrato profissional de Rafhael Rodrigo Santos",
      locationLabel: "São José do Rio Preto / Catanduva, SP · Remoto & Presencial",
    },
    kpis: [
      {
        value: "+26 anos",
        label: "Trajetória em Tecnologia",
        detail: "Da engenharia e infraestrutura à gestão executiva e P&D",
      },
      {
        value: "+60%",
        label: "Expansão Contratual",
        detail: "Crescimento de saldo em contratos públicos de alta criticidade",
      },
      {
        value: "-80%",
        label: "Incidentes de Segurança",
        detail: "Redução direta com políticas de governança e proteção de redes",
      },
      {
        value: "-60%",
        label: "Tempo de Resolução",
        detail: "Ganho operacional com ERP web customizado e chamados integrados",
      },
    ],
    about: {
      eyebrow: "Posicionamento & Propósito",
      title: "A experiência é o combustível para a inovação",
      quote:
        "Acredito que processos bem estruturados são o alicerce da inovação e que a clareza organizacional é o caminho mais curto entre estratégia e resultado.",
      bio1: "Sou apaixonado por tecnologia e atuo há mais de duas décadas em ambientes de alta complexidade — do setor público crítico (SEFAZ-MT, DETRAN-MT e Hospital Universitário Júlio Müller) a empresas de tecnologia, consultoria de governança e formação profissional.",
      bio2: "Meu propósito é unir pessoas, estruturar processos rastreáveis e aplicar tecnologia e Inteligência Artificial de forma pragmática, transformando custos operacionais em investimento mensurável para empresas e pessoas.",
      pillars: [
        {
          icon: "governance",
          title: "Governança de TI, Processos & BPO",
          subtitle: "Maturidade Operacional & Contratos",
          description:
            "Estruturação de fluxos auditáveis, KPIs, SLAs e redefinição de modelos de precificação — migrando de horas para entrega e resultado.",
        },
        {
          icon: "ai",
          title: "Transformação Digital, P&D & IA",
          subtitle: "Inovação Aplicada ao Negócio",
          description:
            "Integração de IA/LLMs e automações em rotinas operacionais, levantamento de requisitos e construção de roadmaps de produtos inovadores.",
        },
        {
          icon: "infrastructure",
          title: "Contratos Críticos & Infraestrutura",
          subtitle: "Liderança Multidisciplinar N1–N3",
          description:
            "Gestão de equipes técnicas, segurança da informação, redes corporativas e melhoria contínua com foco em SLA, orçamento e renovação contratual.",
        },
        {
          icon: "education",
          title: "Educação & Mentoria (Senai SP)",
          subtitle: "Curso Técnico em Multimídia",
          description:
            "Atuação como Instrutor de Formação Profissional III no Novo Ensino Médio (em docência compartilhada), integrando design digital, audiovisual, gamificação e gestão de projetos.",
        },
      ],
    },
    cases: {
      eyebrow: "Apresentação & Resultados",
      title: "Trabalhos selecionados & estudos de caso",
      subtitle:
        "Projetos reais em que liderança técnica, governança de contratos e inovação geraram impacto mensurável.",
      videoBadge: "Apresentação Executiva",
      videoTitle: "Conheça minha trajetória e visão de liderança",
      videoDescription:
        "Em poucos minutos, compartilho minha jornada em tecnologia, minha forma de liderar equipes multidisciplinares e como conecto governança, cultura colaborativa e inovação em cada desafio.",
      videoCta: "Assistir no YouTube",
      labels: {
        context: "Contexto",
        action: "Atuação",
        result: "Resultado",
      },
      items: [
        {
          id: "central-it",
          tag: "Gestão de Contratos & Governança Pública",
          title: "Evolução Contratual e P&D na SEFAZ-MT, DETRAN-MT e HUJM",
          organization: "Central IT – Tecnologia em Negócios",
          metric: "+60% no saldo contratual",
          context:
            "Contratos públicos de infraestrutura de TI e transformação digital de alta criticidade, exigindo conformidade rigorosa, SLA contínuo e alinhamento executivo.",
          action:
            "Liderei equipes multidisciplinares (N1, N2, N3 e governança corporativa), implantei rotinas ágeis, KPIs/SLAs e atuei em P&D desenhando novos produtos estratégicos.",
          result:
            "Renovação contratual consolidada, elevação da confiança institucional, crescimento de 60% no saldo contratual e reconhecimento formal pela Superintendência de Operações.",
          stack: ["ITIL 4", "Agile / Scrum", "KPIs & SLAs", "P&D", "Setor Público"],
        },
        {
          id: "bystartup-governance",
          tag: "IA, Automação & Governança BPO",
          title: "Automação com IA/LLMs e Modelagem de Processos por Resultado",
          organization: "ByStartup™ & Consultoria Independente",
          metric: "IA integrada a operações",
          context:
            "Empresas e operações de software buscavam escalar entregas, estruturar governança interna e incorporar Inteligência Artificial sem perder previsibilidade.",
          action:
            "Coordenei squads de desenvolvimento e iniciativas de IA/LLMs integradas a processos operacionais e administrativos; em atuação consultiva independente, estruturei governança, documentação auditável e contratos baseados em entrega.",
          result:
            "Maior clareza organizacional, fluxos rastreáveis, evolução profissional de equipes e transformação de tecnologia e automação em valor mensurável de negócio.",
          stack: ["IA & LLMs", "Automação", "Governança BPO", "Gestão de Squads", "Estratégia"],
        },
        {
          id: "trilan",
          tag: "Expansão Regional, Segurança & ERP",
          title: "Implantação da Filial Cuiabá, Segurança de Rede e ERP Customizado",
          organization: "Trilan Solutions",
          metric: "-80% incidentes · -60% SLA",
          context:
            "Necessidade de expandir a operação para Cuiabá-MT, reduzir falhas de segurança e eliminar gargalos de comunicação entre TI e Administrativo.",
          action:
            "Estruturei e operacionalizei a filial recrutando e treinando a equipe, implantei políticas de segurança (Mikrotik / PABX IP) e desenvolvi um sistema ERP web integrado a chamados online (PHP, JavaScript e MySQL).",
          result:
            "Crescimento de 50% no atendimento regional em 12 meses, redução de 80% nos incidentes de segurança e queda de 60% no tempo médio de resolução de solicitações.",
          stack: ["PHP & JS", "MySQL", "ERP Custom", "Mikrotik", "Segurança / HCSA"],
        },
        {
          id: "customer-success-web",
          tag: "Customer Success & Engenharia Web",
          title: "Transformação Digital em Condomínios e Plataforma Social Alki Page",
          organization: "Alphaville Cuiabá · Florais dos Lagos · Alphaki S.A",
          metric: "Entrega ponta a ponta",
          context:
            "Projetos que exigiram tanto relacionamento consultivo com clientes exigentes quanto desenvolvimento web completo da concepção à manutenção.",
          action:
            "Atuei em sucesso do cliente e soluções digitais/infraestrutura para operações como Alphaville Cuiabá e Florais dos Lagos; na Alphaki S.A, construí e mantive a rede social Alki Page em ASP, PHP, Python e bancos SQL/NoSQL.",
          result:
            "Operações estáveis, alta satisfação dos clientes e domínio prático do ciclo completo de software — diferencial direto na minha liderança executiva atual.",
          stack: ["Customer Success", "Python", "PHP / ASP", "SQL & MongoDB", "Infraestrutura"],
        },
      ],
    },
    experience: {
      eyebrow: "Linha do Tempo · 1999 – 2026",
      title: "Trajetória profissional",
      subtitle:
        "Mais de 26 anos conectando base técnica sólida, liderança de equipes multidisciplinares, governança e educação.",
      showMore: "Ver histórico anterior completo (1999–2018)",
      showLess: "Recolher histórico anterior",
      earlierLabel: "Base Técnica & Engenharia (1999–2018)",
      items: [
        {
          id: "senai",
          role: "Instrutor de Formação Profissional III",
          company: "Senai São Paulo (Regional São José do Rio Preto)",
          period: "Jan 2026 – Atual",
          location: "Catanduva, SP (início em José Bonifácio, SP) · Presencial",
          type: "Tempo integral",
          featured: true,
          summary:
            "Atuação no Curso Técnico em Multimídia voltado a alunos do Novo Ensino Médio — em Catanduva-SP desde setembro de 2026, após ciclo inicial em José Bonifácio-SP.",
          highlights: [
            "Aulas ministradas em docência compartilhada (em dupla de professores) pelo Senai SP (sede regional de São José do Rio Preto), integrando teoria e prática para o mercado.",
            "Formação prática em Fundamentos do Design Digital, Fotografia, Projetos de Áudio e Vídeo, Elementos de Gamificação em Design Digital e Gestão de Projetos de Design Digital.",
            "Apoio ao desenvolvimento de pensamento criativo, trabalho em equipe e orientações pontuais sobre ferramentas digitais e IA conforme as demandas dos alunos.",
          ],
          skills: ["Design Digital", "Áudio e Vídeo", "Gamificação", "Gestão de Projetos", "Docência"],
        },
        {
          id: "independent-consulting",
          role: "Consultor Independente · Governança de TI, Processos & BPO",
          company: "Consultoria Independente",
          period: "Out 2024 – Set 2026",
          location: "São José do Rio Preto, SP · Remoto",
          type: "Consultoria / Projetos",
          featured: true,
          summary:
            "Consultoria voltada à estruturação de processos internos, maturidade organizacional, governança e continuidade de negócios.",
          highlights: [
            "Gestão e Governança de Processos: criação de fluxos claros, rastreáveis e auditáveis baseados em KPIs e SLAs.",
            "Estratégia e Modelagem de Serviços: redefinição de contratos e precificação, migrando de horas para entrega e resultado mensurável.",
            "Liderança e Cultura: gestão transparente e colaborativa orientada à formação de líderes e melhoria contínua.",
          ],
          skills: ["Governança", "KPIs & SLAs", "Modelagem de Contratos", "BPO", "Liderança"],
        },
        {
          id: "bystartup",
          role: "Gestor de Projetos de Tecnologia | Automação IA & Apps",
          company: "ByStartup™",
          period: "Jan 2025 – Nov 2025",
          location: "São José do Rio Preto, SP · Remoto",
          type: "Terceirizado",
          featured: true,
          summary:
            "Coordenação estratégica de equipes de desenvolvimento de software e integração de automações com IA/LLMs.",
          highlights: [
            "Gestão estratégica de contratos e squads de desenvolvimento web/mobile com foco em alinhamento de metas e entregas.",
            "Integração de iniciativas avançadas de IA/LLMs e automação a processos operacionais e administrativos de clientes.",
            "Mentoria técnica e profissional de equipes, além de análises estratégicas conectando negócio e tecnologia.",
          ],
          skills: ["IA & LLMs", "Gestão de Projetos", "Automação", "Squads Tech", "Mentoria"],
        },
        {
          id: "central-it",
          role: "Gestor de TI, Gerente de P&D e Gerente de Contratos",
          company: "Central IT – Tecnologia em Negócios",
          period: "Nov 2021 – Out 2024",
          location: "Cuiabá, MT · Remoto",
          type: "Tempo integral",
          featured: true,
          summary:
            "Liderança de contratos públicos críticos de TI e atuação em Pesquisa & Desenvolvimento de novos produtos estratégicos.",
          highlights: [
            "Gestão dos contratos de infraestrutura e transformação digital da SEFAZ-MT, Hospital Universitário Júlio Müller e DETRAN-MT, liderando equipes N1, N2, N3 e governança corporativa.",
            "Crescimento de 60% no saldo contratual com renovações consolidadas por meio de melhoria contínua, KPIs, SLAs e metodologias ágeis.",
            "Como Gerente de P&D, conduzi levantamento de requisitos e estruturei iniciativas com potencial de novos produtos inovadores, apoiando gestão estratégica, produto e RH.",
          ],
          skills: ["Gestão de Contratos", "P&D", "Setor Público", "ITIL 4", "Scrum / Agile"],
        },
        {
          id: "trilan",
          role: "Gestor de TI & Gerente de Projetos de TI",
          company: "Trilan Solutions",
          period: "Mar 2015 – Nov 2021",
          location: "Cuiabá, MT · Híbrido / Presencial",
          type: "Tempo integral (6 anos e 9 meses)",
          featured: true,
          summary:
            "Estruturação de filial, gestão de equipe técnica, infraestrutura de redes/segurança e desenvolvimento de ERP customizado.",
          highlights: [
            "Estruturei e operacionalizei a filial em Cuiabá-MT, recrutando e treinando equipe multidisciplinar — resultado de +50% no atendimento regional em 12 meses.",
            "Implantei políticas de segurança e administração de redes (Mikrotik, PABX IP, servidores CFTV/dados), reduzindo incidentes e lacunas de atendimento em 80%.",
            "Desenvolvi ERP web 100% customizado (PHP, JavaScript e MySQL) integrado a chamados online, reduzindo em 60% o tempo médio de resolução.",
          ],
          skills: ["OKR / Kanban", "Mikrotik", "Segurança", "PHP / MySQL", "ERP"],
        },
        {
          id: "ono-digital",
          role: "Analista de Sistemas",
          company: "Ono Digital – Marketing & Tecnologia",
          period: "Jun 2017 – Jun 2018",
          location: "São José do Rio Preto, SP",
          type: "Freelance",
          featured: false,
          summary:
            "Desenvolvimento de aplicações web personalizadas, serviços de back-end e gestão de bancos de dados.",
          highlights: [
            "Implementação de serviços de back-end, integrações e documentação técnica com metodologias ágeis (Scrum).",
            "Administração e manutenção de bancos de dados MySQL, MongoDB e MS-SQL Server.",
          ],
          skills: ["Back-end", "MySQL", "MongoDB", "SQL Server", "Scrum"],
        },
        {
          id: "alphaki",
          role: "Analista de Sistemas Web",
          company: "Alphaki Empreendimentos S.A",
          period: "Fev 2011 – Jun 2017",
          location: "Santos, SP · Híbrido",
          type: "Freelance (6 anos e 5 meses)",
          featured: false,
          summary:
            "Concepção, desenvolvimento e manutenção da rede social Alki Page e de plataformas web corporativas.",
          highlights: [
            "Desenvolvimento ponta a ponta da rede social Alki Page em ASP, PHP e Python com bancos MySQL, SQL Server e MongoDB.",
            "Criação de sites sob medida e apoio a campanhas digitais voltadas a alcance e engajamento.",
          ],
          skills: ["PHP", "Python", "ASP", "Desenvolvimento Web", "NoSQL"],
        },
        {
          id: "fipa",
          role: "Técnico em Sistemas de Informática",
          company: "Fundação Padre Albino",
          period: "Jan 2005 – Dez 2011",
          location: "Catanduva, SP · Presencial",
          type: "Tempo integral (7 anos)",
          featured: false,
          summary:
            "Administração de servidores, suporte Windows/Linux, projetos de interligação VPN e docência em informática.",
          highlights: [
            "Atuação no Núcleo de Informática implementando interligação das unidades FIPA via VPN e políticas de segurança de rede.",
            "Administração de servidores de arquivos, autenticação, impressão e internet, além de aulas de informática adaptadas a diferentes faixas etárias.",
          ],
          skills: ["Linux", "Windows Server", "VPN", "Infraestrutura", "Ensino"],
        },
        {
          id: "zup",
          role: "Técnico de Suporte e Infraestrutura",
          company: "Zup Internet Server",
          period: "Dez 1999 – Mar 2002",
          location: "Catanduva, SP · Presencial",
          type: "Tempo integral",
          featured: false,
          summary:
            "Início da carreira em provedor de internet com suporte remoto/presencial e redes Wi-Fi corporativas e residenciais.",
          highlights: [
            "Atendimento técnico a clientes, configuração de modems, aplicações web e instalação/manutenção de redes Wi-Fi na região de Catanduva.",
          ],
          skills: ["Redes Wi-Fi", "Suporte Técnico", "Telecomunicações"],
        },
      ],
    },
    skills: {
      eyebrow: "Arsenal Técnico & Executivo",
      title: "Competências, formação & certificações",
      subtitle:
        "Visão estratégica de negócios apoiada por sólida experiência prática em engenharia, infraestrutura e segurança.",
      groups: [
        {
          title: "Governança, Gestão & Estratégia",
          items: [
            "Gestão de Contratos (Público & Privado)",
            "Governança de TI & BPO",
            "KPIs, SLAs & OKRs",
            "ITIL 4 Foundation",
            "Agile, Scrum & Kanban",
            "Pesquisa & Desenvolvimento (P&D)",
            "Customer Experience (CX)",
            "Levantamento de Requisitos",
          ],
        },
        {
          title: "IA, Automação & Transformação Digital",
          items: [
            "Integração de IA & LLMs",
            "Automação de Processos",
            "Design Thinking",
            "Modelagem de Serviços por Resultado",
            "Transformação Digital",
            "GitHub Copilot & Agentes de IA",
            "Roadmaps de Inovação",
          ],
        },
        {
          title: "Engenharia de Software & Dados",
          items: [
            "PHP (Selo Verificado LinkedIn)",
            "Python",
            "JavaScript / HTML / CSS",
            "API REST & Arquitetura MVC",
            "SQL · MySQL · MS-SQL Server",
            "MongoDB / NoSQL",
            "ERP Customizado",
            "Git & Documentação Técnica",
          ],
        },
        {
          title: "Infraestrutura, Redes & Segurança",
          items: [
            "Gestão de Infraestrutura N1–N3",
            "Segurança da Informação & Riscos",
            "Mikrotik & Administração de Redes",
            "VPN & PABX IP",
            "Linux & Windows Server",
            "Office 365",
            "CFTV / HCSA (Hikvision)",
          ],
        },
      ],
      educationTitle: "Formação Acadêmica",
      certificationsTitle: "Licenças & Certificações",
      coursesTitle: "Especializações & Cursos",
      education: [
        {
          institution: "UNIP – Universidade Paulista",
          degree: "CST em Gestão de Tecnologia da Informação",
          period: "2019 – 2021",
        },
        {
          institution: "ETEC – Escola Técnica Estadual de São Paulo",
          degree: "Técnico em Processamento de Dados",
          period: "1999 – 2000",
        },
      ],
      certifications: [
        {
          title: "Tech Business",
          issuer: "FIAP",
          date: "Fev 2025",
          credential: "ID 4d10b89f-b84a-43fb-bbaf-7187b1a6dd86",
        },
        {
          title: "Hikvision Certified Security Associate (HCSA)",
          issuer: "Hikvision",
          date: "Abr 2020",
          credential: "ID HCSA-042018-0055-03-5285",
        },
      ],
      courses: [
        "ITIL 4 Foundation",
        "Agile Scrum Product Owner",
        "Transformação Digital Foundation",
        "Design Thinking",
        "Customer Experience",
        "Inovação como Escolha Estratégica",
      ],
    },
    volunteering: {
      eyebrow: "Liderança com Propósito",
      title: "Voluntariado & impacto comunitário",
      subtitle:
        "A liderança que pratico nas empresas nasce dos mesmos valores que exercito há mais de uma década em projetos comunitários e mentoria humana.",
      items: [
        {
          role: "Líder e Instrutor de Grupo de Homens",
          period: "2024",
          description:
            "Atuei como professor e instrutor no curso \"Cada Homem um Guerreiro\" (Editora RTM), conduzindo encontros voltados à liderança familiar, propósito, integridade e mentoria prática para esposos e pais.",
        },
        {
          role: "Líder e Conselheiro de Jovens, Adolescentes e Crianças",
          period: "2011 – 2023",
          description:
            "Durante 12 anos, liderei grupos comunitários desenvolvendo comunicação adaptada a diferentes faixas etárias, gestão de pessoas, ensino e organização de ações sociais voltadas ao engajamento comunitário e desenvolvimento pessoal.",
        },
      ],
    },
    recommendations: {
      eyebrow: "Prova Social & Referências",
      title: "Recomendações profissionais",
      subtitle:
        "Depoimentos reais de executivos, gestores e colegas de projetos estratégicos.",
      officialBadge: "Carta de Recomendação Oficial · Central IT · Nov 2024",
      viewLinkedin: "Ver perfil no LinkedIn",
      featuredLetter: {
        id: "rodrigo-lemos",
        name: "Rodrigo de Matos Silva Lemos",
        role: "Superintendente de Operações · Central IT",
        date: "22 de novembro de 2024",
        isOfficialLetter: true,
        quote:
          "Durante seu tempo conosco na Central IT, Rafhael demonstrou ser um profissional excepcional, responsável por manter contratos nos clientes Hospital Universitário Júlio Müller, SEFAZ-MT e DETRAN-MT. Sua habilidade em desenvolver pessoas, orquestrar projetos de TI e participar de resoluções estratégicas foi particularmente notável e trouxe melhorias significativas. Recomendo Rafhael sem reservas para qualquer posição em que ele possa aplicar suas habilidades e experiência.",
        privacyNote:
          "Carta oficial em papel timbrado e assinada disponível mediante solicitação durante processos seletivos ou reuniões comerciais (dados de contato pessoal preservados conforme LGPD).",
      },
      items: [
        {
          id: "alessandra",
          name: "Alessandra Oliveira",
          role: "Senior Account Executive - Commercial · Genesys",
          date: "Out 2024",
          linkedin:
            "https://www.linkedin.com/in/alessandra-de-oliveira-silva-rocha-b2b85743/",
          quote:
            "Recomendo seu trabalho na gestão de pessoas e projetos de TIC. Com profundo conhecimento técnico e uma habilidade incomparável na gestão de contratos, sempre focou na entrega de resultados. Sua abordagem proativa e habilidade de resolver problemas complexos fazem dele um verdadeiro líder e um recurso inestimável para qualquer equipe.",
        },
        {
          id: "mauricio",
          name: "Maurício Cauville",
          role: "Strategic Partnerships | Complex Sales | Business Developer",
          date: "Dez 2024",
          linkedin:
            "https://www.linkedin.com/in/maur%C3%ADcio-cauville-294656/",
          quote:
            "Tive a oportunidade de trabalhar com Rafhael em projetos de inovação e transformação digital, onde ele demonstrou excelente gestão junto ao cliente nos alinhamentos técnicos e negociais. Profissional orientado a resultados, primando pela saúde financeira e cumprimento de cronograma dos projetos.",
        },
        {
          id: "samara",
          name: "Samara Barros",
          role: "Gestão de Projetos de Tecnologia | Scrum Master & Agile Delivery Lead",
          date: "Dez 2024",
          linkedin: "https://www.linkedin.com/in/samaradac-barros/",
          quote:
            "Trabalhei com o Rafhael na implementação de projetos no DETRAN/MT e na SEFAZ/MT. Sua atuação como gestor foi um grande diferencial, demonstrando responsabilidade, organização e comunicação clara e objetiva. Cultivou um ambiente de respeito, colaboração e transparência com todos.",
        },
        {
          id: "livia",
          name: "Lívia Roberta Silva Ferreira",
          role: "Customer Success | Gerente de Contratos & Infraestrutura | ITIL 4 | Scrum",
          date: "Out 2024",
          linkedin:
            "https://www.linkedin.com/in/liviarobertasilvaferreira/",
          quote:
            "Na Central IT, Rafhael se destacou não apenas por sua competência técnica, mas pela habilidade em liderar equipes e gerenciar projetos complexos. Sua capacidade de analisar e otimizar processos resultou em melhorias significativas, mantendo comunicação aberta e um ambiente produtivo e inspirador.",
        },
      ],
    },
    contact: {
      eyebrow: "Vamos Conversar",
      title: "Pronto para gerar resultados juntos?",
      subtitle:
        "Disponível para conversas sobre liderança de TI, consultoria em governança e processos, projetos de automação com IA ou palestras e treinamentos.",
      availability: "Aberto a conexões estratégicas, consultoria e projetos",
      emailLabel: "E-mail",
      whatsappLabel: "Telefone / WhatsApp",
      linkedinLabel: "LinkedIn",
      locationLabel: "Localização",
      locationValue: "São José do Rio Preto / Catanduva, SP · Remoto & Presencial",
      whatsappAction: "Iniciar conversa no WhatsApp",
      emailAction: "Enviar e-mail",
    },
    footer: {
      tagline:
        "Processos estruturados, liderança humana e tecnologia aplicada a resultados.",
      rights: "Todos os direitos reservados.",
      backToTop: "Voltar ao topo",
    },
    cvPage: {
      backToPortfolio: "Voltar ao Portfólio",
      printButton: "Salvar como PDF / Imprimir",
      summaryTitle: "Resumo Executivo",
      experienceTitle: "Experiência Profissional",
      casesTitle: "Principais Resultados & Projetos",
      skillsTitle: "Competências-Chave",
      educationTitle: "Formação Acadêmica",
      certificationsTitle: "Certificações & Cursos",
      volunteeringTitle: "Liderança & Voluntariado",
      referencesNote:
        "Carta de recomendação oficial (Central IT) e referências profissionais disponíveis mediante solicitação.",
    },
  },

  en: {
    meta: {
      title: "Rafhael Santos | Technology, Governance, R&D & AI Manager",
      description:
        "26+ years in IT leadership, process governance, mission-critical contract management, R&D, Artificial Intelligence, and tech education.",
    },
    nav: {
      about: "About",
      cases: "Cases",
      experience: "Experience",
      skills: "Skills",
      recommendations: "Recommendations",
      contact: "Contact",
      cvButton: "CV / PDF",
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
    },
    hero: {
      badge: "Senai SP · 26+ yrs in IT · Governance & AI",
      name: "Rafhael Rodrigo Santos",
      headline:
        "Technology, Governance, R&D & Artificial Intelligence Manager",
      subheadline:
        "I connect people, processes, and technology to turn complex operations into measurable business value — working across IT leadership, governance & BPO consulting, AI automation, and technical education (Senai SP).",
      ctaPrimary: "Chat on WhatsApp",
      ctaCv: "Download / Print CV",
      ctaLinkedin: "LinkedIn",
      photoAlt: "Professional portrait of Rafhael Rodrigo Santos",
      locationLabel: "São José do Rio Preto / Catanduva, SP, Brazil · Remote & On-site",
    },
    kpis: [
      {
        value: "26+ yrs",
        label: "Technology Career",
        detail: "From software engineering & infrastructure to executive R&D",
      },
      {
        value: "+60%",
        label: "Contract Expansion",
        detail: "Revenue growth across mission-critical public sector accounts",
      },
      {
        value: "-80%",
        label: "Security Incidents",
        detail: "Achieved through network security policies and governance",
      },
      {
        value: "-60%",
        label: "Resolution Time",
        detail: "Operational gain from a custom web ERP & ticketing platform",
      },
    ],
    about: {
      eyebrow: "Positioning & Purpose",
      title: "Experience is the fuel for innovation",
      quote:
        "I believe well-structured processes are the foundation of innovation, and organizational clarity is the shortest bridge between strategy and results.",
      bio1: "I am passionate about technology with over two decades in high-complexity environments — spanning mission-critical public accounts (SEFAZ-MT, DETRAN-MT, and Júlio Müller University Hospital), software companies, governance consulting, and professional education.",
      bio2: "My purpose is to unite people, design traceable processes, and apply technology and Artificial Intelligence pragmatically — turning operational cost into measurable investment for organizations and teams.",
      pillars: [
        {
          icon: "governance",
          title: "IT Governance, Processes & BPO",
          subtitle: "Operational Maturity & Contracts",
          description:
            "Designing auditable workflows, KPIs, SLAs, and outcome-based service pricing models that turn IT delivery into measurable ROI.",
        },
        {
          icon: "ai",
          title: "Digital Transformation, R&D & AI",
          subtitle: "Pragmatic Business Innovation",
          description:
            "Integrating AI/LLMs and automation into operational workflows, leading requirements discovery, and shaping innovative product roadmaps.",
        },
        {
          icon: "infrastructure",
          title: "Critical Contracts & Infrastructure",
          subtitle: "Multidisciplinary N1–N3 Leadership",
          description:
            "Leading technical teams, information security, corporate networking, and continuous improvement focused on SLAs, budgets, and renewals.",
        },
        {
          icon: "education",
          title: "Education & Mentoring (Senai SP)",
          subtitle: "Technical Program in Multimedia",
          description:
            "Serving as Vocational Training Instructor III for high-school students (in co-teaching), combining digital design, audio/video production, gamification, and project management.",
        },
      ],
    },
    cases: {
      eyebrow: "Overview & Outcomes",
      title: "Selected work & case studies",
      subtitle:
        "Real engagements where technical leadership, contract governance, and innovation delivered measurable impact.",
      videoBadge: "Executive Introduction",
      videoTitle: "My journey and leadership philosophy",
      videoDescription:
        "In a brief presentation, I share my background in technology, how I lead multidisciplinary teams, and how I align governance, collaborative culture, and innovation.",
      videoCta: "Watch on YouTube",
      labels: {
        context: "Context",
        action: "Action",
        result: "Outcome",
      },
      items: [
        {
          id: "central-it",
          tag: "Public Sector Contracts & Governance",
          title: "Contract Expansion & R&D at SEFAZ-MT, DETRAN-MT & HUJM",
          organization: "Central IT – Tecnologia em Negócios",
          metric: "+60% contract value",
          context:
            "Mission-critical public IT infrastructure and digital transformation contracts demanding strict compliance, continuous SLAs, and executive alignment.",
          action:
            "Led multidisciplinary N1, N2, N3, and corporate governance teams, implemented Agile tracking and KPIs/SLAs, and spearheaded R&D for new strategic products.",
          result:
            "Secured contract renewals, grew contract value by 60%, elevated client trust, and received an official letter of recommendation from the Operations Superintendent.",
          stack: ["ITIL 4", "Agile / Scrum", "KPIs & SLAs", "R&D", "Public Sector"],
        },
        {
          id: "bystartup-governance",
          tag: "AI, Automation & BPO Governance",
          title: "AI/LLM Automation & Outcome-Based Service Governance",
          organization: "ByStartup™ & Independent Consulting",
          metric: "AI embedded in ops",
          context:
            "Technology operations and growing businesses needed to scale software delivery, establish internal governance, and adopt AI predictably.",
          action:
            "Managed software squads integrating AI/LLMs into operational and administrative workflows; through independent consulting, structured auditable documentation and delivery-based contracts.",
          result:
            "Stronger organizational clarity, traceable workflows, elevated team maturity, and pragmatic AI adoption directly tied to business value.",
          stack: ["AI & LLMs", "Automation", "BPO Governance", "Tech Squads", "Strategy"],
        },
        {
          id: "trilan",
          tag: "Regional Expansion, Security & ERP",
          title: "Cuiabá Branch Launch, Network Security & Custom Web ERP",
          organization: "Trilan Solutions",
          metric: "-80% incidents · -60% SLA",
          context:
            "Needed to expand operations into Cuiabá-MT, strengthen network security, and eliminate communication bottlenecks between IT and Administration.",
          action:
            "Structured and launched the regional branch by hiring and training a multidisciplinary team, deployed security policies (Mikrotik / IP PBX), and built a custom web ERP with online ticketing (PHP, JS, MySQL).",
          result:
            "50% growth in regional client service within 12 months, 80% reduction in security incidents, and 60% faster average ticket resolution.",
          stack: ["PHP & JS", "MySQL", "Custom ERP", "Mikrotik", "Security / HCSA"],
        },
        {
          id: "customer-success-web",
          tag: "Customer Success & Web Engineering",
          title: "Digital Transformation & Alki Page Social Platform",
          organization: "Alphaville Cuiabá · Florais dos Lagos · Alphaki S.A",
          metric: "End-to-end delivery",
          context:
            "Initiatives combining high-touch executive customer success with full-lifecycle web engineering from architecture to operations.",
          action:
            "Delivered customer success and digital infrastructure for operations like Alphaville Cuiabá and Florais dos Lagos; built and maintained the Alki Page social network using ASP, PHP, Python, and SQL/NoSQL.",
          result:
            "Stable operations, high client satisfaction, and hands-on engineering mastery that strengthens my executive leadership today.",
          stack: ["Customer Success", "Python", "PHP / ASP", "SQL & MongoDB", "Infrastructure"],
        },
      ],
    },
    experience: {
      eyebrow: "Timeline · 1999 – 2026",
      title: "Professional experience",
      subtitle:
        "26+ years combining strong engineering foundations, multidisciplinary leadership, governance, and education.",
      showMore: "Show earlier career history (1999–2018)",
      showLess: "Hide earlier history",
      earlierLabel: "Engineering & Infrastructure Foundations (1999–2018)",
      items: [
        {
          id: "senai",
          role: "Vocational Training Instructor III",
          company: "Senai São Paulo (São José do Rio Preto Regional HQ)",
          period: "Jan 2026 – Present",
          location: "Catanduva, SP (started in José Bonifácio, SP) · On-site",
          type: "Full-time",
          featured: true,
          summary:
            "Teaching in the Technical Program in Multimedia for vocational high-school students — serving in Catanduva-SP since September 2026 after an initial cycle in José Bonifácio-SP.",
          highlights: [
            "Co-teaching classes alongside a partner instructor under Senai SP (São José do Rio Preto regional headquarters), bridging theory and hands-on market practice.",
            "Hands-on instruction covering Fundamentals of Digital Design, Photography, Audio & Video Projects, Gamification in Digital Design, and Digital Design Project Management.",
            "Mentoring students in creative problem solving, teamwork, and offering guidance on digital tools and AI whenever student questions arise.",
          ],
          skills: ["Digital Design", "Audio & Video", "Gamification", "Project Management", "Teaching"],
        },
        {
          id: "independent-consulting",
          role: "Independent Consultant · IT Governance, Processes & BPO",
          company: "Independent Consulting",
          period: "Oct 2024 – Sep 2026",
          location: "São José do Rio Preto, SP · Remote",
          type: "Consulting / Projects",
          featured: true,
          summary:
            "Helping organizations structure internal processes, raise operational maturity, and ensure business continuity.",
          highlights: [
            "Process Governance: auditable, traceable documentation and operational workflows anchored in KPIs and SLAs.",
            "Service Modeling: redesigning contracts and pricing from time-based billing to outcome-driven delivery.",
            "Leadership & Culture: collaborative, transparent management focused on developing leaders and continuous improvement.",
          ],
          skills: ["Governance", "KPIs & SLAs", "Service Modeling", "BPO", "Leadership"],
        },
        {
          id: "bystartup",
          role: "Technology Project Manager | AI Automation & Apps",
          company: "ByStartup™",
          period: "Jan 2025 – Nov 2025",
          location: "São José do Rio Preto, SP · Remote",
          type: "Contract",
          featured: true,
          summary:
            "Strategic coordination of software delivery teams and integration of AI/LLM automation into client workflows.",
          highlights: [
            "Managed software development contracts and engineering squads aligned with client goals and schedules.",
            "Integrated advanced AI/LLM and automation initiatives into operational and administrative business processes.",
            "Mentored technical teams and led strategic analyses bridging business demands with technology.",
          ],
          skills: ["AI & LLMs", "Project Management", "Automation", "Tech Squads", "Mentoring"],
        },
        {
          id: "central-it",
          role: "IT Manager, R&D Manager & Contract Manager",
          company: "Central IT – Tecnologia em Negócios",
          period: "Nov 2021 – Oct 2024",
          location: "Cuiabá, MT · Remote",
          type: "Full-time",
          featured: true,
          summary:
            "Led mission-critical public sector IT contracts and spearheaded R&D initiatives for innovative internal products.",
          highlights: [
            "Managed IT infrastructure and digital transformation contracts for SEFAZ-MT, Júlio Müller University Hospital, and DETRAN-MT, leading N1, N2, N3, and governance teams.",
            "Delivered 60% contract value growth and multi-year renewals through Agile execution, KPIs, SLAs, and continuous improvement.",
            "As R&D Manager, led requirements discovery and built strategic roadmaps for new product opportunities alongside executive, product, and HR leadership.",
          ],
          skills: ["Contract Management", "R&D", "Public Sector", "ITIL 4", "Scrum / Agile"],
        },
        {
          id: "trilan",
          role: "IT Manager & IT Project Manager",
          company: "Trilan Solutions",
          period: "Mar 2015 – Nov 2021",
          location: "Cuiabá, MT · Hybrid / On-site",
          type: "Full-time (6 yrs 9 mos)",
          featured: true,
          summary:
            "Regional branch launch, technical team leadership, network security, and custom ERP web development.",
          highlights: [
            "Structured and launched the Cuiabá-MT branch, hiring and training a multidisciplinary team that drove 50% regional service growth in 12 months.",
            "Implemented security policies and network administration (Mikrotik, IP PBX, CCTV/data servers), cutting security incidents and service gaps by 80%.",
            "Built a custom web ERP (PHP, JavaScript, MySQL) integrated with online ticketing, reducing average request resolution time by 60%.",
          ],
          skills: ["OKR / Kanban", "Mikrotik", "Security", "PHP / MySQL", "ERP"],
        },
        {
          id: "ono-digital",
          role: "Systems Analyst",
          company: "Ono Digital – Marketing & Tecnologia",
          period: "Jun 2017 – Jun 2018",
          location: "São José do Rio Preto, SP",
          type: "Freelance",
          featured: false,
          summary:
            "Custom web application development, back-end services, and relational/NoSQL database administration.",
          highlights: [
            "Built back-end services, integrations, and technical documentation within Agile (Scrum) teams.",
            "Maintained and tuned MySQL, MongoDB, and MS-SQL Server databases.",
          ],
          skills: ["Back-end", "MySQL", "MongoDB", "SQL Server", "Scrum"],
        },
        {
          id: "alphaki",
          role: "Web Systems Analyst",
          company: "Alphaki Empreendimentos S.A",
          period: "Feb 2011 – Jun 2017",
          location: "Santos, SP · Hybrid",
          type: "Freelance (6 yrs 5 mos)",
          featured: false,
          summary:
            "End-to-end architecture, development, and maintenance of the Alki Page social network and corporate sites.",
          highlights: [
            "Engineered the Alki Page social network using ASP, PHP, and Python backed by MySQL, SQL Server, and MongoDB.",
            "Delivered custom client websites and supported digital engagement initiatives.",
          ],
          skills: ["PHP", "Python", "ASP", "Web Development", "NoSQL"],
        },
        {
          id: "fipa",
          role: "IT Systems Technician",
          company: "Fundação Padre Albino",
          period: "Jan 2005 – Dec 2011",
          location: "Catanduva, SP · On-site",
          type: "Full-time (7 yrs)",
          featured: false,
          summary:
            "Server administration, Windows/Linux support, multi-site VPN projects, and computer literacy teaching.",
          highlights: [
            "Interconnected FIPA institutional units via VPN and deployed network security policies.",
            "Managed file, authentication, print, and internet servers while teaching IT classes to students.",
          ],
          skills: ["Linux", "Windows Server", "VPN", "Infrastructure", "Teaching"],
        },
        {
          id: "zup",
          role: "Support & Infrastructure Technician",
          company: "Zup Internet Server",
          period: "Dec 1999 – Mar 2002",
          location: "Catanduva, SP · On-site",
          type: "Full-time",
          featured: false,
          summary:
            "Early career in an ISP providing remote/on-site support and deploying business and residential Wi-Fi networks.",
          highlights: [
            "Delivered technical support, modem/web setup, and Wi-Fi network installation and maintenance across the Catanduva region.",
          ],
          skills: ["Wi-Fi Networks", "Technical Support", "Telecom"],
        },
      ],
    },
    skills: {
      eyebrow: "Technical & Executive Toolkit",
      title: "Skills, education & certifications",
      subtitle:
        "Executive business vision backed by deep hands-on experience in software engineering, infrastructure, and security.",
      groups: [
        {
          title: "Governance, Management & Strategy",
          items: [
            "Contract Management (Public & Private)",
            "IT Governance & BPO",
            "KPIs, SLAs & OKRs",
            "ITIL 4 Foundation",
            "Agile, Scrum & Kanban",
            "Research & Development (R&D)",
            "Customer Experience (CX)",
            "Requirements Discovery",
          ],
        },
        {
          title: "AI, Automation & Digital Transformation",
          items: [
            "AI & LLM Integration",
            "Process Automation",
            "Design Thinking",
            "Outcome-Based Service Modeling",
            "Digital Transformation",
            "GitHub Copilot & AI Agents",
            "Innovation Roadmaps",
          ],
        },
        {
          title: "Software Engineering & Data",
          items: [
            "PHP (LinkedIn Verified)",
            "Python",
            "JavaScript / HTML / CSS",
            "REST APIs & MVC Architecture",
            "SQL · MySQL · MS-SQL Server",
            "MongoDB / NoSQL",
            "Custom ERP Systems",
            "Git & Technical Documentation",
          ],
        },
        {
          title: "Infrastructure, Networks & Security",
          items: [
            "N1–N3 Infrastructure Management",
            "Information Security & Risk",
            "Mikrotik & Network Admin",
            "VPN & IP PBX",
            "Linux & Windows Server",
            "Office 365",
            "CCTV / HCSA (Hikvision)",
          ],
        },
      ],
      educationTitle: "Education",
      certificationsTitle: "Licenses & Certifications",
      coursesTitle: "Executive Courses",
      education: [
        {
          institution: "UNIP – Universidade Paulista",
          degree: "B.Tech in Information Technology Management",
          period: "2019 – 2021",
        },
        {
          institution: "ETEC – São Paulo State Technical School",
          degree: "Technical Degree in Data Processing",
          period: "1999 – 2000",
        },
      ],
      certifications: [
        {
          title: "Tech Business",
          issuer: "FIAP",
          date: "Feb 2025",
          credential: "ID 4d10b89f-b84a-43fb-bbaf-7187b1a6dd86",
        },
        {
          title: "Hikvision Certified Security Associate (HCSA)",
          issuer: "Hikvision",
          date: "Apr 2020",
          credential: "ID HCSA-042018-0055-03-5285",
        },
      ],
      courses: [
        "ITIL 4 Foundation",
        "Agile Scrum Product Owner",
        "Digital Transformation Foundation",
        "Design Thinking",
        "Customer Experience",
        "Innovation as a Strategic Choice",
      ],
    },
    volunteering: {
      eyebrow: "Purpose-Driven Leadership",
      title: "Volunteering & community impact",
      subtitle:
        "The leadership I bring to organizations is rooted in the same values I have practiced for over a decade in community mentorship.",
      items: [
        {
          role: "Men's Group Leader & Instructor",
          period: "2024",
          description:
            "Served as instructor for the \"Every Man a Warrior\" course (RTM Publishing), facilitating sessions on family leadership, integrity, purpose, and practical mentoring.",
        },
        {
          role: "Youth, Teen & Children's Leader and Counselor",
          period: "2011 – 2023",
          description:
            "Led community groups for 12 years, honing age-adapted communication, team facilitation, teaching, and the organization of community outreach and social initiatives.",
        },
      ],
    },
    recommendations: {
      eyebrow: "Social Proof & References",
      title: "Professional recommendations",
      subtitle:
        "Endorsements from executives, managers, and peers across strategic technology initiatives.",
      officialBadge: "Official Recommendation Letter · Central IT · Nov 2024",
      viewLinkedin: "View LinkedIn profile",
      featuredLetter: {
        id: "rodrigo-lemos",
        name: "Rodrigo de Matos Silva Lemos",
        role: "Superintendent of Operations · Central IT",
        date: "November 22, 2024",
        isOfficialLetter: true,
        quote:
          "During his time with us at Central IT, Rafhael proved to be an exceptional professional, responsible for managing contracts at Júlio Müller University Hospital, SEFAZ-MT, and DETRAN-MT. His ability to develop people, orchestrate IT projects, and contribute to strategic resolutions was particularly remarkable and drove meaningful improvements. I recommend Rafhael without reservation.",
        privacyNote:
          "Official signed letterhead document available upon request during hiring or commercial engagements (personal contact details protected under privacy best practices).",
      },
      items: [
        {
          id: "alessandra",
          name: "Alessandra Oliveira",
          role: "Senior Account Executive - Commercial · Genesys",
          date: "Oct 2024",
          linkedin:
            "https://www.linkedin.com/in/alessandra-de-oliveira-silva-rocha-b2b85743/",
          quote:
            "I strongly recommend his work in people and ICT project management. With deep technical knowledge and unmatched contract management skills, he consistently focused on delivering results. His proactive approach and ability to solve complex challenges make him a true leader and an invaluable asset.",
        },
        {
          id: "mauricio",
          name: "Maurício Cauville",
          role: "Strategic Partnerships | Complex Sales | Business Developer",
          date: "Dec 2024",
          linkedin:
            "https://www.linkedin.com/in/maur%C3%ADcio-cauville-294656/",
          quote:
            "I had the opportunity to work with Rafhael on innovation and digital transformation projects, where he excelled in client alignment across technical and business fronts. A results-oriented leader committed to financial health and on-time delivery.",
        },
        {
          id: "samara",
          name: "Samara Barros",
          role: "IT Project Management | Scrum Master & Agile Delivery Lead",
          date: "Dec 2024",
          linkedin: "https://www.linkedin.com/in/samaradac-barros/",
          quote:
            "Working with Rafhael on DETRAN/MT and SEFAZ/MT implementations was a standout experience. His leadership combined accountability, organization, and clear communication, fostering a transparent, respectful, and collaborative environment.",
        },
        {
          id: "livia",
          name: "Lívia Roberta Silva Ferreira",
          role: "Customer Success | Contract & Infrastructure Manager | ITIL 4 | Scrum",
          date: "Oct 2024",
          linkedin:
            "https://www.linkedin.com/in/liviarobertasilvaferreira/",
          quote:
            "At Central IT, Rafhael stood out not only for technical competence, but also for his ability to lead teams and steer complex projects. His capacity to analyze and optimize processes drove tangible gains while cultivating an open and productive workplace.",
        },
      ],
    },
    contact: {
      eyebrow: "Get in Touch",
      title: "Ready to build measurable results together?",
      subtitle:
        "Available to discuss IT leadership roles, governance & process consulting, AI automation initiatives, or corporate training.",
      availability: "Open to strategic connections, consulting & projects",
      emailLabel: "Email",
      whatsappLabel: "Phone / WhatsApp",
      linkedinLabel: "LinkedIn",
      locationLabel: "Location",
      locationValue: "São José do Rio Preto / Catanduva, SP, Brazil · Remote & On-site",
      whatsappAction: "Message on WhatsApp",
      emailAction: "Send an email",
    },
    footer: {
      tagline:
        "Structured processes, human leadership, and results-driven technology.",
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
    cvPage: {
      backToPortfolio: "Back to Portfolio",
      printButton: "Save as PDF / Print",
      summaryTitle: "Executive Summary",
      experienceTitle: "Professional Experience",
      casesTitle: "Key Achievements & Projects",
      skillsTitle: "Core Competencies",
      educationTitle: "Education",
      certificationsTitle: "Certifications & Courses",
      volunteeringTitle: "Leadership & Volunteering",
      referencesNote:
        "Official Central IT recommendation letter and executive references available upon request.",
    },
  },

  es: {
    meta: {
      title: "Rafhael Santos | Gerente de Tecnología, Gobernanza, I+D e IA",
      description:
        "Más de 26 años en liderazgo de TI, gobernanza de procesos, gestión de contratos críticos, I+D, Inteligencia Artificial y educación tecnológica.",
    },
    nav: {
      about: "Sobre mí",
      cases: "Casos",
      experience: "Trayectoria",
      skills: "Competencias",
      recommendations: "Recomendaciones",
      contact: "Contacto",
      cvButton: "CV / PDF",
      themeLight: "Activar modo claro",
      themeDark: "Activar modo oscuro",
    },
    hero: {
      badge: "Senai SP · +26 años en TI · Gobernanza e IA",
      name: "Rafhael Rodrigo Santos",
      headline:
        "Gerente de Tecnología, Gobernanza, I+D e Inteligencia Artificial",
      subheadline:
        "Conecto personas, procesos y tecnología para transformar operaciones complejas en resultados medibles — actuando en liderazgo de TI, consultoría en gobernanza y BPO, automatización con IA y educación tecnológica (Senai SP).",
      ctaPrimary: "Hablar por WhatsApp",
      ctaCv: "Descargar / Imprimir CV",
      ctaLinkedin: "LinkedIn",
      photoAlt: "Retrato profesional de Rafhael Rodrigo Santos",
      locationLabel: "São José do Rio Preto / Catanduva, SP, Brasil · Remoto y Presencial",
    },
    kpis: [
      {
        value: "+26 años",
        label: "Trayectoria en TI",
        detail: "De ingeniería e infraestructura a liderazgo ejecutivo e I+D",
      },
      {
        value: "+60%",
        label: "Expansión Contractual",
        detail: "Crecimiento en contratos públicos de alta criticidad",
      },
      {
        value: "-80%",
        label: "Incidentes de Seguridad",
        detail: "Reducción mediante políticas de seguridad y gobernanza",
      },
      {
        value: "-60%",
        label: "Tiempo de Resolución",
        detail: "Eficiencia lograda con ERP web a medida y mesa de ayuda",
      },
    ],
    about: {
      eyebrow: "Posicionamiento y Propósito",
      title: "La experiencia es el combustible de la innovación",
      quote:
        "Creo que los procesos bien estructurados son la base de la innovación y que la claridad organizacional es el camino más corto entre estrategia y resultado.",
      bio1: "Soy un apasionado de la tecnología con más de dos décadas en entornos de alta complejidad — desde contratos críticos del sector público (SEFAZ-MT, DETRAN-MT y Hospital Universitario Júlio Müller) hasta empresas de software, consultoría de gobernanza y formación profesional.",
      bio2: "Mi propósito es unir personas, diseñar procesos trazables y aplicar tecnología e Inteligencia Artificial con pragmatismo, transformando costos operativos en inversión medible para empresas y equipos.",
      pillars: [
        {
          icon: "governance",
          title: "Gobernanza de TI, Procesos y BPO",
          subtitle: "Madurez Operativa y Contratos",
          description:
            "Diseño de flujos auditables, KPIs, SLAs y modelos de precios basados en entregas y resultados medibles.",
        },
        {
          icon: "ai",
          title: "Transformación Digital, I+D e IA",
          subtitle: "Innovación Aplicada al Negocio",
          description:
            "Integración de IA/LLMs y automatizaciones en operaciones, levantamiento de requisitos y hojas de ruta de productos innovadores.",
        },
        {
          icon: "infrastructure",
          title: "Contratos Críticos e Infraestructura",
          subtitle: "Liderazgo Multidisciplinario N1–N3",
          description:
            "Gestión de equipos técnicos, seguridad de la información, redes corporativas y mejora continua orientada a SLAs y renovaciones.",
        },
        {
          icon: "education",
          title: "Educación y Mentoría (Senai SP)",
          subtitle: "Curso Técnico en Multimedia",
          description:
            "Instructor de Formación Profesional III en educación media técnica (docencia compartida), integrando diseño digital, audiovisual, gamificación y gestión de proyectos.",
        },
      ],
    },
    cases: {
      eyebrow: "Presentación y Resultados",
      title: "Proyectos destacados y casos de éxito",
      subtitle:
        "Iniciativas reales donde el liderazgo técnico, la gobernanza y la innovación generaron impacto medible.",
      videoBadge: "Presentación Ejecutiva",
      videoTitle: "Conoce mi trayectoria y visión de liderazgo",
      videoDescription:
        "En pocos minutos comparto mi recorrido en tecnología, mi forma de liderar equipos multidisciplinarios y cómo integro gobernanza, cultura colaborativa e innovación.",
      videoCta: "Ver en YouTube",
      labels: {
        context: "Contexto",
        action: "Acción",
        result: "Resultado",
      },
      items: [
        {
          id: "central-it",
          tag: "Contratos Públicos y Gobernanza",
          title: "Expansión Contractual e I+D en SEFAZ-MT, DETRAN-MT y HUJM",
          organization: "Central IT – Tecnologia em Negócios",
          metric: "+60% en valor contractual",
          context:
            "Contratos públicos de infraestructura de TI y transformación digital de alta criticidad con estricta exigencia de SLAs y cumplimiento.",
          action:
            "Lideré equipos multidisciplinarios (N1, N2, N3 y gobernanza), implementé metodologías ágiles, KPIs/SLAs y lideré proyectos de I+D para nuevos productos.",
          result:
            "Renovaciones aseguradas, crecimiento del 60% en el saldo contractual, mayor confianza institucional y carta oficial de recomendación de la Superintendencia.",
          stack: ["ITIL 4", "Agile / Scrum", "KPIs & SLAs", "I+D", "Sector Público"],
        },
        {
          id: "bystartup-governance",
          tag: "IA, Automatización y Gobernanza BPO",
          title: "Automatización con IA/LLMs y Modelado por Resultados",
          organization: "ByStartup™ y Consultoría Independiente",
          metric: "IA integrada en operaciones",
          context:
            "Equipos de software y empresas buscaban escalar entregas, profesionalizar su gobernanza e integrar Inteligencia Artificial de forma predecible.",
          action:
            "Coordiné equipos tecnológicos integrando IA/LLMs a procesos operativos y administrativos; en consultoría independiente estructuré gobernanza auditable y contratos por entrega.",
          result:
            "Mayor claridad organizacional, flujos trazables, evolución profesional de equipos y adopción de IA orientada a retorno de negocio.",
          stack: ["IA & LLMs", "Automatización", "Gobernanza BPO", "Squads Tech", "Estrategia"],
        },
        {
          id: "trilan",
          tag: "Expansión Regional, Seguridad y ERP",
          title: "Apertura de Filial Cuiabá, Seguridad de Red y ERP a Medida",
          organization: "Trilan Solutions",
          metric: "-80% incidentes · -60% SLA",
          context:
            "Necesidad de expandir operaciones a Cuiabá-MT, reforzar la seguridad de red y eliminar cuellos de botella entre TI y Administración.",
          action:
            "Estructuré y puse en marcha la filial reclutando y formando al equipo, implementé políticas de seguridad (Mikrotik / PABX IP) y desarrollé un ERP web con soporte online (PHP, JS, MySQL).",
          result:
            "Crecimiento del 50% en atención regional en 12 meses, reducción del 80% en incidentes de seguridad y caída del 60% en el tiempo medio de resolución.",
          stack: ["PHP & JS", "MySQL", "ERP a Medida", "Mikrotik", "Seguridad / HCSA"],
        },
        {
          id: "customer-success-web",
          tag: "Customer Success e Ingeniería Web",
          title: "Transformación Digital y Plataforma Social Alki Page",
          organization: "Alphaville Cuiabá · Florais dos Lagos · Alphaki S.A",
          metric: "Entrega integral",
          context:
            "Proyectos que exigieron tanto gestión consultiva de éxito del cliente como ingeniería web de extremo a extremo.",
          action:
            "Impulsé éxito del cliente e infraestructura digital para Alphaville Cuiabá y Florais dos Lagos; desarrollé y mantuve la red social Alki Page en ASP, PHP, Python y SQL/NoSQL.",
          result:
            "Operaciones estables, alta satisfacción de clientes y dominio práctico del ciclo completo de software que fortalece mi liderazgo actual.",
          stack: ["Customer Success", "Python", "PHP / ASP", "SQL & MongoDB", "Infraestructura"],
        },
      ],
    },
    experience: {
      eyebrow: "Línea de Tiempo · 1999 – 2026",
      title: "Trayectoria profesional",
      subtitle:
        "Más de 26 años integrando base técnica sólida, liderazgo multidisciplinario, gobernanza y educación.",
      showMore: "Ver historial anterior completo (1999–2018)",
      showLess: "Ocultar historial anterior",
      earlierLabel: "Base Técnica e Ingeniería (1999–2018)",
      items: [
        {
          id: "senai",
          role: "Instructor de Formación Profesional III",
          company: "Senai São Paulo (Sede Regional São José do Rio Preto)",
          period: "Ene 2026 – Actualidad",
          location: "Catanduva, SP (inicio en José Bonifácio, SP) · Presencial",
          type: "Tiempo completo",
          featured: true,
          summary:
            "Docencia en el Curso Técnico en Multimedia para estudiantes de educación media técnica — actuando en Catanduva-SP desde septiembre de 2026 tras iniciar en José Bonifácio-SP.",
          highlights: [
            "Clases impartidas en docencia compartida (junto a otro profesor) por Senai SP (sede regional de São José do Rio Preto), integrando teoría y práctica de mercado.",
            "Formación práctica en Fundamentos del Diseño Digital, Fotografía, Proyectos de Audio y Video, Elementos de Gamificación en Diseño Digital y Gestión de Proyectos de Diseño Digital.",
            "Acompañamiento en creatividad, trabajo en equipo y orientaciones puntuales sobre herramientas digitales e IA según el interés de los alumnos.",
          ],
          skills: ["Diseño Digital", "Audio y Video", "Gamificación", "Gestión de Proyectos", "Docencia"],
        },
        {
          id: "independent-consulting",
          role: "Consultor Independiente · Gobernanza de TI, Procesos y BPO",
          company: "Consultoría Independiente",
          period: "Oct 2024 – Sep 2026",
          location: "São José do Rio Preto, SP · Remoto",
          type: "Consultoría / Proyectos",
          featured: true,
          summary:
            "Consultoría enfocada en estructuración de procesos internos, madurez organizacional, gobernanza y continuidad.",
          highlights: [
            "Gobernanza de Procesos: flujos claros, trazables y auditables guiados por KPIs y SLAs.",
            "Modelado de Servicios: redefinición de contratos hacia métricas de entrega y resultados medibles.",
            "Liderazgo y Cultura: gestión colaborativa orientada a formar líderes y sostener la mejora continua.",
          ],
          skills: ["Gobernanza", "KPIs & SLAs", "Modelado de Servicios", "BPO", "Liderazgo"],
        },
        {
          id: "bystartup",
          role: "Gestor de Proyectos de Tecnología | Automatización IA y Apps",
          company: "ByStartup™",
          period: "Ene 2025 – Nov 2025",
          location: "São José do Rio Preto, SP · Remoto",
          type: "Contrato",
          featured: true,
          summary:
            "Coordinación estratégica de equipos de desarrollo de software e integración de IA/LLMs en operaciones.",
          highlights: [
            "Gestión de contratos y equipos de desarrollo alineando metas de negocio y cronogramas de entrega.",
            "Integración de iniciativas de IA/LLMs y automatización en procesos operativos y administrativos.",
            "Mentoría técnica de equipos y análisis estratégicos para conectar demandas del negocio con tecnología.",
          ],
          skills: ["IA & LLMs", "Gestión de Proyectos", "Automatización", "Squads Tech", "Mentoría"],
        },
        {
          id: "central-it",
          role: "Gestor de TI, Gerente de I+D y Gerente de Contratos",
          company: "Central IT – Tecnologia em Negócios",
          period: "Nov 2021 – Oct 2024",
          location: "Cuiabá, MT · Remoto",
          type: "Tiempo completo",
          featured: true,
          summary:
            "Dirección de contratos públicos críticos de TI e Investigación y Desarrollo de soluciones innovadoras.",
          highlights: [
            "Gestión de contratos de infraestructura y transformación digital para SEFAZ-MT, Hospital Universitario Júlio Müller y DETRAN-MT, liderando equipos N1, N2, N3 y gobernanza.",
            "Crecimiento del 60% en el saldo contractual y renovaciones consolidadas mediante Agile, KPIs y SLAs.",
            "Como Gerente de I+D, levantamiento de requisitos y creación de hojas de ruta para nuevos productos estratégicos.",
          ],
          skills: ["Gestión de Contratos", "I+D", "Sector Público", "ITIL 4", "Scrum / Agile"],
        },
        {
          id: "trilan",
          role: "Gestor de TI y Gerente de Proyectos de TI",
          company: "Trilan Solutions",
          period: "Mar 2015 – Nov 2021",
          location: "Cuiabá, MT · Híbrido / Presencial",
          type: "Tiempo completo (6 años y 9 meses)",
          featured: true,
          summary:
            "Apertura de filial regional, gestión técnica, seguridad de redes y desarrollo de ERP web a medida.",
          highlights: [
            "Estructuración y puesta en marcha de la filial en Cuiabá-MT con crecimiento del 50% en atención regional en 12 meses.",
            "Políticas de seguridad y gestión de redes (Mikrotik, PABX IP, servidores) que redujeron los incidentes en un 80%.",
            "Desarrollo de un sistema ERP web (PHP, JavaScript, MySQL) integrado a soporte online, reduciendo un 60% el tiempo de resolución.",
          ],
          skills: ["OKR / Kanban", "Mikrotik", "Seguridad", "PHP / MySQL", "ERP"],
        },
        {
          id: "ono-digital",
          role: "Analista de Sistemas",
          company: "Ono Digital – Marketing & Tecnologia",
          period: "Jun 2017 – Jun 2018",
          location: "São José do Rio Preto, SP",
          type: "Freelance",
          featured: false,
          summary:
            "Desarrollo de aplicaciones web a medida, servicios back-end y administración de bases de datos.",
          highlights: [
            "Desarrollo back-end, integraciones y documentación técnica bajo metodologías ágiles (Scrum).",
            "Administración de MySQL, MongoDB y MS-SQL Server.",
          ],
          skills: ["Back-end", "MySQL", "MongoDB", "SQL Server", "Scrum"],
        },
        {
          id: "alphaki",
          role: "Analista de Sistemas Web",
          company: "Alphaki Empreendimentos S.A",
          period: "Feb 2011 – Jun 2017",
          location: "Santos, SP · Híbrido",
          type: "Freelance (6 años y 5 meses)",
          featured: false,
          summary:
            "Creación y mantenimiento integral de la red social Alki Page y sitios web corporativos.",
          highlights: [
            "Desarrollo completo de la red social Alki Page en ASP, PHP y Python con MySQL, SQL Server y MongoDB.",
            "Desarrollo de sitios a medida y apoyo a campañas digitales de alcance y participación.",
          ],
          skills: ["PHP", "Python", "ASP", "Desarrollo Web", "NoSQL"],
        },
        {
          id: "fipa",
          role: "Técnico en Sistemas Informáticos",
          company: "Fundação Padre Albino",
          period: "Ene 2005 – Dic 2011",
          location: "Catanduva, SP · Presencial",
          type: "Tiempo completo (7 años)",
          featured: false,
          summary:
            "Administración de servidores, soporte Windows/Linux, interconexión VPN y docencia en informática.",
          highlights: [
            "Implementación de interconexión VPN entre sedes FIPA y políticas de seguridad de red.",
            "Administración de servidores y clases de informática adaptadas a distintas edades.",
          ],
          skills: ["Linux", "Windows Server", "VPN", "Infraestructura", "Docencia"],
        },
        {
          id: "zup",
          role: "Técnico de Soporte e Infraestructura",
          company: "Zup Internet Server",
          period: "Dic 1999 – Mar 2002",
          location: "Catanduva, SP · Presencial",
          type: "Tiempo completo",
          featured: false,
          summary:
            "Inicio profesional en proveedor de internet con soporte técnico e instalación de redes Wi-Fi.",
          highlights: [
            "Atención remota y presencial, configuración de módems/aplicaciones web y mantenimiento de redes Wi-Fi.",
          ],
          skills: ["Redes Wi-Fi", "Soporte Técnico", "Telecomunicaciones"],
        },
      ],
    },
    skills: {
      eyebrow: "Arsenal Técnico y Ejecutivo",
      title: "Competencias, formación y certificaciones",
      subtitle:
        "Visión estratégica respaldada por profunda experiencia práctica en ingeniería, infraestructura y seguridad.",
      groups: [
        {
          title: "Gobernanza, Gestión y Estrategia",
          items: [
            "Gestión de Contratos (Público y Privado)",
            "Gobernanza de TI y BPO",
            "KPIs, SLAs y OKRs",
            "ITIL 4 Foundation",
            "Agile, Scrum y Kanban",
            "Investigación y Desarrollo (I+D)",
            "Customer Experience (CX)",
            "Levantamiento de Requisitos",
          ],
        },
        {
          title: "IA, Automatización y Transformación Digital",
          items: [
            "Integración de IA y LLMs",
            "Automatización de Procesos",
            "Design Thinking",
            "Modelado de Servicios por Resultado",
            "Transformación Digital",
            "GitHub Copilot y Agentes de IA",
            "Hojas de Ruta de Innovación",
          ],
        },
        {
          title: "Ingeniería de Software y Datos",
          items: [
            "PHP (Verificado en LinkedIn)",
            "Python",
            "JavaScript / HTML / CSS",
            "API REST y Arquitectura MVC",
            "SQL · MySQL · MS-SQL Server",
            "MongoDB / NoSQL",
            "ERP a Medida",
            "Git y Documentación Técnica",
          ],
        },
        {
          title: "Infraestructura, Redes y Seguridad",
          items: [
            "Gestión de Infraestructura N1–N3",
            "Seguridad de la Información y Riesgos",
            "Mikrotik y Administración de Redes",
            "VPN y PABX IP",
            "Linux y Windows Server",
            "Office 365",
            "CCTV / HCSA (Hikvision)",
          ],
        },
      ],
      educationTitle: "Formación Académica",
      certificationsTitle: "Licencias y Certificaciones",
      coursesTitle: "Cursos Ejecutivos",
      education: [
        {
          institution: "UNIP – Universidade Paulista",
          degree: "Tecnólogo en Gestión de Tecnología de la Información",
          period: "2019 – 2021",
        },
        {
          institution: "ETEC – Escuela Técnica Estatal de São Paulo",
          degree: "Técnico en Procesamiento de Datos",
          period: "1999 – 2000",
        },
      ],
      certifications: [
        {
          title: "Tech Business",
          issuer: "FIAP",
          date: "Feb 2025",
          credential: "ID 4d10b89f-b84a-43fb-bbaf-7187b1a6dd86",
        },
        {
          title: "Hikvision Certified Security Associate (HCSA)",
          issuer: "Hikvision",
          date: "Abr 2020",
          credential: "ID HCSA-042018-0055-03-5285",
        },
      ],
      courses: [
        "ITIL 4 Foundation",
        "Agile Scrum Product Owner",
        "Transformación Digital Foundation",
        "Design Thinking",
        "Customer Experience",
        "Innovación como Elección Estratégica",
      ],
    },
    volunteering: {
      eyebrow: "Liderazgo con Propósito",
      title: "Voluntariado e impacto comunitario",
      subtitle:
        "El liderazgo que ejerzo en las empresas nace de los mismos valores que practico hace más de una década en proyectos comunitarios y mentoría.",
      items: [
        {
          role: "Líder e Instructor de Grupo de Hombres",
          period: "2024",
          description:
            "Actué como instructor en el curso \"Cada Hombre un Guerrero\" (Editorial RTM), guiando encuentros sobre liderazgo familiar, integridad, propósito y mentoría práctica.",
        },
        {
          role: "Líder y Consejero de Jóvenes, Adolescentes y Niños",
          period: "2011 – 2023",
          description:
            "Durante 12 años lideré grupos comunitarios desarrollando comunicación adaptada a distintas edades, gestión de grupos, enseñanza y organización de acciones sociales.",
        },
      ],
    },
    recommendations: {
      eyebrow: "Prueba Social y Referencias",
      title: "Recomendaciones profesionales",
      subtitle:
        "Testimonios reales de ejecutivos, gerentes y colegas en proyectos estratégicos.",
      officialBadge: "Carta de Recomendación Oficial · Central IT · Nov 2024",
      viewLinkedin: "Ver perfil en LinkedIn",
      featuredLetter: {
        id: "rodrigo-lemos",
        name: "Rodrigo de Matos Silva Lemos",
        role: "Superintendente de Operaciones · Central IT",
        date: "22 de noviembre de 2024",
        isOfficialLetter: true,
        quote:
          "Durante su etapa en Central IT, Rafhael demostró ser un profesional excepcional, responsable de los contratos en el Hospital Universitario Júlio Müller, SEFAZ-MT y DETRAN-MT. Su capacidad para desarrollar personas, orquestar proyectos de TI y participar en resoluciones estratégicas fue sobresaliente y generó mejoras significativas. Lo recomiendo sin reservas.",
        privacyNote:
          "Carta oficial membretada y firmada disponible bajo solicitud en procesos de selección o reuniones comerciales (datos personales protegidos por buenas prácticas de privacidad).",
      },
      items: [
        {
          id: "alessandra",
          name: "Alessandra Oliveira",
          role: "Senior Account Executive - Commercial · Genesys",
          date: "Oct 2024",
          linkedin:
            "https://www.linkedin.com/in/alessandra-de-oliveira-silva-rocha-b2b85743/",
          quote:
            "Recomiendo plenamente su trabajo en gestión de personas y proyectos TIC. Con profundo conocimiento técnico y una capacidad incomparable en gestión de contratos, siempre se enfocó en resultados y resolución de problemas complejos.",
        },
        {
          id: "mauricio",
          name: "Maurício Cauville",
          role: "Strategic Partnerships | Complex Sales | Business Developer",
          date: "Dic 2024",
          linkedin:
            "https://www.linkedin.com/in/maur%C3%ADcio-cauville-294656/",
          quote:
            "Trabajé con Rafhael en proyectos de innovación y transformación digital, donde destacó por su excelente alineación técnica y comercial con el cliente. Profesional orientado a resultados, salud financiera y cumplimiento de plazos.",
        },
        {
          id: "samara",
          name: "Samara Barros",
          role: "Gestión de Proyectos de TI | Scrum Master & Agile Delivery Lead",
          date: "Dic 2024",
          linkedin: "https://www.linkedin.com/in/samaradac-barros/",
          quote:
            "Trabajar con Rafhael en proyectos de DETRAN/MT y SEFAZ/MT fue muy enriquecedor. Su liderazgo marcó la diferencia por su responsabilidad, organización y comunicación clara, cultivando respeto y colaboración.",
        },
        {
          id: "livia",
          name: "Lívia Roberta Silva Ferreira",
          role: "Customer Success | Gerente de Contratos e Infraestructura | ITIL 4 | Scrum",
          date: "Oct 2024",
          linkedin:
            "https://www.linkedin.com/in/liviarobertasilvaferreira/",
          quote:
            "En Central IT, Rafhael destacó por su solidez técnica y su habilidad para liderar equipos y gestionar proyectos complejos. Su capacidad de optimizar procesos trajo mejoras concretas en un ambiente productivo e inspirador.",
        },
      ],
    },
    contact: {
      eyebrow: "Conversemos",
      title: "¿Listos para generar resultados juntos?",
      subtitle:
        "Disponible para conversar sobre liderazgo de TI, consultoría en gobernanza y procesos, proyectos de automatización con IA o capacitaciones.",
      availability: "Abierto a conexiones estratégicas, consultoría y proyectos",
      emailLabel: "Correo electrónico",
      whatsappLabel: "Teléfono / WhatsApp",
      linkedinLabel: "LinkedIn",
      locationLabel: "Ubicación",
      locationValue: "São José do Rio Preto / Catanduva, SP, Brasil · Remoto y Presencial",
      whatsappAction: "Escribir por WhatsApp",
      emailAction: "Enviar correo",
    },
    footer: {
      tagline:
        "Procesos estructurados, liderazgo humano y tecnología orientada a resultados.",
      rights: "Todos los derechos reservados.",
      backToTop: "Volver arriba",
    },
    cvPage: {
      backToPortfolio: "Volver al Portafolio",
      printButton: "Guardar como PDF / Imprimir",
      summaryTitle: "Resumen Ejecutivo",
      experienceTitle: "Experiencia Profesional",
      casesTitle: "Principales Logros y Proyectos",
      skillsTitle: "Competencias Clave",
      educationTitle: "Formación Académica",
      certificationsTitle: "Certificaciones y Cursos",
      volunteeringTitle: "Liderazgo y Voluntariado",
      referencesNote:
        "Carta de recomendación oficial (Central IT) y referencias ejecutivas disponibles bajo solicitud.",
    },
  },
};
