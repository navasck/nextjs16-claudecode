import { Suspense } from 'react';
import { ProductCard } from '@/components/product/ProductCard';
import { getProducts } from '@/lib/data/products';

async function ProductGrid({ search }: { search: string }) {
  const all = await getProducts();
  const products = search
    ? all.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.category.toLowerCase().includes(search.toLowerCase()) ||
          p.description.toLowerCase().includes(search.toLowerCase())
      )
    : all;

  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">No products found for &ldquo;{search}&rdquo;</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="bg-gray-200 rounded-lg h-64 animate-pulse" />
      ))}
    </div>
  );
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const { search = '' } = await searchParams;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">All Products</h1>
        {search ? (
          <p className="text-gray-600">
            Showing results for <span className="font-medium text-gray-900">&ldquo;{search}&rdquo;</span>
          </p>
        ) : (
          <p className="text-gray-600">Discover our complete collection of products</p>
        )}
      </div>

      <Suspense key={search} fallback={<ProductGridSkeleton />}>
        <ProductGrid search={search} />
      </Suspense>
    </div>
  );
}
