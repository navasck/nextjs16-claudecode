import { Product } from '@/types';

const data: Product[] = [
  {
    id: '1',
    name: 'Smartphone A1',
    description: 'High-performance smartphone with long battery life.',
    price: 499.99,
    images: ['/placeholder.jpg'],
    category: 'Electronics',
    stock: 12,
    rating: 4.7,
    reviews: 48,
    tags: ['new', 'popular'],
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
  {
    id: '2',
    name: 'Wireless Headphones',
    description: 'Noise-cancelling over-ear headphones with premium sound.',
    price: 129.99,
    images: ['/placeholder.jpg'],
    category: 'Audio',
    stock: 25,
    rating: 4.5,
    reviews: 112,
    tags: ['sale', 'featured'],
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
  },
];

export async function getProducts(): Promise<Product[]> {
  return data;
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return data.find((p) => p.id === id);
}
