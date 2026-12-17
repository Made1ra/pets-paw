export default function TextInput({
  value,
  onChange,
  onKeyDown,
}: {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}) {
  return (
    <input
      placeholder="Search for breeds by name"
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      className="min-w-0 flex-1 pl-4 font-jost text-xl font-normal leading-[1.875rem] text-neutral-400 outline-0 active:text-stone-900 dark:bg-neutral-700 dark:bg-opacity-5"
    />
  );
}
