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
      className={`h-10 min-w-0 cursor-pointer appearance-none rounded-[0.625rem] bg-[url(/dropdown-12.svg)] bg-position-[right_0.625rem_center] bg-no-repeat py-2 pr-8 pl-2.5 text-base hover:inset-ring-2 hover:inset-ring-red-100 forced-colors:appearance-auto forced-colors:bg-none ${className}`}
    >
      {children}
    </select>
  );
}
