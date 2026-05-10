import Link from 'next/link';

const pages = [
  { href: '/rendering/csr', label: 'CSR', desc: 'Client-Side Rendering — fetched after page load in the browser' },
  { href: '/rendering/ssr', label: 'SSR', desc: 'Server-Side Rendering — fresh data on every request' },
  { href: '/rendering/ssg', label: 'SSG', desc: 'Static Site Generation — built once at build time' },
  { href: '/rendering/isr', label: 'ISR', desc: 'Incremental Static Regeneration — static but refreshed on interval' },
];

export default function RenderingIndex() {
  return (
    <div className="p-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Rendering Strategies</h1>
      <div className="space-y-4">
        {pages.map(({ href, label, desc }) => (
          <Link href={href} key={href}>
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow bg-white cursor-pointer">
              <span className="font-bold text-lg text-gray-800">{label}</span>
              <p className="text-gray-500 text-sm mt-1">{desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
