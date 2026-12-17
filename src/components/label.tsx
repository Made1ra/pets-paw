export default function Label({ children }: { children?: React.ReactNode }) {
  return (
    <label className="ml-4 w-28 font-jost text-[0.625rem] leading-[1.125rem] font-medium text-neutral-400 uppercase">
      {children}
    </label>
  );
}
