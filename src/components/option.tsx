export default function Option({
  children,
}: {
  children?: string;
  value?: string;
}) {
  return (
    <option className="text-base leading-normal font-normal text-neutral-400">
      {children}
    </option>
  );
}
