import type { Post, PostResponse } from "../types/subreddit-types";

export async function fetchSubredditApi(subreddit: string): Promise<Post[]> {
  const url = `/api-reddit/r/${subreddit}/hot.json?limit=10`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Não achamos o que você queria :(");
  const data = await response.json();

  return data.data.children.map((post: PostResponse) => {
    return {
      id: post.data.id,
      title: post.data.title,
      author: post.data.author,
      num_comments: post.data.num_comments,
      permalink: post.data.permalink,
      ups: post.data.ups,
    };
  });
}
