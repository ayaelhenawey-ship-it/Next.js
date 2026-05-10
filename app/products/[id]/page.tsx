import Link from 'next/link';
import Image from 'next/image';

interface ProductDetailProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetail({ params }: ProductDetailProps) {
  const { id } = await params;
  const res = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
  const product = await res.json();

  if (!product || product.error) {
    return <div className="p-20 text-center text-2xl font-bold">oooopps...not found the product</div>;
  }

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <Link href="/products" className="text-gray-500 hover:text-black mb-8 inline-flex items-center gap-2 font-medium transition-colors">
        <span>&larr;</span> Back to products
      </Link>
      
      <div className="flex flex-col lg:flex-row gap-12 bg-white p-2 rounded-3xl overflow-hidden shadow-sm border border-gray-50">
        <div className="w-full lg:w-1/2 relative min-h-100 lg:min-h-125">
          <Image
            src={product.images[0]}
            alt={product.title}
            fill
            className="rounded-2xl object-cover"
            unoptimized
          />
        </div>
        
        <div className="w-full lg:w-1/2 flex flex-col justify-center p-6">
          <div className="mb-4">
            <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              {product.category?.name}
            </span>
          </div>
          
          <h1 className="text-4xl font-black mb-4 text-gray-900 leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-baseline gap-2 mb-6">
            <span className="text-4xl font-black text-green-600">${product.price}</span>
            <span className="text-gray-400 line-through text-lg">${(product.price * 1.2).toFixed(0)}</span>
          </div>
          
          <p className="text-gray-600 leading-relaxed text-lg mb-8 border-t pt-6">
            {product.description}
          </p>
          
          <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-xl hover:bg-blue-700 hover:shadow-lg transition-all active:scale-95">
           add to cart
          </button>
        </div>
      </div>
    </div>
  );
}