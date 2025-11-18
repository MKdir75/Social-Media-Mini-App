export let posts = [
  {
    id: 1,
    user: "john",
    content: "Hello world!",
    likes: 2,
    comments: [{ user: "anna", text: "Nice!" }]
  }
];

export function addPost(post) {
  posts.unshift(post);
}

export function likePost(id) {
  const post = posts.find(p => p.id === id);
  if (post) post.likes++;
}

export function addComment(id, comment) {
  const post = posts.find(p => p.id === id);
  if (post) post.comments.push(comment);
}
