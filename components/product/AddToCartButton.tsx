'use client';

import { ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';
import { useCartStore } from '@/stores/cart';
import { Product } from '@/types';

export function AddToCartButton({ product }: { product: Product }) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = () => {
    addItem({ id: product.id, name: product.name, price: product.price, image: product.images[0] });
    toast.success(`${product.name} added to cart`);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={product.stock === 0}
      className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <ShoppingCart className="h-5 w-5" />
      {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
    </button>
  );
}
