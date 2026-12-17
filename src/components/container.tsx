export default function Container({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative grid min-h-screen w-full grid-cols-1 items-start justify-items-center gap-5 p-5 sm:p-[1.875rem] lg:grid-cols-[minmax(27.875rem,1fr)_minmax(0,1fr)] ${className}`}
    >
      {children}
    </div>
  );
}
