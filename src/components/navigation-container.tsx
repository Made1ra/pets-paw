export default function NavigationContainer({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex w-full flex-wrap items-center gap-y-2.5">
      {children}
    </div>
  );
}
