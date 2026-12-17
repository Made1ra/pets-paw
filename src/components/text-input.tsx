export default function TextInput({ defaultValue }: { defaultValue: string }) {
  return (
    <input
      type="search"
      name="q"
      aria-label="Search for breeds by name"
      placeholder="Search for breeds by name"
      defaultValue={defaultValue}
      required
      pattern=".*\S.*"
      className="min-w-0 flex-1 bg-transparent pl-4 font-jost text-xl font-normal leading-[1.875rem] text-stone-900 placeholder:text-neutral-400 focus:outline-none dark:text-white [&::-webkit-search-cancel-button]:hidden"
    />
  );
}
