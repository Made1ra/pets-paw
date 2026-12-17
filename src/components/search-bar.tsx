"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import { SearchButton, TextInput } from "@/components";

export default function SearchBar({
  onSearch,
}: {
  onSearch?: (searchTerm: string) => void;
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchTerm);
    }
  };

  return (
    <Link
      href="/search"
      className="flex min-w-0 max-sm:order-last max-sm:w-full sm:flex-1"
    >
      <div className="flex h-[3.75rem] w-full items-center justify-between rounded-[1.25rem] bg-white hover:border-2 hover:border-red-100 active:border-2 active:border-rose-400 dark:bg-opacity-5">
        <TextInput
          value={searchTerm}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            setSearchTerm(event.target.value)
          }
          onKeyDown={(event) => event.key === "Enter" && handleSearch()}
        />
        <SearchButton onClick={handleSearch} />
      </div>
    </Link>
  );
}
