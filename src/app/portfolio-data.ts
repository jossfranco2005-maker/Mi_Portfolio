export interface TimelineItem {
  stage: 'BRONZE' | 'SILVER' | 'GOLD';
  date: string;
  title: string;
  place: string;
  detail: string;
  link?: string;
}

export interface Project {
  tag: string;
  title: string;
  detail: string;
  stack: string[];
  link?: string;
  githubLink?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Publication {
  venue: string;
  status: string;
  title: string;
  detail: string;
  link?: string;
}

export interface Certification {
  title: string;
  place: string;
  date: string;
}

export const TIMELINE: TimelineItem[] = [
  {
    stage: 'GOLD',
    date: 'may. 2026 — actualidad',
    title: 'Junior Software Developer',
    place: 'BEESMARTEC LLC · Remoto — Florida, EE. UU.',
    detail:
      'Desarrollo de software y automatización de procesos de negocio para proyectos internos de clientes nacionales e internacionales, como contratista independiente.'
  },
  {
    stage: 'GOLD',
    date: 'abr. 2025 — actualidad',
    title: 'Desarrolladora de Software',
    place: 'UTMACH · Colectivo de Vinculación — Machala (híbrido)',
    detail:
      'Desarrollo (fase 3) de una aplicación móvil con botón de pánico y geolocalización, e implementación de un dashboard web para el monitoreo y atención de alertas del Movimiento de Mujeres de El Oro (MMO).'
  },
  {
    stage: 'SILVER',
    date: 'nov. 2025',
    title: 'Becaria y ponente · PHAWAI + TARECDA 2025',
    place: 'International Workshop on AI Research, UCSP — Arequipa, Perú',
    detail: 'Presentación de UrbanSafe ante una audiencia académica internacional.',
    link: 'https://www.phawai.org/phawai-tarecda-25/p-t-25-recap'
  },
  {
    stage: 'SILVER',
    date: 'nov. 2024 — ago. 2025',
    title: 'Practicante en Investigación Aplicada',
    place: 'UTMACH · Grupo de Investigación T.I. — Remoto',
    detail:
      'Revisión bibliográfica, redacción y validación de artículos científicos. Coautoría de un artículo sobre sesgos en software basado en IA (ISRTIC, 2025) y de un libro sobre delimitación automática de cuencas hidrográficas con herramientas SIG (INUDI Perú, 2026).'
  },
  {
    stage: 'BRONZE',
    date: 'jul. 2024',
    title: '1.er lugar · UTMach Project Challenge 2024',
    place: 'UTMACH — Machala, Ecuador',
    detail: 'Sistema inteligente de control de aulas universitarias.'
  }
];

export const PROJECTS: Project[] = [
  {
    tag: 'Inteligencia Artificial Conversacional',
    title: 'Kintu Finance AI',
    detail:
      'Asistente financiero desarrollado en Agentic Scale – Ecuador Tech Week 2026. Registra transacciones por lenguaje natural, gestiona presupuestos y genera análisis conversacionales. Arquitectura de AI Agents con guardrails, validación con Zod e integración Web + Telegram.',
    stack: ['React', 'TanStack Start', 'TypeScript', 'Supabase', 'Groq', 'Llama 3.3', 'Vercel AI SDK', 'Telegram Bot'],
    link: 'https://kintuai-psi.vercel.app/chat',
    githubLink: 'https://github.com/jossfranco2005-maker/Kintu-main'
  },
  {
    tag: 'Visión por computadora',
    title: 'Detección de especies marinas con YOLOv8',
    detail:
      'Estudio comparativo de YOLOv8n/s/m sobre imágenes submarinas (MarineDataset_v5, 6.853 imágenes, GPU Tesla T4). YOLOv8s obtuvo el mejor balance entre rendimiento y eficiencia: Precisión 0.747, Recall 0.759, mAP@0.5 0.805.',
    stack: ['YOLOv8', 'TensorFlow', 'Python'],
    githubLink: 'https://github.com/JoselynFrancoA/DL_Proyecto_FrancoJoselyn_DeteccionObjetos'
  },
  {
    tag: 'Análisis de datos',
    title: 'Panorama del Desempleo en Ecuador',
    detail:
      'Dashboard publicado en Tableau Public que cruza datos del INEC con políticas económicas y eventos históricos. Vinculado a la publicación indexada en Revista Espacios.',
    stack: ['Tableau Public', 'INEC', 'Análisis socioeconómico'],
    link: 'https://public.tableau.com/app/profile/joselyn.franco/viz/PANORAMADELDESEMPLEOENECUADOR/D-S1'
  },
  {
    tag: 'Investigación · Movilidad segura',
    title: 'UrbanSafe',
    detail:
      'Plataforma predictiva de seguridad urbana para Ecuador y Perú (2018–2024, datos oficiales de ministerios). Integra predicción de accidentes, estimación de riesgo delictivo, detección de zonas críticas y ruteo que minimiza peligrosidad. Presentado en PHAWAI + TARECDA 2025.',
    stack: ['XGBoost', 'Random Forest', 'DBSCAN', 'OSMnx']
  },
  {
    tag: 'Impacto social',
    title: 'Sistema de alerta para víctimas de violencia · MMO',
    detail:
      'Aplicación móvil con botón de pánico y geolocalización, más un dashboard de monitoreo de alertas en tiempo real, para mujeres afectadas por violencia de género en la provincia de El Oro.',
    stack: ['Angular', 'Ionic', 'Geolocalización', 'Dashboard web']
  }
];

export const SKILLS: SkillGroup[] = [
  {
    label: 'Inteligencia Artificial',
    items: [
      'AI Agents',
      'Machine Learning',
      'LLMs',
      'Computer Vision',
      'Natural Language Processing',
      'TensorFlow',
      'scikit-learn',
      'YOLOv8',
      'XGBoost',
      'Random Forest'
    ]
  },
  {
    label: 'Desarrollo Web & Móvil',
    items: [
      'React',
      'TanStack Start',
      'Angular',
      'Ionic',
      'Node.js',
      'Tailwind CSS',
      'TypeScript'
    ]
  },
  {
    label: 'Backend & IA Generativa',
    items: [
      'Supabase',
      'PostgreSQL',
      'Groq',
      'Vercel AI SDK',
      'Zod',
      'Telegram Bot API'
    ]
  },
  {
    label: 'Bases de Datos',
    items: [
      'PostgreSQL',
      'SQL Server',
      'MySQL',
      'Oracle',
      'MongoDB'
    ]
  },
  {
    label: 'Análisis de Datos',
    items: [
      'Power BI',
      'Tableau',
      'OSMnx'
    ]
  },
  {
    label: 'Lenguajes',
    items: [
      'Python',
      'TypeScript',
      'Java',
      'C#',
      'PHP'
    ]
  },
  {
    label: 'Herramientas',
    items: [
      'Git',
      'GitHub',
      'ProcessMaker (BPMN)'
    ]
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    venue: 'Informática y Sistemas (ISRTIC)',
    status: 'Artículo · 2025',
    title: 'Impacto de los sesgos en software informático basado en Inteligencia Artificial',
    detail: 'Coautoría sobre sesgos algorítmicos en sistemas de IA.',
    link: 'https://revistas.utm.edu.ec/index.php/Informaticaysistemas/article/view/7406'
  },
  {
    venue: 'Revista Espacios',
    status: 'Artículo · 2025',
    title: 'Análisis del desempleo en Ecuador: Impacto de políticas económicas y eventos históricos',
    detail: 'Análisis socioeconómico vinculado al dashboard de Panorama del Desempleo.',
    link: 'https://www.revistaespacios.com/a25v46n05/a25v46n05p36.pdf'
  },
  {
    venue: 'INUDI Perú',
    status: 'Libro · 2026',
    title: 'Aplicación de herramientas basadas en SIG para la delimitación automática de cuencas hidrográficas',
    detail: 'Coautoría de libro técnico sobre herramientas SIG.',
    link: 'https://editorial.inudi.edu.pe/index.php/editorialinudi/catalog/book/184'
  },
  {
    venue: 'EDULEARN Revista Multidisciplinar',
    status: 'Artículo · 2026',
    title: 'Buenas prácticas de seguridad para redes empresariales: VLANs, ACLs y Router-on-a-Stick',
    detail: 'Recomendaciones técnicas de seguridad de redes empresariales.',
    link: 'https://revista.edulearn.ec/index.php/edulearn/en/article/view/10'
  }
];

export const CERTIFICATIONS: Certification[] = [
  { title: 'Escuela de Verano de Aprendizaje Automático', place: 'PUCE', date: 'oct. 2024' },
  { title: 'Azure AI Fundamentals', place: 'Microsoft Learn Student Ambassadors', date: 'may. 2024' },
  { title: 'Introduction to BPMN', place: 'ProcessMaker · Credencial Credly', date: '2026' }
];