// Fotos del portafolio (los archivos están en src/assets/fotos/).
// Para agregar una: copia la foto (de preferencia horizontal, 16:9), impórtala y añade su pie en ambos idiomas.
import taller from '../assets/fotos/taller-fpga.jpg';
import entrega from '../assets/fotos/entrega-placas.jpg';
import ensamblaje from '../assets/fotos/ensamblaje-placas.jpg';
import vrin from '../assets/fotos/vrin-financiamiento.jpg';
import type { Tr } from '../config';
import type { ImageMetadata } from 'astro';

export type Foto = { src: ImageMetadata; alt: Tr; caption: Tr };

/** Docencia y comunidad (portada). */
export const COMUNIDAD: Foto[] = [
  {
    src: taller,
    alt: { es: 'Grupo de estudiantes en un taller de FPGA', en: 'Group of students at an FPGA workshop' },
    caption: { es: 'Taller de FPGA con estudiantes · sept. 2026', en: 'FPGA workshop with students · Sep 2026' },
  },
  {
    src: entrega,
    alt: { es: 'Estudiantes con sus placas FPGA en un evento', en: 'Students holding their FPGA boards at an event' },
    caption: {
      es: 'Entrega de placas FPGA, evento de Ingeniería Electrónica, UNSAAC · oct. 2026',
      en: 'FPGA board hand-over, Electronic Engineering event, UNSAAC · Oct 2026',
    },
  },
  {
    src: ensamblaje,
    alt: { es: 'Equipo soldando y ensamblando placas FPGA', en: 'Team soldering and assembling FPGA boards' },
    caption: { es: 'Ensamblaje y soldadura de placas FPGAeduDesign', en: 'Assembling and soldering FPGAeduDesign boards' },
  },
];

/** Reconocimientos. */
export const PREMIOS: Foto[] = [
  {
    src: vrin,
    alt: {
      es: 'Cheque simbólico del VRIN-UNSAAC por S/ 200 000 para el proyecto de café con FPGA',
      en: 'VRIN-UNSAAC ceremonial cheque for S/ 200,000 for the coffee FPGA project',
    },
    caption: {
      es: 'Financiamiento VRIN – UNSAAC (Fondos Canon) · 18 de septiembre de 2026',
      en: 'VRIN – UNSAAC funding (Canon Funds) · 18 September 2026',
    },
  },
];
