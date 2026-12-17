export default function RightContent({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="hidden w-full max-w-[42.5rem] justify-self-end lg:block">
      {children}
    </div>
  );
}
