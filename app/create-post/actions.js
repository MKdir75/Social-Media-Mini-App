"use server";

import { addPost, likePost, addComment } from "@/lib/db";

export async function createPost(formData) {
  const content = formData.get("content");
  if (!content) return;

  addPost({
    id: Date.now(),
    user: "demoUser",
    content,
    likes: 0,
    comments: []
  });
}

export async function like(postId) {
  likePost(postId);
}

export async function comment(postId, formData) {
  const text = formData.get("comment");
  addComment(postId, { user: "demoUser", text });
}
