// Dummy data for the t-shirt store
export const categories = [];

export const products = [
  {
    id: 1,
    name: 'T-shirt blanc unisexe « Des Ailes pour tous »',
    price: 26.99,
    deliveryFee: 4.90,
    totalPrice: 31.89,
    image: '/T-shirt blanc sur fond blanc.png',
    images: ['/T-shirt blanc sur fond blanc.png'],
    category: 'Des Ailes pour tous',
    categoryId: 1,
    rating: 4.8,
    reviews: 1247,
    description: 'T-shirt blanc unisexe avec le logo « Des Ailes pour tous » en coton premium. ⚠️ ACHAT OBLIGATOIRE pour participer au jeu-concours organisé par l\'association caritative à but non lucratif « DES AILES POUR TOUS ». Chaque achat donne droit à 1 ticket de participation.',
    inStock: true,
    featured: true,
    tags: ['Concours', 'Ticket inclus'],
    contestTicket: 1
  },
  {
    id: 2,
    name: 'T-shirt bleu unisexe « Des Ailes pour tous »',
    price: 26.99,
    deliveryFee: 4.90,
    totalPrice: 31.89,
    image: '/T-shirt bleu sur fond blanc.png',
    images: ['/T-shirt bleu sur fond blanc.png'],
    category: 'Des Ailes pour tous',
    categoryId: 1,
    rating: 4.9,
    reviews: 2341,
    description: 'T-shirt bleu unisexe avec le logo « Des Ailes pour tous » en coton premium. ⚠️ ACHAT OBLIGATOIRE pour participer au jeu-concours organisé par l\'association caritative à but non lucratif « DES AILES POUR TOUS ». Chaque achat donne droit à 1 ticket de participation.',
    inStock: true,
    featured: true,
    tags: ['Concours', 'Ticket inclus']
  },
  {
    id: 3,
    name: 'T-shirt noir unisexe « Des Ailes pour tous »',
    price: 26.99,
    deliveryFee: 4.90,
    totalPrice: 31.89,
    image: '/T-shirt noir sur fond blanc.png',
    images: ['/T-shirt noir sur fond blanc.png'],
    category: 'Des Ailes pour tous',
    categoryId: 1,
    rating: 4.7,
    reviews: 892,
    description: 'T-shirt noir unisexe avec le logo « Des Ailes pour tous » en coton premium. ⚠️ ACHAT OBLIGATOIRE pour participer au jeu-concours organisé par l\'association caritative à but non lucratif « DES AILES POUR TOUS ». Chaque achat donne droit à 1 ticket de participation.',
    inStock: true,
    featured: true,
    tags: ['Concours', 'Ticket inclus']
  },
  {
    id: 4,
    name: 'T-shirt gris unisexe « Des Ailes pour tous »',
    price: 26.99,
    deliveryFee: 4.90,
    totalPrice: 31.89,
    image: '/T-shirt gris sur fond blanc.png',
    images: ['/T-shirt gris sur fond blanc.png'],
    category: 'Des Ailes pour tous',
    categoryId: 1,
    rating: 4.6,
    reviews: 1567,
    description: 'T-shirt gris unisexe avec le logo « Des Ailes pour tous » en coton premium. ⚠️ ACHAT OBLIGATOIRE pour participer au jeu-concours organisé par l\'association caritative à but non lucratif « DES AILES POUR TOUS ». Chaque achat donne droit à 1 ticket de participation.',
    inStock: true,
    featured: true,
    tags: ['Concours', 'Ticket inclus']
  }
];

export const featuredProducts = products.filter(product => product.featured);

export const heroBanner = {
  title: 'ÉVÉNEMENT EXCEPTIONNEL !',
  subtitle: 'Le Plus jeu concours de l\'année est lancé',
  subtitle2: 'chez « Des Ailes pour tous »',
  backgroundImages: [
    '/slider1.png',
    '/slider2.png',
    '/slider3.png'
  ],
  ctaText: 'PARTICIPER',
  ctaLink: '/products'
};

export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    comment: 'Amazing quality t-shirts and fast shipping! Will definitely order again.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 2,
    name: 'Mike Chen',
    rating: 5,
    comment: 'Great designs and excellent customer service. Love my new tees!',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
  },
  {
    id: 3,
    name: 'Emily Davis',
    rating: 5,
    comment: 'Love the modern designs and user-friendly interface.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
  }
];