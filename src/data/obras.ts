import type { ImageMetadata } from 'astro';
import trocaDeBombas from '../assets/obras/troca-de-bombas.jpg';
import casaDeBombas from '../assets/obras/casa-de-bombas.jpg';
import obraNova from '../assets/obras/obra-nova.jpg';
import bombasInstaladas from '../assets/obras/bombas-instaladas.jpg';

// Antes e depois de serviços reais. Para adicionar: coloque a foto em src/assets/obras/ e inclua aqui.
export interface Obra {
  src: ImageMetadata;
  titulo: string;
  texto: string;
  alt: string;
}

export const obras: Obra[] = [
  {
    src: trocaDeBombas,
    titulo: 'Troca de conjunto de bombas',
    texto: 'Bombas antigas substituídas por novas e tubulação refeita.',
    alt: 'Antes e depois: duas bombas antigas trocadas por bombas novas com tubulação refeita',
  },
  {
    src: casaDeBombas,
    titulo: 'Casa de bombas reorganizada',
    texto: 'Duas bombas, quadro de comando e tubulação de cobre.',
    alt: 'Antes e depois: casa de bombas reorganizada com duas bombas, tubulação de cobre e quadro de comando',
  },
  {
    src: obraNova,
    titulo: 'Instalação em obra nova',
    texto: 'Base, tubulação e bomba instaladas do zero.',
    alt: 'Antes e depois: bomba nova instalada em obra, com tubulação nova',
  },
];

export const fotoDestaque = {
  src: bombasInstaladas,
  alt: 'Quatro bombas d’água instaladas em casa de máquinas de condomínio',
};
