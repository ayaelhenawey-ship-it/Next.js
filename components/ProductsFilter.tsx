'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface ProductsFilterProps {
  categories: string[];
  activeCategory?: string;
}

export default function ProductsFilter({ categories, activeCategory }: ProductsFilterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function updateFilters(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value === 'all' || !value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-col gap-6 items-center">
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2">
        {['all', ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => updateFilters('category', cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize border transition-all ${
              (cat === 'all' && !activeCategory) || activeCategory === cat
                ? 'bg-gray-900 text-white border-gray-900'
                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Price Filter (Amazon Style) */}
      <div className="flex gap-4 items-center bg-gray-50 p-2 rounded-xl border border-gray-100">
        <span className="text-sm font-bold text-gray-400 ml-2 text-uppercase">Price:</span>
        {[
          { label: 'All', min: '', max: '' },
          { label: 'Under $50', min: '0', max: '50' },
          { label: '$50 to $200', min: '50', max: '200' },
          { label: 'Over $200', min: '200', max: '5000' },
        ].map((range) => (
          <button
            key={range.label}
            onClick={() => {
              const params = new URLSearchParams(searchParams.toString());
              if (!range.min) {
                params.delete('min');
                params.delete('max');
              } else {
                params.set('min', range.min);
                params.set('max', range.max);
              }
              router.push(`${pathname}?${params.toString()}`);
            }}
            className={`px-3 py-1 rounded-lg text-xs font-semibold border transition-all ${
              searchParams.get('min') === range.min && range.min !== ''
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-100'
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}