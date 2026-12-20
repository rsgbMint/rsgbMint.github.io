// ─────────────────────────────────────────────────────────────
//  Configuración general del portafolio.
//  Edita SOLO este archivo para cambiar tus datos personales.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  url: 'https://s4ndrow.github.io',
  title: 'Roly Gutierrez · Diseño Digital con FPGA',
  description:
    'Portafolio de Roly Sandro Gutierrez Benito: proyectos de diseño digital, sistemas embebidos y procesamiento de imágenes sobre FPGA.',
  lang: 'es',
};

export const PROFILE = {
  name: 'Roly Sandro Gutierrez Benito',
  shortName: 'Roly Gutierrez',
  role: 'Ingeniero Electrónico · Diseño Digital con FPGA',
  location: 'Cusco, Perú',
  // Frase corta que aparece debajo de tu nombre en la portada
  headline:
    'Diseño hardware digital en VHDL y Verilog: desde lógica combinacional hasta sistemas SoC y procesamiento de imágenes en tiempo real.',
  email: '182967@unsaac.edu.pe',
  // Deja en '' lo que no quieras mostrar
  whatsapp: '51936487032',
  github: 'https://github.com/S4ndrow',
  linkedin: 'https://www.linkedin.com/in/s4nddro',
  // Coloca tu CV en /public/cv.pdf y deja esta ruta; o '' para ocultar el botón
  cv: '',
  available: true, // muestra la etiqueta "Disponible para proyectos"
};

export const COMPANY = {
  name: 'FPGA EduDesign',
  url: 'https://www.fpgaedudesign.com',
  pitch:
    'Fundé FPGA EduDesign para acercar el diseño digital con FPGA a estudiantes y empresas: cursos prácticos, material didáctico y desarrollo de soluciones a medida.',
};

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Lenguajes HDL', items: ['VHDL', 'Verilog', 'SystemVerilog'] },
  { group: 'Herramientas', items: ['Vivado', 'Quartus Prime', 'Gowin EDA', 'IceStudio'] },
  { group: 'Verificación', items: ['ModelSim', 'GHDL', 'VUnit', 'GTKWave'] },
  { group: 'Open source', items: ['Yosys', 'nextpnr', 'TerosHDL'] },
  { group: 'Áreas', items: ['SoC', 'Microprocesadores', 'Sistemas embebidos', 'Procesamiento de imágenes'] },
];

// Línea de tiempo en "Sobre mí". Edita, borra o agrega entradas.
export const TIMELINE = [
  {
    period: '2024 — actualidad',
    title: 'Fundador',
    org: 'FPGA EduDesign',
    text: 'Cursos y material didáctico de diseño digital con FPGA; desarrollo de proyectos a medida.',
  },
  {
    period: '2018 — 2024',
    title: 'Ingeniería Electrónica',
    org: 'Universidad Nacional de San Antonio Abad del Cusco',
    text: 'Formación en sistemas digitales, microprocesadores, sistemas embebidos y procesamiento de señales.',
  },
];

export const LEVELS = {
  basico: { label: 'Básico', color: 'var(--lvl-1)' },
  intermedio: { label: 'Intermedio', color: 'var(--lvl-2)' },
  avanzado: { label: 'Avanzado', color: 'var(--lvl-3)' },
} as const;

export type Level = keyof typeof LEVELS;
