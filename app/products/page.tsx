import { Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ProductsFilter from '@/components/ProductsFilter';

// 1. Interfaces Definition
interface Category {
  id: number;
  name: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
  category: Category;
}

interface PageProps {
  searchParams: Promise<{ 
    category?: string; 
    min?: string; 
    max?: string 
  }>;
}

// 2. Data Fetching and Filtering Logic
async function ProductListData({ 
  selectedCategory, 
  minPrice, 
  maxPrice 
}: { 
  selectedCategory?: string; 
  minPrice?: string; 
  maxPrice?: string 
}) {
  let products: Product[] = [];
  let isError = false;

  try {
    const res = await fetch('https://api.escuelajs.co/api/v1/products', { cache: 'no-store' });
    if (!res.ok) throw new Error();
    products = await res.json();

    // Logic: Filter by Category if selected
    if (selectedCategory && selectedCategory !== 'all') {
      products = products.filter((p) => p.category.name === selectedCategory);
    }

    // Logic: Filter by Price Range if both min and max exist
    if (minPrice && maxPrice) {
      products = products.filter((p) => 
        p.price >= parseFloat(minPrice) && p.price <= parseFloat(maxPrice)
      );
    }
  } catch {
    isError = true;
  }

  if (isError) {
    return <p className="text-red-500 text-center p-10 font-bold">Error fetching products, please try again later.</p>;
  }

  if (products.length === 0) {
    return <p className="text-center p-20 text-gray-400 font-medium">No products found matching your filters.</p>;
  }

  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
      {products.map((p) => (
        <Link href={`/products/${p.id}`} key={p.id}>
          <li className="group p-4 border border-gray-200 rounded-2xl shadow-sm bg-white hover:shadow-md transition-all cursor-pointer h-full flex flex-col">
            <div className="relative w-full h-64 mb-4 overflow-hidden rounded-xl bg-gray-100">
              <Image 
                src={p.images[0]} 
                alt={p.title} 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                unoptimized
              />
            </div>
            <h2 className="font-bold text-gray-800 line-clamp-1 mb-2 text-lg">{p.title}</h2>
            <div className="mt-auto flex justify-between items-center">
              <span className="text-green-600 font-extrabold text-xl">${p.price}</span>
              <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-md uppercase font-bold tracking-wider">
                {p.category.name}
              </span>
            </div>
          </li>
        </Link>
      ))}
    </ul>
  );
}

// 3. Main Page Component
export default async function ProductsPage({ searchParams }: PageProps) {
  const { category, min, max } = await searchParams;

  // Fetching categories for the filter component
  const catRes = await fetch('https://api.escuelajs.co/api/v1/categories');
  const categoriesData: Category[] = await catRes.json();
  const categoriesNames = categoriesData.slice(0, 5).map((c) => c.name);

  return (
    <div className="p-10 max-w-7xl mx-auto">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black mb-2 text-gray-900 tracking-tight">STooRY Store</h1>
        <p className="text-gray-500 text-sm">Discover our premium tech collection</p>
      </div>

      <div className="mb-12">
        <ProductsFilter 
          categories={categoriesNames} 
          activeCategory={category} 
        />
      </div>

      {/* Suspense Key: We use a dynamic key to force the fallback UI 
          to show whenever URL parameters change.
      */}
      <Suspense 
        key={`${category}-${min}-${max}`} 
        fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-80 bg-gray-100 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        }
      >
        <ProductListData 
          selectedCategory={category} 
          minPrice={min} 
          maxPrice={max} 
        />
      </Suspense>
    </div>
  );
}