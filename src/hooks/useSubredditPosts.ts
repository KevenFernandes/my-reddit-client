import { useCallback, useEffect, useState } from "react";
import type { StatePost } from "../types/subreddit-types";
import { fetchSubredditApi } from "../api/redditApi";
import {
  removeFromLocalStorage,
  saveToLocalStorage,
} from "../utils/localStorage";

export function useSubredditPosts(subreddit: string, storageSubs: string[]) {
  const [posts, setPosts] = useState<StatePost>({});
  const [error, setError] = useState<string | null>();

  const deleteCategory = useCallback((category: string) => {
    setPosts((prev) => {
      const newPosts = { ...prev };
      delete newPosts[category];
      return newPosts;
    });
    removeFromLocalStorage("reddit", category);
  }, []);

  const fetchAndUpdate = useCallback(async (sub: string) => {
    try {
      setError(null);
      const data = await fetchSubredditApi(sub);
      saveToLocalStorage("reddit", sub);
      setPosts((prev) => ({ ...prev, [sub]: data }));
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "unknown error");
    }
  }, []);

  useEffect(() => {
    if (storageSubs?.length) {
      storageSubs.forEach(fetchAndUpdate);
    }
  }, [storageSubs, fetchAndUpdate]);

  useEffect(() => {
    const fetchAsyncApi = async (sub: string) => {
      await fetchAndUpdate(sub);
    };

    if (subreddit) {
      fetchAsyncApi(subreddit);
    }
  }, [fetchAndUpdate, subreddit]);

  return { posts, error, deleteCategory };
}
