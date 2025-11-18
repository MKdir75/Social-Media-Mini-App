"use client";

import { like } from "@/app/create-post/actions";
import CommentBox from "./CommentBox";
import { useTransition } from "react";

export default function PostCard({ post }) {
  let [isPending, startTransition] = useTransition();

  return (
    <div className="border p-4 rounded shadow">
      <p className="font-semibold">@{post.user}</p>
      <p className="my-2">{post.content}</p>

      <button
        onClick={() => startTransition(() => like(post.id))}
        className="text-blue-600"
      >
        ❤️ {post.likes}
      </button>

      <div className="mt-4">
        <CommentBox postId={post.id} comments={post.comments} />
      </div>
    </div>
  );
}
