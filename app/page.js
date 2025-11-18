import PostCard from "@/components/PostCard";
import { posts } from "@/lib/db";

export default function FeedPage() {
  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Feed</h1>

      <a
        href="/create-post"
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Create Post
      </a>

      <div className="mt-6 space-y-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
}
