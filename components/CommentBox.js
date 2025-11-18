"use client";

import { comment } from "@/app/create-post/actions";
import { useTransition } from "react";

export default function CommentBox({ postId, comments }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div>
      {comments.map((c, i) => (
        <p key={i} className="text-sm">
          <b>@{c.user}</b>: {c.text}
        </p>
      ))}

      <form
        action={(formData) =>
          startTransition(() => comment(postId, formData))
        }
        className="mt-2 flex gap-2"
      >
        <input
          name="comment"
          placeholder="Write a comment..."
          className="border p-1 flex-1 rounded"
        />
        <button className="px-3 bg-gray-200 rounded">Send</button>
      </form>
    </div>
  );
}
