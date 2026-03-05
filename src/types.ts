import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type Language = 'fr' | 'ar';

export interface Project {
  id: string;
  name: { fr: string; ar: string };
  location: { fr: string; ar: string };
  city: { fr: string; ar: string };
  types: string[];
  price: number;
  status: 'livre' | 'en_cours' | 'nouveau';
  image: string;
}

export interface City {
  id: string;
  name: { fr: string; ar: string };
  projectsCount: number;
  image: string;
}

export interface BlogPost {
  id: string;
  title: { fr: string; ar: string };
  category: { fr: string; ar: string };
  date: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: { fr: string; ar: string };
  quote: { fr: string; ar: string };
  rating: number;
}
