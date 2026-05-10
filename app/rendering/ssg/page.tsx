interface Post {
  id: number;
  title: string;
}

export default async function SSGPage() {
  const res = await fetch('https://dummyjson.com/posts?limit=5');
  const data = await res.json();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Static Site Generation (SSG)</h1>
      <ul className="space-y-3">
        {data.posts.map((post: Post) => (
          <li key={post.id} className="p-4 border rounded shadow-sm hover:bg-gray-50 transition-colors">
            {post.title}
          </li>
        ))}
      </ul>
    </div>
  );
}