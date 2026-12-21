// ─────────────────────────────────────────────────────────────
//  Idiomas del sitio. Español en la raíz (/), inglés en /en/.
//  Aquí están los textos fijos de la interfaz; tus datos están en config.ts.
// ─────────────────────────────────────────────────────────────
import type { Tr } from './config';

export type Lang = 'es' | 'en';
export const LANGS: Lang[] = ['es', 'en'];
export const LOCALE: Record<Lang, string> = { es: 'es-PE', en: 'en-US' };

/** Rutas para getStaticPaths: la raíz (español) y /en. */
export const langPaths = () => [{ params: { lang: undefined } }, { params: { lang: 'en' } }];

export const langOf = (param: string | undefined): Lang => (param === 'en' ? 'en' : 'es');

/** Ruta en el idioma pedido a partir de la ruta en español: url('en', '/cv/') → '/en/cv/'. */
export const url = (lang: Lang, path: string) => (lang === 'en' ? `/en${path}` : path);

/** La misma página en el otro idioma. */
export function switchPath(pathname: string): { lang: Lang; href: string } {
  if (pathname === '/en' || pathname.startsWith('/en/')) return { lang: 'es', href: pathname.replace(/^\/en/, '') || '/' };
  return { lang: 'en', href: `/en${pathname}` };
}

/** Elige el texto del idioma; acepta textos simples (iguales en ambos idiomas). */
export const pick = <T>(v: T | Tr<T>, lang: Lang): T =>
  v && typeof v === 'object' && 'es' in (v as object) && 'en' in (v as object) ? (v as Tr<T>)[lang] : (v as T);

export const formatDate = (d: Date, lang: Lang) =>
  d.toLocaleDateString(LOCALE[lang], { year: 'numeric', month: 'long', timeZone: 'UTC' });

