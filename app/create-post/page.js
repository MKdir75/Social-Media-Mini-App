import { createPost } from "./actions";

export default function CreatePostPage() {
  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold">Create a Post</h1>

      <form action={createPost} className="mt-4">
        <textarea
          name="content"
          placeholder="What's on your mind?"
          className="w-full border p-3 rounded h-32"
        ></textarea>

        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
          Post
        </button>
      </form>
    </main>
  );
}
