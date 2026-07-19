const products = [
  {
    id: 1,
    name: 'Montre Connectée Pro',
    category: 'electronique',
    description: 'Design premium, suivi santé et connectivité avancée.',
    price: 189,
    oldPrice: 249,
    rating: 5,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    name: 'Sac Urban Minimal',
    category: 'accessoire',
    description: 'Sac élégant en toile premium pour tous les jours.',
    price: 84,
    oldPrice: 110,
    rating: 4,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 3,
    name: 'Veste Street Luxe',
    category: 'mode',
    description: 'Veste moderne ultra confortable avec finition soignée.',
    price: 129,
    oldPrice: 169,
    rating: 5,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 4,
    name: 'Casque Audio X9',
    category: 'electronique',
    description: 'Son immersif avec réduction de bruit intelligente.',
    price: 159,
    oldPrice: 199,
    rating: 4,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 5,
    name: 'Montre Classique Or',
    category: 'accessoire',
    description: 'Accessoire raffiné pour un style sophistiqué.',
    price: 99,
    oldPrice: 140,
    rating: 5,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 6,
    name: 'Sneakers Runner',
    category: 'mode',
    description: 'Confort optimal et design sportif premium.',
    price: 109,
    oldPrice: 149,
    rating: 4,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 7,
    name: 'Écouteurs Pro',
    category: 'electronique',
    description: 'Audio de qualité avec batterie longue durée.',
    price: 89,
    oldPrice: 119,
    rating: 5,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 8,
    name: 'Lunettes Soleil',
    category: 'accessoire',
    description: 'Lunettes tendance avec protection UV.',
    price: 69,
    oldPrice: 95,
    rating: 4,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 9,
    name: 'Manteau d’Hiver',
    category: 'mode',
    description: 'Manteau chaud et stylé disponible en plusieurs teintes.',
    price: 149,
    oldPrice: 199,
    rating: 5,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 10,
    name: 'Smartphone Elite',
    category: 'electronique',
    description: 'Écran fluide et appareil photo professionnel.',
    price: 799,
    oldPrice: 999,
    rating: 5,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 11,
    name: 'Ceinture Premium',
    category: 'accessoire',
    description: 'Pièce élégante pour sublimer toutes vos tenues.',
    price: 54,
    oldPrice: 79,
    rating: 4,
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 12,
    name: 'T-shirt Signature',
    category: 'mode',
    description: 'T-shirt coupe moderne en coton premium.',
    price: 39,
    oldPrice: 59,
    rating: 5,
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80'
  }
];

const featuredProducts = products.slice(0, 6);
