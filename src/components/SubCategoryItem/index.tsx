import type { Post } from "../../types/subreddit-types";

type SubCategoryItem = {
  post: Post;
};
export function SubCategoryItem({ post }: SubCategoryItem) {
  return (
    <div className="flex justify-between items-center border border-zinc-500 p-4 gap-4 relative h-30 overflow-hidden">
      <div className="bg-zinc-800 flex items-center justify-center min-w-10 h-10 relative text-zinc-300 self-start">
        <span className="absolute top-0.5 font-bold text-emerald-600 text-xs">
          ^
        </span>
        <p className="font-bold">{post.ups}</p>
      </div>
      <div className="w-full overflow-y-auto h-21">
        <h2 className="text-sm font-semibold">
          <a href={`https://www.reddit.com${post.permalink}`} target="_blank">
            {post.title}
          </a>
        </h2>
      </div>

      <span className="text-xs text-right absolute right-4 bottom-1 text-zinc-400 font-semibold">
        {post.author}
      </span>
    </div>
  );
}
