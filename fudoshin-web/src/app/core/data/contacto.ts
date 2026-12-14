import { Texto } from '../i18n/texto';

export interface Contacto {
  nombre: string;
  direccion: string[];
  telefonos: { texto: string; tel: string }[];
  email: string;
  redes: { nombre: string; url: string }[];
  mapaUrl: string;
  intro: Texto;
}

export const CONTACTO: Contacto = {
  nombre: 'Centre Fudoshin - Fudoshin Dojo',
  direccion: ["Carrer Torrent de l'Olla, 216, Local 2", '08012 Barcelona'],
  telefonos: [
    { texto: '689 995 796', tel: '+34689995796' },
    { texto: '93 313 63 31', tel: '+34933136331' },
  ],
  email: 'fudoshindojogracia@gmail.com',
  redes: [
    { nombre: 'Instagram', url: 'https://www.instagram.com/fudoshindojobcn/' },
    { nombre: 'Facebook', url: 'https://m.facebook.com/karateDoFudoshinDojo/' }, // TODO: confirmar que abre bien
  ],
  mapaUrl: 'https://www.google.com/maps/search/?api=1&query=Torrent+de+l%27Olla+216%2C+Barcelona',
  intro: {
    es: 'Contáctanos. Estaremos encantados de atenderte y explicarte los beneficios del Karate-Do.',
    ca: "Contacta'ns. Estarem encantats d'atendre't i explicar-te els beneficis del Karate-Do.",
  },
};