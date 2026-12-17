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
      className="min-w-0 flex-1 bg-transparent pl-4 font-jost text-xl leading-[1.875rem] font-normal text-stone-900 placeholder:text-neutral-400 focus:outline-hidden dark:text-white [&::-webkit-search-cancel-button]:hidden"
    />
  );
}
