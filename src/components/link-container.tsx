export default function LinkContainer({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="flex w-full flex-wrap items-center gap-2.5">{children}</div>
  );
}
