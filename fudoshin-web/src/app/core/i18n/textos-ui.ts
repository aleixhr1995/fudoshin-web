import { Texto } from './texto';

export const UI = {
  // menú
  inicio: { es: 'Inicio', ca: 'Inici' },
  clases: { es: 'Clases', ca: 'Classes' },
  horarios: { es: 'Horarios', ca: 'Horaris' },
  precios: { es: 'Precios', ca: 'Preus' },
  galeria: { es: 'Galería', ca: 'Galeria' },
  noticias: { es: 'Noticias', ca: 'Notícies' },
  contacto: { es: 'Contacto', ca: 'Contacte' },

  // botones y etiquetas
  pruebaGratis: { es: 'Clase de prueba gratuita', ca: 'Classe de prova gratuïta' },
  verHorarios: { es: 'Ver horarios', ca: 'Veure horaris' },
  anios: { es: 'años', ca: 'anys' },
  escuela: { es: 'Escuela de artes marciales', ca: "Escola d'arts marcials" },
} satisfies Record<string, Texto>;