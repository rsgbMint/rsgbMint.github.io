// ─────────────────────────────────────────────────────────────
//  Configuración del portafolio. Tus datos personales viven aquí.
//  Los textos que cambian según el idioma van como { es: '…', en: '…' }.
//  Proyectos, apuntes, productos, publicaciones y reconocimientos
//  se editan en src/content/ y src/data/ (ver README.md).
//  Los textos fijos de la interfaz (botones, tablas…) están en src/i18n.ts.
// ─────────────────────────────────────────────────────────────

/** Texto en los dos idiomas del sitio. */
export type Tr<T = string> = { es: T; en: T };

export const SITE = {
  url: 'https://rsgbmint.github.io',
  title: { es: 'Roly S. Gutierrez Benito — Portafolio', en: 'Roly S. Gutierrez Benito — Portfolio' },
  description: {
    es: 'Portafolio de Roly S. Gutierrez Benito (@rsgb24), fundador y CEO de FPGAeduDesign: diseño digital con FPGA, redes neuronales y procesamiento de imágenes en hardware, herramientas open source y placas de desarrollo.',
    en: 'Portfolio of Roly S. Gutierrez Benito (@rsgb24), founder and CEO of FPGAeduDesign: FPGA digital design, neural networks and image processing in hardware, open-source tooling and development boards.',
  },
  brand: { pre: { es: 'portafolio de', en: 'portfolio of' }, name: 's4ndro' },
  revision: '2026-12',
};

export const PROFILE = {
  name: 'Roly S. Gutierrez Benito',
  citation: 'R. S. Gutierrez Benito',
  handle: 'rsgb24',
  kicker: { es: 'Bachiller en Ing. Electrónica · FPGA y sistemas embebidos', en: 'B.Sc. in Electronic Engineering · FPGA & embedded systems' },
  tagline: { es: 'Diseño hardware digital, fabrico placas y enseño a hacerlo.', en: 'I design digital hardware, build boards and teach how to do it.' },
  roles: {
    es: ['Fundador y CEO de FPGAeduDesign', 'Investigador · LIECAR-UNSAAC', 'Docente'],
    en: ['Founder & CEO of FPGAeduDesign', 'Researcher · LIECAR-UNSAAC', 'Educator'],
  },
  location: { es: 'Cusco, Perú', en: 'Cusco, Peru' },
  available: true,
  photoCaption: { es: 'Fig. 1 — taller SPI, 2025', en: 'Fig. 1 — SPI workshop, 2025' },
  email: '182967@unsaac.edu.pe',
};

/**
 * Redes sociales (verificadas). El orden define los pines del chip, numerados como un DIP real:
 * la primera mitad va a la izquierda (de arriba hacia abajo) y la segunda a la derecha (de abajo hacia arriba).
 * Si el número es impar, el último pin queda como N.C. (no conectado).
 */
