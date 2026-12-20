// ─────────────────────────────────────────────────────────────
//  Configuración del portafolio. Tus datos personales viven aquí.
//  Proyectos, apuntes, productos, publicaciones y reconocimientos
//  se editan en src/content/ y src/data/ (ver README.md).
// ─────────────────────────────────────────────────────────────

export const SITE = {
  url: 'https://s4ndrow.github.io',
  title: 'Roly S. Gutierrez Benito — Portafolio',
  description:
    'Portafolio de Roly S. Gutierrez Benito (@rsgb24): diseño digital con FPGA Gowin y Lattice, herramientas open source, placas de desarrollo y docencia.',
  lang: 'es',
  brand: { pre: 'portafolio de', name: 's4ndro' },
  revision: '2026-12',
};

export const PROFILE = {
  name: 'Roly S. Gutierrez Benito',
  citation: 'R. S. Gutierrez Benito',
  handle: 'rsgb24',
  kicker: 'Ingeniero electrónico · Diseño digital con FPGA',
  tagline: 'Diseño hardware digital, fabrico placas y enseño a hacerlo.',
  roles: ['Docente', 'Fundador de FPGAeduDesign', 'UNSAAC'],
  location: 'Cusco, Perú',
  available: true,
  photoCaption: 'Fig. 1 — taller SPI, 2025',
  // TODO: confirma tu correo de contacto
  email: '182967@unsaac.edu.pe',
};

/**
 * Redes sociales (verificadas). El orden define los pines del chip, numerados como un DIP real:
 * la primera mitad va a la izquierda (de arriba hacia abajo) y la segunda a la derecha (de abajo hacia arriba).
 * Si el número es impar, el último pin queda como N.C. (no conectado).
 */
export const SOCIAL: { id: IconName; label: string; url: string }[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/rsgb24' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rsgb24' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@rsgb24' },
  { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@rsgb24' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/rsgb24' },
  { id: 'email', label: 'Correo', url: `mailto:${PROFILE.email}` },
  { id: 'cv', label: 'CV', url: '/cv/' },
];

export const COMPANY = {
  name: 'FPGAeduDesign',
  url: 'https://www.fpgaedudesign.com',
  boardsUrl: 'https://www.fpgaedudesign.com/#placas',
};

export const ABOUT = {
  paragraphs: [
    'Ingeniero electrónico por la UNSAAC. Diseño <mark>hardware digital sobre FPGA</mark>, desde lógica combinacional hasta procesamiento de imágenes en tiempo real.',
    'Trabajo sobre todo con FPGAs de <b>Gowin</b> y <b>Lattice</b> usando herramientas <mark>open source</mark>. En FPGAeduDesign diseño placas de desarrollo propias y enseño VHDL y Verilog.',
  ],
  featuresNote: 'open source, siempre que se pueda',
  // Se permite HTML sencillo (<b>, <span class="stamp">)
  features: [
    'Diseño RTL en VHDL y Verilog',
    'FPGAs <b>Gowin</b> y <b>Lattice</b> <span class="stamp">OPEN SOURCE</span>',
    'Síntesis y P&amp;R abiertos: Yosys · nextpnr · Apicula',
    'Simulación con GHDL, VUnit y GTKWave',
    'Diseño de placas FPGA propias (Kallpax · Explorer)',
    'También Vivado y Quartus cuando el proyecto lo pide',
    'Procesamiento de imágenes en hardware · docencia',
  ],
};

// Trayectoria (aparece en el CV). TODO: corrige las fechas.
export const TIMELINE = [
  { period: '2024 — hoy', title: 'Fundador', org: 'FPGAeduDesign', text: 'Placas de desarrollo FPGA propias, cursos de VHDL y Verilog, talleres.' },
  { period: '2018 — 2024', title: 'Ingeniería Electrónica', org: 'Universidad Nacional de San Antonio Abad del Cusco', text: 'Sistemas digitales, microprocesadores, sistemas embebidos.' },
];

export const NAV = [
  { href: '/', label: 'Inicio' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/productos/', label: 'Productos' },
  { href: '/publicaciones/', label: 'Publicaciones' },
  { href: '/reconocimientos/', label: 'Reconocimientos' },
  { href: '/apuntes/', label: 'Apuntes' },
  { href: '/cv/', label: 'CV' },
];

export const LEVELS = { basico: 1, intermedio: 2, avanzado: 3 } as const;
export const LEVEL_LABEL = { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' } as const;
export type Level = keyof typeof LEVELS;

export type IconName = 'github' | 'linkedin' | 'youtube' | 'tiktok' | 'instagram' | 'email' | 'cv' | 'x' | 'orcid';
