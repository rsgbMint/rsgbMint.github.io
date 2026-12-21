// ─────────────────────────────────────────────────────────────
//  Configuración del portafolio. Tus datos personales viven aquí.
//  Proyectos, apuntes, productos, publicaciones y reconocimientos
//  se editan en src/content/ y src/data/ (ver README.md).
// ─────────────────────────────────────────────────────────────

export const SITE = {
  url: 'https://rsgbmint.github.io',
  title: 'Roly S. Gutierrez Benito — Portafolio',
  description:
    'Portafolio de Roly S. Gutierrez Benito (@rsgb24), fundador y CEO de FPGAeduDesign: diseño digital con FPGA, redes neuronales y procesamiento de imágenes en hardware, herramientas open source y placas de desarrollo.',
  lang: 'es',
  brand: { pre: 'portafolio de', name: 's4ndro' },
  revision: '2026-12',
};

export const PROFILE = {
  name: 'Roly S. Gutierrez Benito',
  citation: 'R. S. Gutierrez Benito',
  handle: 'rsgb24',
  kicker: 'Bachiller en Ing. Electrónica · Diseño digital con FPGA',
  tagline: 'Diseño hardware digital, fabrico placas y enseño a hacerlo.',
  roles: ['Fundador y CEO de FPGAeduDesign', 'Investigador · LIECAR-UNSAAC', 'Docente'],
  location: 'Cusco, Perú',
  available: true,
  photoCaption: 'Fig. 1 — taller SPI, 2025',
  email: '182967@unsaac.edu.pe',
};

/**
 * Redes sociales (verificadas). El orden define los pines del chip, numerados como un DIP real:
 * la primera mitad va a la izquierda (de arriba hacia abajo) y la segunda a la derecha (de abajo hacia arriba).
 * Si el número es impar, el último pin queda como N.C. (no conectado).
 */
export const SOCIAL: { id: IconName; label: string; url: string }[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/rsgbMint' },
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
  github: 'https://github.com/FPGAeduDesign',
};

export const ABOUT = {
  paragraphs: [
    'Bachiller en Ingeniería Electrónica por la UNSAAC. Trabajo con FPGAs desde 2022: diseño <mark>hardware digital</mark> para redes neuronales y procesamiento de imágenes en tiempo real.',
    'Uso sobre todo FPGAs de <b>Gowin</b> y <b>Lattice</b> con herramientas <mark>open source</mark>. Como fundador y CEO de FPGAeduDesign diseño placas de desarrollo, desarrollo herramientas para el flujo abierto y enseño VHDL y Verilog.',
  ],
  featuresNote: 'open source, siempre que se pueda',
  // Se permite HTML sencillo (<b>, <span class="stamp">)
  features: [
    'Diseño RTL en VHDL, Verilog y SystemVerilog',
    'Redes neuronales en FPGA: MLP, BNN y CNN en punto fijo',
    'FPGAs <b>Gowin</b> y <b>Lattice</b> <span class="stamp">OPEN SOURCE</span>',
    'Síntesis y P&amp;R abiertos: Yosys · nextpnr · Apicula',
    'Simulación con GHDL, Icarus Verilog y Verilator',
    'Diseño de placas FPGA propias (Kallpax · Explorer)',
    'También Vivado y Quartus cuando el proyecto lo pide',
    'Video en tiempo real: cámara DVP, HDMI, PSRAM',
  ],
};

// Trayectoria (aparece en el CV).
export const TIMELINE = [
  { period: 'ago. 2024 — hoy', title: 'Fundador y CEO', org: 'FPGAeduDesign', text: 'Placas de desarrollo FPGA propias, herramientas para el flujo open source, cursos de VHDL y Verilog.' },
  { period: 'en curso', title: 'Investigador', org: 'LIECAR, UNSAAC', text: 'Clasificadores neuronales pixel-síncronos en FPGA para agricultura de precisión.' },
  { period: 'ago. 2023 — feb. 2024', title: 'Procesamiento de imágenes en FPGA', org: 'CIRCAE, UNSAAC', text: 'Preprocesamiento de imágenes y detección de color en una FPGA de bajo costo.' },
  { period: 'grado', title: 'Bachiller en Ingeniería Electrónica', org: 'Universidad Nacional de San Antonio Abad del Cusco', text: '' },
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
