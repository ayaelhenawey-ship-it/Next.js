import Image from 'next/image';
import Link from 'next/link';

export default async function UserDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const res = await fetch(`https://dummyjson.com/users/${id}`);
  const user = await res.json();

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <Link href="/users" className="text-blue-600 hover:underline mb-6 inline-block">
        &larr; Back to Users
      </Link>
      <div className="border border-gray-300 p-6 rounded-lg shadow-sm">
        <div className="flex items-center gap-6 mb-6">
          <Image src={user.image} alt={`${user.firstName} avatar`} width={100} height={100} className="rounded-full bg-gray-100" />
          <div>
            <h1 className="text-3xl font-bold">{user.firstName} {user.lastName}</h1>
            <p className="text-gray-600 text-lg">{user.company?.title || 'Employee'}</p>
          </div>
        </div>
        <div className="space-y-3 text-gray-800">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Age:</strong> {user.age}</p>
          <p><strong>Blood Group:</strong> {user.bloodGroup}</p>
        </div>
      </div>
    </div>
  );
}
