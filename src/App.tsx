"use client ";

import { useRef, useState } from "react";
import { SubredditPosts } from "./components/SubredditPosts";

function App() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [subreddit, setSubreddit] = useState<string>();
  const [storageSubs] = useState<string[]>(() => {
    const storage = localStorage.getItem("reddit");
    return storage ? JSON.parse(storage) : [];
  });

  function handleSubreddit() {
    setSubreddit(inputRef.current?.value || "");
  }

  return (
    <div className="min-h-screen w-full">
      <section className="min-h-screen max-w-5xl mx-auto my-auto px-4">
        <div className="flex justify-center items-center py-4">
          <input
            className="bg-yellow-50 w-[80%] md:w-[40%] rounded-l-md pl-2 py-2 outline-2 outline-amber-300 -outline-offset-2"
            type="text"
            name="subreddit"
            ref={inputRef}
            id="subreddit"
            placeholder="pesquise um novo subreddit"
          />
          <button
            onClick={handleSubreddit}
            title="Adicionar no subreddit"
            className="bg-amber-300 rounded-r-md py-2 px-3 flex cursor-pointer font-semibold h-full"
          >
            <span className="hidden md:block">Adicionar</span>
            <div className="min-h-6 flex items-center justify-center relative md:hidden">
              <div className="w-3 h-0.5 bg-zinc-600 left-0 absolute"></div>
              <div className="w-3 h-0.5 rotate-90 bg-zinc-600"></div>
            </div>
          </button>
        </div>
        <div>
          <SubredditPosts
            subreddit={subreddit || ""}
            storageSubs={storageSubs}
          />
        </div>
      </section>
    </div>
  );
}

export default App;
