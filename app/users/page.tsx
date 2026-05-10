import Image from 'next/image';
import Link from 'next/link';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  image: string;
}

export default async function Users() {
  const res = await fetch('https://dummyjson.com/users');
  const data = await res.json();
  const users: User[] = data.users;

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Users List</h1>
      <div>
        {users.map((user) => (
          <Link href={`/users/${user.id}`} key={user.id}>
            <div className="border border-gray-400 p-4 mb-4 hover:bg-gray-100 cursor-pointer transition-colors">
              <Image src={user.image} alt="avatar" width={80} height={80} />
              <h2 className="text-lg font-bold mt-2">Name: {user.firstName} {user.lastName}</h2>
              <p className="text-gray-700">Email: {user.email}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
