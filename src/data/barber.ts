import type { Lang } from '../i18n/ui';
export type Bilingual = Record<Lang, string>;

export const contact = {
  address: 'Av. del Roble 118, Barrio Antiguo',
  city: 'Ciudad Vieja',
  phone: '+1 (555) 084-2200',
  email: 'citas@thenavajabarber.example',
  mapUrl: 'https://www.openstreetmap.org/export/embed.html?bbox=-0.13%2C51.50%2C-0.10%2C51.52&layer=mapnik',
  social: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    tiktok: 'https://tiktok.com',
  },
};

export interface Service {
  key: string;
  price: string;
  duration: number;
  popular?: boolean;
}

export const services: Service[] = [
  { key: 'haircut', price: '$22', duration: 40, popular: true },
  { key: 'beard', price: '$15', duration: 25 },
  { key: 'shave', price: '$20', duration: 35 },
  { key: 'combo', price: '$34', duration: 60, popular: true },
  { key: 'kids', price: '$16', duration: 30 },
  { key: 'dye', price: '$28', duration: 50 },
];

export interface Barber {
  id: string;
  name: string;
  roleKey: string;
  bioKey: string;
  image: string;
  instagram: string;
}

export const barbers: Barber[] = [
  {
    id: 'mateo',
    name: 'Mateo Salas',
    roleKey: 'barber.1.role',
    bioKey: 'barber.1.bio',
    image: 'https://images.unsplash.com/photo-1503443207922-dff7d543fd0e?auto=format&fit=crop&w=800&q=70',
    instagram: 'https://instagram.com',
  },
  {
    id: 'dario',
    name: 'Darío Núñez',
    roleKey: 'barber.2.role',
    bioKey: 'barber.2.bio',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=70',
    instagram: 'https://instagram.com',
  },
  {
    id: 'leo',
    name: 'Leo Fierro',
    roleKey: 'barber.3.role',
    bioKey: 'barber.3.bio',
    image: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=70',
    instagram: 'https://instagram.com',
  },
  {
    id: 'bruno',
    name: 'Bruno Vega',
    roleKey: 'barber.4.role',
    bioKey: 'barber.4.bio',
    image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=70',
    instagram: 'https://instagram.com',
  },
];

export const gallery = [
  'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=900&q=70',
  'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=70',
  'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=70',
  'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=70',
  'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=900&q=70',
  'https://images.unsplash.com/photo-1587909209111-5097ee578ec3?auto=format&fit=crop&w=900&q=70',
  'https://images.unsplash.com/photo-1596728325488-58c87691e9af?auto=format&fit=crop&w=900&q=70',
  'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=70',
];

export interface Testimonial {
  quote: Bilingual;
  author: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    quote: {
      es: 'El mejor afeitado a navaja que he probado. Salí como nuevo y el ambiente es de otro nivel.',
      en: 'The best straight-razor shave I’ve had. I left like new and the atmosphere is next level.',
    },
    author: 'Andrés P.',
    rating: 5,
  },
  {
    quote: {
      es: 'Mateo entendió exactamente el corte que quería. Atención impecable y trato cercano.',
      en: 'Mateo understood exactly the cut I wanted. Impeccable service and a personal touch.',
    },
    author: 'Carlos M.',
    rating: 5,
  },
  {
    quote: {
      es: 'Llevo dos años viniendo y nunca falla. La barba siempre queda perfecta.',
      en: 'I’ve been coming for two years and it never fails. My beard always looks perfect.',
    },
    author: 'Javier T.',
    rating: 5,
  },
];

export const timeSlots = ['09:00', '10:00', '11:00', '12:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
