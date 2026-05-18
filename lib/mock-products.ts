export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  inStock: boolean
  images?: string[]
  features?: string[]
  specifications?: Record<string, string>
}

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    price: 199.99,
    originalPrice: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    category: 'Electronics',
    rating: 4.8,
    reviews: 324,
    inStock: true,
    features: ['Noise Cancellation', 'Bluetooth 5.0', '30-hour Battery', 'Premium Sound'],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Range': '20Hz - 20kHz',
      'Impedance': '32Ω',
      'Wireless Range': '10m'
    }
  },
  {
    id: '2',
    name: 'Ultra-Slim Laptop',
    description: 'Powerful yet lightweight laptop for professionals',
    price: 1299.99,
    originalPrice: 1599.99,
    image: 'https://images.unsplash.com/photo-1588872657840-790ff3bde4c5?w=500&h=500&fit=crop',
    category: 'Computers',
    rating: 4.9,
    reviews: 512,
    inStock: true,
    features: ['Intel Core i7', '16GB RAM', '512GB SSD', 'All-day Battery'],
    specifications: {
      'Processor': 'Intel Core i7-11th Gen',
      'RAM': '16GB LPDDR4',
      'Storage': '512GB NVMe SSD',
      'Display': '14" 2K IPS',
      'Weight': '1.2kg'
    }
  },
  {
    id: '3',
    name: 'Smartwatch Pro',
    description: 'Next-generation smartwatch with health tracking',
    price: 399.99,
    originalPrice: 499.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop',
    category: 'Wearables',
    rating: 4.7,
    reviews: 281,
    inStock: true,
    features: ['Heart Rate Monitor', 'GPS Tracking', '7-day Battery', 'Water Resistant'],
    specifications: {
      'Display': 'AMOLED 1.4"',
      'Water Resistance': '5ATM',
      'Battery': '500mAh',
      'Connectivity': 'Bluetooth 5.0, WiFi'
    }
  },
  {
    id: '4',
    name: '4K Webcam',
    description: 'Professional streaming webcam with auto-focus',
    price: 149.99,
    originalPrice: 199.99,
    image: 'https://images.unsplash.com/photo-1598122818069-d81b604643fd?w=500&h=500&fit=crop',
    category: 'Electronics',
    rating: 4.6,
    reviews: 198,
    inStock: true,
    features: ['4K Resolution', 'Auto-focus', 'Wide Angle Lens', 'Built-in Mic'],
    specifications: {
      'Resolution': '4K UHD (3840x2160)',
      'Sensor': 'CMOS',
      'Lens': '90° FOV',
      'Frame Rate': '30fps'
    }
  },
  {
    id: '5',
    name: 'Premium Mechanical Keyboard',
    description: 'RGB mechanical keyboard with custom switches',
    price: 179.99,
    originalPrice: 249.99,
    image: 'https://images.unsplash.com/photo-1587829191301-62e7b3c95c29?w=500&h=500&fit=crop',
    category: 'Accessories',
    rating: 4.8,
    reviews: 445,
    inStock: true,
    features: ['Mechanical Switches', 'RGB Backlighting', 'Wireless', '100-hour Battery'],
    specifications: {
      'Switches': 'Hot-swappable',
      'Backlight': '16.8M RGB',
      'Connectivity': 'Bluetooth 5.0 + 2.4GHz',
      'Key Layout': 'Full Size 104-key'
    }
  },
  {
    id: '6',
    name: 'Ultra-Fast USB Drive',
    description: 'High-capacity USB drive with blazing fast speeds',
    price: 89.99,
    originalPrice: 129.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=500&fit=crop',
    category: 'Storage',
    rating: 4.7,
    reviews: 156,
    inStock: true,
    features: ['1TB Capacity', 'USB 3.2', 'Read: 1050MB/s', 'Compact Design'],
    specifications: {
      'Capacity': '1TB',
      'Interface': 'USB 3.2 Gen 2',
      'Read Speed': '1050MB/s',
      'Write Speed': '950MB/s'
    }
  },
  {
    id: '7',
    name: 'Portable Charger 100W',
    description: 'Fast-charging portable battery for all devices',
    price: 79.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop',
    category: 'Accessories',
    rating: 4.9,
    reviews: 623,
    inStock: true,
    features: ['100W Output', '25000mAh', 'Multiple Ports', 'Fast Charging'],
    specifications: {
      'Capacity': '25000mAh',
      'Output': '100W Max',
      'Ports': 'USB-C, USB-A x2',
      'Weight': '420g'
    }
  },
  {
    id: '8',
    name: 'Monitor 4K 32"',
    description: 'Professional 4K monitor for creative work',
    price: 599.99,
    originalPrice: 799.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop',
    category: 'Displays',
    rating: 4.8,
    reviews: 287,
    inStock: true,
    features: ['4K Resolution', '32" Panel', '99% Adobe RGB', 'HDR Support'],
    specifications: {
      'Resolution': '4K (3840x2160)',
      'Panel Size': '32"',
      'Panel Type': 'IPS',
      'Refresh Rate': '60Hz',
      'Color Gamut': '99% Adobe RGB'
    }
  },
  {
    id: '9',
    name: 'Ergonomic Mouse',
    description: 'Comfortable ergonomic mouse for long work hours',
    price: 69.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop',
    category: 'Accessories',
    rating: 4.7,
    reviews: 334,
    inStock: true,
    features: ['Ergonomic Design', 'Precision Tracking', 'Wireless', 'Rechargeable'],
    specifications: {
      'DPI': '100-16000',
      'Sensor': 'Optical',
      'Battery': '2000mAh',
      'Weight': '85g'
    }
  },
  {
    id: '10',
    name: 'Studio Microphone',
    description: 'Professional-grade condenser microphone',
    price: 229.99,
    originalPrice: 299.99,
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500&h=500&fit=crop',
    category: 'Audio',
    rating: 4.9,
    reviews: 412,
    inStock: true,
    features: ['Cardioid Pattern', 'XLR Output', 'Pop Filter Included', 'Studio Quality'],
    specifications: {
      'Type': 'Condenser',
      'Pickup Pattern': 'Cardioid',
      'Frequency Response': '20Hz - 20kHz',
      'Impedance': '2.5kΩ'
    }
  },
  {
    id: '11',
    name: 'Standing Desk',
    description: 'Electric standing desk with memory presets',
    price: 459.99,
    originalPrice: 599.99,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop',
    category: 'Furniture',
    rating: 4.8,
    reviews: 198,
    inStock: true,
    features: ['Electric Adjustment', 'Memory Presets', 'Dual Motors', 'Cable Management'],
    specifications: {
      'Height Range': '60cm - 120cm',
      'Load Capacity': '100kg',
      'Motors': 'Dual Electric',
      'Width': '120cm'
    }
  },
  {
    id: '12',
    name: 'Gaming Chair',
    description: 'Premium gaming chair with lumbar support',
    price: 349.99,
    originalPrice: 449.99,
    image: 'https://images.unsplash.com/photo-1589939705066-5ec6b2db0d5a?w=500&h=500&fit=crop',
    category: 'Furniture',
    rating: 4.7,
    reviews: 289,
    inStock: true,
    features: ['Lumbar Support', 'Reclining', 'Premium Materials', 'Armrest Adjustment'],
    specifications: {
      'Material': 'PU Leather',
      'Height Range': '115cm - 135cm',
      'Recline Angle': '180°',
      'Max Load': '150kg'
    }
  }
]

export const categories = ['Electronics', 'Computers', 'Wearables', 'Accessories', 'Storage', 'Displays', 'Audio', 'Furniture']

export function getProductById(id: string): Product | undefined {
  return mockProducts.find(p => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return mockProducts.filter(p => p.category === category)
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase()
  return mockProducts.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.description.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  )
}

export function getProductsByPriceRange(min: number, max: number): Product[] {
  return mockProducts.filter(p => p.price >= min && p.price <= max)
}

export function getProductsByRating(minRating: number): Product[] {
  return mockProducts.filter(p => p.rating >= minRating).sort((a, b) => b.rating - a.rating)
}
