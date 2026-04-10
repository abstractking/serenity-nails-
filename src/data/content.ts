import { Business, Service, Testimonial, GalleryItem, NavLink } from '../types';

export const businessInfo: Business = {
  name: 'Serenity Nails & Spa',
  tagline: 'Where Beauty Meets Relaxation',
  description: 'A boutique nail salon offering premium manicures, pedicures, and spa services in a luxurious, calming environment. We believe every visit should be an escape.',
  phone: '(555) 847-2910',
  email: 'hello@serenitynails.com',
  address: '482 Elm Street, Suite 12, Riverside, CA 92501',
  hours: 'Mon-Sat: 9AM-7PM | Sun: 10AM-5PM'
};

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' }
];

export const hero = {
  headline: 'Treat Yourself to Perfection',
  subheadline: 'Expert nail artistry and luxurious spa treatments designed to help you relax, refresh, and feel beautiful.',
  primaryCTA: { text: 'Book Your Appointment', href: '#contact' },
  secondaryCTA: { text: 'View Our Gallery', href: '#gallery' }
};

export const services: Service[] = [
  {
    id: '1',
    icon: '💅',
    title: 'Luxury Manicures',
    description: 'From classic polish to intricate gel designs, our expert technicians create flawless manicures using premium, long-lasting products that keep your hands looking stunning.'
  },
  {
    id: '2',
    icon: '🦶',
    title: 'Spa Pedicures',
    description: 'Indulge in our signature pedicure experience featuring exfoliation, massage, and meticulous care. Your feet deserve to feel as good as they look.'
  },
  {
    id: '3',
    icon: '✨',
    title: 'Nail Art & Design',
    description: 'Express your style with custom nail art. From elegant minimalism to bold statement designs, we bring your vision to life with precision and creativity.'
  },
  {
    id: '4',
    icon: '🧖',
    title: 'Spa Add-Ons',
    description: 'Enhance your experience with paraffin treatments, hot stone massage, aromatherapy, and other luxurious extras that elevate relaxation to the next level.'
  }
];

export const about = {
  title: 'Your Sanctuary for Stunning Nails',
  content: [
    'At Serenity Nails & Spa, we believe that beauty and wellness go hand in hand. Our salon is designed to be your personal escape — a place where you can unwind, recharge, and leave feeling more confident than when you walked in.',
    'We use only premium, non-toxic products and maintain the highest standards of cleanliness and hygiene. Our licensed technicians are passionate artists who take pride in every detail, ensuring each visit exceeds your expectations.',
    'Whether you\'re preparing for a special occasion or simply treating yourself to some well-deserved self-care, we\'re here to make you feel pampered, beautiful, and truly relaxed.'
  ],
  values: [
    'Premium, non-toxic products',
    'Licensed & experienced technicians',
    'Impeccable hygiene standards',
    'Personalized, attentive service'
  ]
};

export const galleryItems: GalleryItem[] = [
  {
    id: '1',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80',
    alt: 'Elegant nude manicure with rose gold accent',
    category: 'Manicures'
  },
  {
    id: '2',
    imageUrl: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80',
    alt: 'Luxurious pedicure spa treatment',
    category: 'Pedicures'
  },
  {
    id: '3',
    imageUrl: 'https://images.unsplash.com/photo-1519415387722-a1c3bbef716c?w=800&q=80',
    alt: 'Intricate floral nail art design',
    category: 'Nail Art'
  },
  {
    id: '4',
    imageUrl: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=800&q=80',
    alt: 'Nail technician applying gel polish',
    category: 'Manicures'
  },
  {
    id: '5',
    imageUrl: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=800&q=80',
    alt: 'Relaxing spa environment',
    category: 'Spa'
  },
  {
    id: '6',
    imageUrl: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80',
    alt: 'Modern minimalist nail design',
    category: 'Nail Art'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'I\'ve been going to Serenity for over a year and it\'s the only place I trust with my nails. The attention to detail is incredible, and the atmosphere is so calming. I always leave feeling refreshed and beautiful.',
    name: 'Sarah Mitchell',
    location: 'Riverside, CA',
    rating: 5
  },
  {
    id: '2',
    quote: 'The best pedicure I\'ve ever had! The technicians are true artists and the spa treatments are heavenly. It\'s my monthly ritual now — I wouldn\'t go anywhere else.',
    name: 'Amanda Chen',
    location: 'Corona, CA',
    rating: 5
  },
  {
    id: '3',
    quote: 'From the moment you walk in, you feel pampered. The space is beautiful, the staff is warm and professional, and my nails always look absolutely perfect. Worth every penny.',
    name: 'Jessica Rodriguez',
    location: 'Moreno Valley, CA',
    rating: 5
  }
];

export const ctaSection = {
  headline: 'Ready to Experience True Relaxation?',
  subheadline: 'Book your appointment today and discover why our clients keep coming back.',
  ctaText: 'Reserve Your Spot'
};

export const contactSection = {
  headline: 'Visit Us or Book Online',
  subheadline: 'We can\'t wait to welcome you to Serenity.'
};
