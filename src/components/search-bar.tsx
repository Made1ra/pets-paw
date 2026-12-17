import Form from "next/form";

import { SearchButton, TextInput } from "@/components";

export default function SearchBar({ term = "" }: { term?: string }) {
  return (
    <Form
      action="/search"
      role="search"
      className="flex h-[3.75rem] min-w-0 items-center rounded-[1.25rem] bg-white ring-inset focus-within:ring-2 focus-within:ring-rose-400 hover:ring-2 hover:ring-red-100 focus-within:hover:ring-rose-400 dark:bg-opacity-5 max-sm:order-last max-sm:w-full sm:flex-1"
    >
      <TextInput key={term} defaultValue={term} />
      <SearchButton />
    </Form>
  );
}
