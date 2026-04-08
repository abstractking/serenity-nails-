export interface Business {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  hours: string;
}

export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location?: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  alt: string;
  category?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface CTAButton {
  text: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline';
}
