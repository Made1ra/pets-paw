export default function TextSpan({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mb-4 flex h-[3.75rem] w-full items-center rounded-[0.625rem] break-all dark:bg-white/5 ${className}`}
    >
      <span className="ml-4 border-0 border-none bg-stone-50 font-jost text-xl leading-normal font-normal text-neutral-400 outline-0 dark:bg-neutral-700/10">
        {children}
      </span>
    </div>
  );
}