export const SOCIAL: { id: IconName; label: string | Tr; url: string }[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/rsgbMint' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/rsgb24' },
  { id: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@rsgb24' },
  { id: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@rsgb24' },
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/rsgb24' },
  { id: 'email', label: { es: 'Correo', en: 'Email' }, url: `mailto:${PROFILE.email}` },
  { id: 'cv', label: 'CV', url: '/cv/' },
];

export const COMPANY = {
  name: 'FPGAeduDesign',
  url: 'https://www.fpgaedudesign.com',
  boardsUrl: 'https://www.fpgaedudesign.com/#placas',
  github: 'https://github.com/FPGAeduDesign',
};

/** CV en PDF (en public/cv/). */
export const CV_PDF = '/cv/Roly-Gutierrez-Benito-CV-EN.pdf';

export const ABOUT = {
  // Se permite HTML sencillo (<b>, <mark>, <span class="stamp">)
  paragraphs: {
    es: [
      'Bachiller en Ingeniería Electrónica por la UNSAAC. Trabajo con FPGAs desde 2022: diseño <mark>hardware digital</mark> para redes neuronales y procesamiento de imágenes en tiempo real.',
      'Uso sobre todo FPGAs de <b>Gowin</b> y <b>Lattice</b> con herramientas <mark>open source</mark>. Como fundador y CEO de FPGAeduDesign diseño placas de desarrollo, desarrollo herramientas para el flujo abierto y enseño VHDL y Verilog.',
      'También diseño <mark>sistemas embebidos sobre FPGA</mark>: SoCs con CPU <b>RISC-V</b> a los que integro periféricos y aceleradores propios, con firmware en C sin sistema operativo, memoria externa, video HDMI y almacenamiento en SD. En FPGAeduDesign también trabajo con microcontroladores <b>CH32V</b> (RISC-V), <b>ARM</b> y <b>ESP32</b>.',
    ],
    en: [
      'B.Sc. in Electronic Engineering from UNSAAC (Peru). I have been working with FPGAs since 2022, designing <mark>digital hardware</mark> for neural networks and real-time image processing.',
      'I mostly use <b>Gowin</b> and <b>Lattice</b> FPGAs with <mark>open-source</mark> toolchains. As founder and CEO of FPGAeduDesign I design development boards, build tooling for the open flow and teach VHDL and Verilog.',
      'I also build <mark>FPGA-based embedded systems</mark>: <b>RISC-V</b> SoCs where I integrate custom peripherals and accelerators, with bare-metal C firmware, external memory, HDMI video and SD storage. At FPGAeduDesign I also work with <b>CH32V</b> (RISC-V), <b>ARM</b> and <b>ESP32</b> microcontrollers.',
    ],
  },
  featuresNote: { es: 'open source, siempre que se pueda', en: 'open source whenever possible' },
  features: {
    es: [
      'Diseño RTL en VHDL, Verilog y SystemVerilog',
      'Redes neuronales en FPGA: MLP, BNN y CNN en punto fijo',
      'SoC <b>RISC-V</b> en FPGA: periféricos MMIO, DMA y firmware en C',
      'Microcontroladores CH32V (RISC-V), ARM y ESP32',
      'FPGAs <b>Gowin</b> y <b>Lattice</b> <span class="stamp">OPEN SOURCE</span>',
      'Síntesis y P&amp;R abiertos: Yosys · nextpnr · Apicula',
      'Simulación con GHDL, Icarus Verilog y Verilator',
      'Diseño de placas FPGA propias (Kallpax · Explorer)',
      'También Vivado y Quartus cuando el proyecto lo pide',
      'Video en tiempo real: cámara DVP, HDMI, PSRAM',
    ],
    en: [
      'RTL design in VHDL, Verilog and SystemVerilog',
      'Neural networks on FPGA: fixed-point MLP, BNN and CNN',
      '<b>RISC-V</b> SoCs on FPGA: MMIO peripherals, DMA, bare-metal C firmware',
      'CH32V (RISC-V), ARM and ESP32 microcontrollers',
      '<b>Gowin</b> and <b>Lattice</b> FPGAs <span class="stamp">OPEN SOURCE</span>',
      'Open synthesis and P&amp;R: Yosys · nextpnr · Apicula',
      'Simulation with GHDL, Icarus Verilog and Verilator',
      'Custom FPGA board design (Kallpax · Explorer)',
      'Vivado and Quartus when the project calls for it',
      'Real-time video: DVP camera, HDMI, PSRAM',
    ],
  },
};

// Trayectoria (aparece en el CV).
export const TIMELINE: { period: Tr; title: Tr; org: string; text: Tr }[] = [
  {
    period: { es: 'ago. 2024 — hoy', en: 'Aug 2024 — present' },
    title: { es: 'Fundador y CEO', en: 'Founder & CEO' },
    org: 'FPGAeduDesign',
    text: {
      es: 'Placas de desarrollo FPGA propias, herramientas para el flujo open source, cursos de VHDL y Verilog.',
      en: 'In-house FPGA development boards, tooling for the open-source flow, VHDL and Verilog courses.',
    },
  },
  {
    period: { es: 'sept. 2026 — hoy', en: 'Sep 2026 — present' },
    title: { es: 'Especialista FPGA', en: 'FPGA Specialist' },
    org: 'Proyecto VRIN – UNSAAC (Fondos Canon, S/ 200 000)',
    text: {
      es: 'Evaluación de la condición hídrica de cultivos de café con imágenes multiespectrales procesadas en tiempo real en FPGA. Mi tesis forma parte del proyecto.',
      en: 'Water-condition assessment of coffee farmland using multispectral images processed in real time on FPGA. My thesis is part of the project.',
    },
  },
  {
    period: { es: 'en curso', en: 'ongoing' },
    title: { es: 'Investigador', en: 'Researcher' },
    org: 'LIECAR, UNSAAC',
    text: {
      es: 'Clasificadores neuronales pixel-síncronos en FPGA y SoCs RISC-V con aceleradores propios, para agricultura de precisión.',
      en: 'Pixel-synchronous neural classifiers on FPGA and RISC-V SoCs with custom accelerators, for precision agriculture.',
    },
  },
  {
    period: { es: 'ago. 2023 — feb. 2024', en: 'Aug 2023 — Feb 2024' },
    title: { es: 'Procesamiento de imágenes en FPGA', en: 'Image processing on FPGA' },
    org: 'CIRCAE, UNSAAC',
    text: {
      es: 'Preprocesamiento de imágenes y detección de color en una FPGA de bajo costo.',
      en: 'Image pre-processing and colour detection on a low-cost FPGA.',
    },
  },
  {
    period: { es: 'grado', en: 'degree' },
    title: { es: 'Bachiller en Ingeniería Electrónica', en: 'B.Sc. in Electronic Engineering' },
    org: 'Universidad Nacional de San Antonio Abad del Cusco',
    text: { es: '', en: '' },
  },
];

/** Menú. `href` es la ruta en español; la versión en inglés se arma sola con /en delante. */
export const NAV: { href: string; label: Tr }[] = [
  { href: '/', label: { es: 'Inicio', en: 'Home' } },
  { href: '/proyectos/', label: { es: 'Proyectos', en: 'Projects' } },
  { href: '/productos/', label: { es: 'Productos', en: 'Products' } },
  { href: '/publicaciones/', label: { es: 'Publicaciones', en: 'Publications' } },
  { href: '/reconocimientos/', label: { es: 'Reconocimientos', en: 'Awards' } },
  { href: '/apuntes/', label: { es: 'Apuntes', en: 'Notes' } },
  { href: '/cv/', label: { es: 'CV', en: 'CV' } },
];

export const LEVELS = { basico: 1, intermedio: 2, avanzado: 3 } as const;
export const LEVEL_LABEL = {
  es: { basico: 'Básico', intermedio: 'Intermedio', avanzado: 'Avanzado' },
  en: { basico: 'Basic', intermedio: 'Intermediate', avanzado: 'Advanced' },
} as const;
export type Level = keyof typeof LEVELS;

export type IconName = 'github' | 'linkedin' | 'youtube' | 'tiktok' | 'instagram' | 'email' | 'cv' | 'x' | 'orcid';
