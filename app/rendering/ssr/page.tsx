interface Quote {
  id: number;
  quote: string;
  author: string;
}

export default async function SSRPage() {
  const res = await fetch('https://dummyjson.com/quotes/random', { cache: 'no-store' });
  const data: Quote = await res.json();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Server-Side Rendering (SSR)</h1>
      <div className="p-8 bg-gray-100 border-l-4 border-blue-500 rounded-r-lg shadow-md">
        <p className="text-2xl italic font-serif text-gray-800">&quot;{data.quote}&quot;</p>
        <p className="text-right mt-4 font-semibold text-gray-600">- {data.author}</p>
      </div>
    </div>
  );
}