export type Post = {
  id: string;
  title: string;
  author: string;
  num_comments: number;
  permalink: string;
  ups: number;
};

export type PostResponse = {
  data: Post;
};

export interface StatePost {
  [subreddit: string]: Post[];
}