const es = {
  sheet: 'Hoja de datos · rev.',
  available: 'Disponible para proyectos',
  mainNav: 'Principal',
  switchTo: 'English',
  switchShort: 'EN',
  footTitle: 'Título',
  footDrawn: 'Dibujó',
  footSheet: 'Hoja',
  footRev: 'Rev.',
  portfolio: 'Portafolio',
  section: 'Sección',

  overview: 'Descripción general',
  features: 'Características',
  seeProjects: 'Ver proyectos →',
  seeCv: 'Ver CV',
  selectedProjects: 'Proyectos seleccionados',
  hardestOnes: 'los que más me costaron',
  allM: 'todos →',
  allF: 'todas →',
  recentNotes: 'Apuntes recientes',
  fromScratch: 'para aprender desde cero',
  madeInCusco: 'hechas en Cusco',
  findMe: 'así me encuentras en mis redes',
  community: 'Docencia y comunidad',
  communityNote: 'enseñar también es diseñar',
  pinout: 'diagrama de pines',
  notConnected: 'sin conectar',

  ref: 'Ref.',
  project: 'Proyecto',
  projects: 'Proyectos',
  level: 'Nivel',
  year: 'Año',
  draft: 'BORRADOR',
  note: 'Apunte',
  notes: 'Apuntes',
  topic: 'Tema',
  onlySpanish: 'en español',
  productsCaption: 'Productos — placas',
  seeOn: 'ver en',
  model: 'Modelo',
  peripherals: 'Periféricos destacados',
  peripheralsShort: 'Periféricos',
  publications: 'Publicaciones',
  titleAuthors: 'Título y autores',
  venue: 'Publicado en',
  venueShort: 'En',
  type: 'Tipo',
  links: 'Enlaces',
  awardsCaption: 'Reconocimientos y financiamiento',
  award: 'Distinción',
  grantedBy: 'Otorgado por',
  result: 'Resultado',
  seeProject: '→ ver proyecto',

  specSheet: 'Ficha técnica',
  contents: 'Contenido',
  figure0: 'Figura 0',
  more: 'Más',
  organization: 'Organización',
  role: 'Rol',
  topics: 'Temas',
  code: 'Código',
  repository: 'Repositorio',
  demo: 'Demo',
  seeDemo: 'Ver demo',
  tools: 'Herramientas',
  fallbackNote: '',

  projectsDesc: 'Proyectos de diseño digital con FPGA: problema, arquitectura, implementación y resultados.',
  projectsIntro: 'Trabajos completos contados como caso: el problema, la arquitectura, la implementación en FPGA y los resultados.',
  filter: 'Filtrar:',
  filterAria: 'Filtrar por nivel',
  all: 'Todos',
  projectIndex: 'Índice de proyectos',
  noLevel: 'No hay proyectos en este nivel todavía.',
  onTheBench: 'en el banco de pruebas…',
  documenting: 'Estoy documentando mis proyectos. Mientras tanto, revisa los',

  notesDesc: 'Tutoriales cortos de diseño digital: circuitos combinacionales, secuenciales y técnicas básicas en VHDL y Verilog.',
  notesIntro: 'Notas y tutoriales cortos de diseño digital, con teoría, código HDL y simulación.',
  notesMore: '¿Quieres aprender en orden y con placa? Mira los cursos de',
  notesIndex: 'Índice de apuntes',
  notesSoon: 'Pronto habrá apuntes aquí.',
  notesLangNote: '',

  products: 'Productos',
  productsIntro: (c: string) => `Placas de desarrollo FPGA que diseñé para ${c}, pensadas para aprender diseño digital con herramientas abiertas.`,
  productsDesc: (c: string) => `Placas de desarrollo FPGA diseñadas en Cusco para ${c}.`,
  productsFoot: 'Precios, disponibilidad y detalles de cada placa en',

  pubsDesc: 'Artículos, ponencias y tesis sobre diseño digital con FPGA.',
  pubsIntro: 'Artículos en revistas, ponencias en congresos y tesis.',
  inProgress: 'en preparación…',
  pubsSoon: 'Pronto encontrarás aquí mis artículos y ponencias.',

  awards: 'Reconocimientos',
  awardsDesc: 'Concursos ganados, fondos concursables y becas.',
  awardsIntro: 'Concursos ganados, proyectos financiados, becas y menciones.',
  awardsSoon: 'Pronto encontrarás aquí concursos, fondos y premios.',

  cvTitle: 'Currículum',
  cvNote: 'también en papel',
  cvDesc: (n: string) => `Currículum de ${n}.`,
  cvPdf: 'CV en inglés (PDF)',
  print: 'Imprimir esta página',
  profile: 'Perfil',
  skills: 'Competencias',
  experience: 'Trayectoria',
};

type Dict = { [K in keyof typeof es]: (typeof es)[K] extends (...a: infer A) => string ? (...a: A) => string : string };

