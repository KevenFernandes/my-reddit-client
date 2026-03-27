import { ManagerModal } from "../ManagerModal";
import { useSubredditPosts } from "../../hooks/useSubredditPosts";
import { removeFromLocalStorage } from "../../utils/localStorage";
import { SubCategoryItem } from "../SubCategoryItem";

type SubredditPostsProps = {
  subreddit: string;
  storageSubs: string[];
};

export function SubredditPosts({
  subreddit,
  storageSubs,
}: SubredditPostsProps) {
  const { posts, error, deleteCategory } = useSubredditPosts(
    subreddit,
    storageSubs,
  );

  const handleDeleteCategory = (category: string) => {
    deleteCategory(category);
    removeFromLocalStorage("reddit", category);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 text-zinc-600 gap-2">
      {error && <span className="text-red-400 text-sm mx-auto">{error}</span>}
      {Object.entries(posts).map(([category, listOfPosts]) => {
        return (
          <div key={category} className="my-6">
            <div className="flex justify-between items-center relative">
              <h1 className="text-zinc-900 text-2xl pb-2 uppercase font-mono">
                {category}
              </h1>
              <ManagerModal
                deleteCategory={handleDeleteCategory}
                category={category}
              />
            </div>
            <div className="flex flex-col gap-2">
              {listOfPosts.map((post) => (
                <SubCategoryItem key={post.id} post={post} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
