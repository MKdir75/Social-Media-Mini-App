import { posts } from "@/lib/db";

export default function ProfilePage({ params }) {
  const { username } = params;
  const userPosts = posts.filter(p => p.user === username);

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold">@{username}</h1>

      <div className="mt-6 space-y-4">
        {userPosts.map((post) => (
          <div key={post.id} className="border p-4 rounded shadow">
            {post.content}
          </div>
        ))}
      </div>
    </main>
  );
}