const en: Dict = {
  sheet: 'Datasheet · rev.',
  available: 'Available for projects',
  mainNav: 'Main',
  switchTo: 'Español',
  switchShort: 'ES',
  footTitle: 'Title',
  footDrawn: 'Drawn by',
  footSheet: 'Sheet',
  footRev: 'Rev.',
  portfolio: 'Portfolio',
  section: 'Section',

  overview: 'Overview',
  features: 'Features',
  seeProjects: 'See projects →',
  seeCv: 'View CV',
  selectedProjects: 'Selected projects',
  hardestOnes: 'the hardest ones',
  allM: 'all →',
  allF: 'all →',
  recentNotes: 'Recent notes',
  fromScratch: 'learn from scratch',
  madeInCusco: 'made in Cusco',
  findMe: 'find me on social media',
  community: 'Teaching & community',
  communityNote: 'teaching is design too',
  pinout: 'pinout',
  notConnected: 'not connected',

  ref: 'Ref.',
  project: 'Project',
  projects: 'Projects',
  level: 'Level',
  year: 'Year',
  draft: 'DRAFT',
  note: 'Note',
  notes: 'Notes',
  topic: 'Topic',
  onlySpanish: 'in Spanish',
  productsCaption: 'Products — boards by',
  seeOn: 'see on',
  model: 'Model',
  peripherals: 'Key peripherals',
  peripheralsShort: 'Peripherals',
  publications: 'Publications',
  titleAuthors: 'Title and authors',
  venue: 'Venue',
  venueShort: 'In',
  type: 'Type',
  links: 'Links',
  awardsCaption: 'Awards and funding',
  award: 'Award',
  grantedBy: 'Granted by',
  result: 'Result',
  seeProject: '→ see project',

  specSheet: 'Spec sheet',
  contents: 'Contents',
  figure0: 'Figure 0',
  more: 'More',
  organization: 'Organization',
  role: 'Role',
  topics: 'Topics',
  code: 'Code',
  repository: 'Repository',
  demo: 'Demo',
  seeDemo: 'View demo',
  tools: 'Tools',
  fallbackNote: 'This page is only available in Spanish for now.',

  projectsDesc: 'FPGA digital design projects: problem, architecture, implementation and results.',
  projectsIntro: 'Complete works told as case studies: the problem, the architecture, the FPGA implementation and the results.',
  filter: 'Filter:',
  filterAria: 'Filter by level',
  all: 'All',
  projectIndex: 'Project index',
  noLevel: 'No projects at this level yet.',
  onTheBench: 'on the test bench…',
  documenting: 'I am documenting my projects. Meanwhile, have a look at the',

  notesDesc: 'Short digital design tutorials: combinational and sequential circuits and basic techniques in VHDL and Verilog.',
  notesIntro: 'Short notes and tutorials on digital design, with theory, HDL code and simulation.',
  notesMore: 'Want to learn step by step with a board? See the courses at',
  notesIndex: 'Notes index',
  notesSoon: 'Notes coming soon.',
  notesLangNote: 'These tutorials are written in Spanish for students in Latin America.',

  products: 'Products',
  productsIntro: (c: string) => `FPGA development boards I designed for ${c}, made for learning digital design with open tools.`,
  productsDesc: (c: string) => `FPGA development boards designed in Cusco, Peru, for ${c}.`,
  productsFoot: 'Prices, availability and details of each board at',

  pubsDesc: 'Journal articles, conference papers and theses on FPGA digital design.',
  pubsIntro: 'Journal articles, conference papers and theses.',
  inProgress: 'in progress…',
  pubsSoon: 'My articles and talks will be listed here soon.',

  awards: 'Awards',
  awardsDesc: 'Competitions won, research grants and scholarships.',
  awardsIntro: 'Competitions won, funded projects, scholarships and honours.',
  awardsSoon: 'Competitions, grants and awards will be listed here soon.',

  cvTitle: 'Résumé',
  cvNote: 'also on paper',
  cvDesc: (n: string) => `Résumé of ${n}.`,
  cvPdf: 'Download CV (PDF)',
  print: 'Print this page',
  profile: 'Profile',
  skills: 'Skills',
  experience: 'Experience',
};

const UI = { es, en } as const;
export const t = (lang: Lang) => UI[lang] as Dict;

/** Etiquetas de los datos en YAML (tipo de publicación, estado, nivel de placa…). */
const VALUES: Record<string, string> = {
  'artículo': 'article',
  congreso: 'conference',
  tesis: 'thesis',
  'póster': 'poster',
  otro: 'other',
  premio: 'award',
  financiamiento: 'funding',
  beca: 'scholarship',
  'mención': 'honourable mention',
  'en revisión': 'under review',
  aceptado: 'accepted',
  inicial: 'Beginner',
  intermedio: 'Intermediate',
  avanzado: 'Advanced',
};

/** Traduce un valor de los datos al inglés (conserva mayúsculas si el original las tenía). */
export function tv(value: string, lang: Lang): string {
  if (lang === 'es') return value;
  const hit = VALUES[value.toLowerCase()];
  if (!hit) return value;
  return value === value.toUpperCase() ? hit.toUpperCase() : hit;
}
