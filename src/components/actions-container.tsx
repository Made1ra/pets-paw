export default function ActionsContainer({
  children,
}: {
  children?: React.ReactNode;
}) {
  return (
    <div className="flex w-full flex-col items-start rounded-[1.25rem] bg-white p-5 dark:bg-opacity-5">
      {children}
    </div>
  );
}
