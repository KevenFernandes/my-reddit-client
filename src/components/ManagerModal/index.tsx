import { useState } from "react";

type ManagerModalProps = {
  deleteCategory: (category: string) => void;
  category: string;
};

export function ManagerModal({ deleteCategory, category }: ManagerModalProps) {
  const [showModal, setShowModal] = useState<boolean>(false);

  return (
    <>
      <button
        onClick={() => setShowModal((prev) => !prev)}
        className="flex flex-col gap-0.5  cursor-pointer px-4 py-2"
      >
        <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
        <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
        <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
      </button>
      {showModal && (
        <div
          className={`${showModal ? "flex" : "hidden"} absolute -bottom-9 right-3 flex-col gap-2 bg-white rounded-md z-50 text-zinc-900 min-w-30 overflow-hidden`}
        >
          <button
            className="w-full cursor-pointer hover:bg-zinc-400 p-2 transition-all border-2 border-zinc-500 rounded-md"
            onClick={() => deleteCategory(category)}
          >
            delete
          </button>
        </div>
      )}
    </>
  );
}
