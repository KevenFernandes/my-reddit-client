export function saveToLocalStorage(key: string, subreddit: string): void {
  const storage = localStorage.getItem(key);
  const subreddits: string[] = storage ? JSON.parse(storage) : [];

  if (!subreddits.includes(subreddit)) {
    subreddits.push(subreddit);
    localStorage.setItem(key, JSON.stringify(subreddits));
  }
}

export function removeFromLocalStorage(key: string, subreddit: string): void {
  const storage = localStorage.getItem(key);

  if (storage) {
    const subreddits: string[] = JSON.parse(storage);

    const filtered = subreddits.filter((sub) => sub !== subreddit);

    localStorage.setItem(key, JSON.stringify(filtered));
  }
}
