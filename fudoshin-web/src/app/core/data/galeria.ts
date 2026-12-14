import { Texto } from '../i18n/texto';

export interface Foto { src: string; alt: Texto; }
export interface Video { titulo: Texto; url: string | null; porConfirmar: boolean; }

// Las fotos van en public/img/galeria (mejor en .webp)
export const FOTOS: Foto[] = [
  { src: 'img/galeria/foto-1.webp', alt: { es: 'Clase de karate infantil', ca: 'Classe de karate infantil' } }, // TODO: confirmar
  { src: 'img/galeria/foto-2.webp', alt: { es: 'Entrenamiento de adultos', ca: "Entrenament d'adults" } }, // TODO: confirmar
  { src: 'img/galeria/foto-3.webp', alt: { es: 'Kobudo con armas tradicionales', ca: 'Kobudo amb armes tradicionals' } }, // TODO: confirmar
];

export const VIDEOS: Video[] = [
  {
    titulo: { es: 'Vídeo del dojo (por confirmar)', ca: 'Vídeo del dojo (per confirmar)' }, // TODO: confirmar
    url: null, // TODO: confirmar
    porConfirmar: true,
  },
];