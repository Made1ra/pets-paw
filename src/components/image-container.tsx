export default function ImageContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid w-full grid-rows-[auto_1.875rem_1.875rem] justify-items-center sm:grid-rows-[auto_3rem_3rem]">
      {children}
    </div>
  );
}
