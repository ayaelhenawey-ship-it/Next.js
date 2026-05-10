'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signIn, signOut, useSession } from 'next-auth/react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/products', label: 'Products' },
  { href: '/users', label: 'Users' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <nav className="flex items-center gap-6 p-4 bg-gray-800 text-white flex-wrap justify-center">
      {navLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={`hover:text-gray-300 transition-colors text-sm font-medium ${
            pathname === href ? 'text-white underline underline-offset-4' : 'text-gray-400'
          }`}
        >
          {label}
        </Link>
      ))}

      <div className="flex items-center gap-3 ml-4">
        {session?.user && (
          <span className="text-sm text-gray-300">
            👋 Hello,{' '}
            <span className="font-semibold text-white">{session.user.name}</span>
          </span>
        )}

        {session ? (
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm font-medium transition"
          >
            Sign Out
          </button>
        ) : (
          <button
            onClick={() => signIn()}
            className="bg-white text-gray-800 hover:bg-gray-100 px-3 py-1 rounded-md text-sm font-medium transition"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}