// ✅ هذا Server Component — لا يحتاج 'use client'
// يتم استخدامه جوه Navbar اللي هو Client Component
// الطريقة الصح: يتم تمريره كـ children أو import مباشر في Next.js App Router
// Next.js بيعرف يفصل بينهم في الـ bundle تلقائياً

import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export default async function UserGreeting() {
  const session = await getServerSession(authOptions);

  if (!session?.user) return null;

  return (
    <span className="text-sm text-gray-300">
      👋 Hello, <span className="font-semibold text-white">{session.user.name}</span>
    </span>
  );
}
