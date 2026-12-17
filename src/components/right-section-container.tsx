export default function RightSectionContainer({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="flex w-full max-w-[48.375rem] flex-col gap-2.5 lg:max-w-[42.5rem] lg:justify-self-end">
      {children}
    </div>
  );
}
