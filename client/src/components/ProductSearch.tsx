"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function ProductSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isExpanded, setIsExpanded] = useState(false);
  const [search, setSearch] = useState(searchParams.get("search") ?? "");

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams(searchParams.toString());
    const trimmedSearch = search.trim();

    if (trimmedSearch) {
      params.set("search", trimmedSearch);
    } else {
      params.delete("search");
    }

    // Start from page 1 after searching.
    params.delete("page");

    const queryString = params.toString();

    router.push(`/collections${queryString ? `?${queryString}` : ""}`, {
      scroll: false,
    });
  }

  function handleClose() {
    setIsExpanded(false);
    setSearch("");

    const params = new URLSearchParams(searchParams.toString());
    params.delete("search");
    params.delete("page");

    const queryString = params.toString();

    router.push(`/collections${queryString ? `?${queryString}` : ""}`, {
      scroll: false,
    });
  }

  return (
    <div className="w-full flex items-center">
      {/* Mobile Search - Always Visible */}
      <form
        onSubmit={handleSearch}
        className="w-full flex items-center gap-2 sm:hidden"
      >
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search fragrances..."
          className="w-full border-b border-[#c5ac63] bg-transparent px-2 py-2 text-xs text-[#29251f] outline-none placeholder:text-[#71695e]"
        />

        <button
          type="submit"
          aria-label="Submit search"
          className="text-[#67432f] transition-colors hover:text-[#77752f]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </button>
      </form>

      {/* Desktop Search - Expandable */}
      <div className="hidden w-full items-center justify-end sm:flex">
        {isExpanded ? (
          <form
            onSubmit={handleSearch}
            className="w-full flex items-center justify-end gap-2"
          >
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search fragrances..."
              autoFocus
              className="w-52 border-b border-[#c5ac63] bg-transparent px-2 py-2 text-xs text-[#29251f] outline-none placeholder:text-[#71695e]"
            />

            <button
              type="submit"
              aria-label="Submit search"
              className="text-[#67432f] cursor-pointer"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close search"
              className="text-[#67432f] cursor-pointer"
            >
              ✕
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => setIsExpanded(true)}
            aria-label="Open product search"
            className="text-[#67432f] transition-colors hover:text-[#77752f] cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
