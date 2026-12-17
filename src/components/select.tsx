export default function Select({
  value,
  onChange,
  children,
  className,
}: {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLSelectElement>) => void;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`ml-4 h-10 cursor-pointer rounded-[0.625rem] bg-stone-50 hover:border hover:border-red-100 ${className}`}
    >
      {children}
    </select>
  );
}
