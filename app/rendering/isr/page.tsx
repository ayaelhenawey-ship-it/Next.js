interface Product {
  id: number;
  title: string;
  price: number;
}

export default async function ISRPage() {
  const res = await fetch('https://dummyjson.com/products?limit=6', {
    next: { revalidate: 10 }
  });
  const data = await res.json();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Incremental Static Regeneration (ISR)</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.products.map((product: Product) => (
          <div key={product.id} className="p-5 border rounded-lg shadow-sm">
            <h2 className="font-bold text-lg mb-2 truncate">{product.title}</h2>
            <p className="text-green-600 font-bold text-xl">${product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}