export default function ToggleButton({ onClick }: { onClick: () => void }) {
  return (
    <div onClick={onClick} className="relative h-6 w-11 cursor-pointer">
      <div className="absolute top-0 left-0 h-6 w-11 rounded-[3.125rem] bg-red-100 dark:bg-rose-400/20" />
      <div className="absolute top-1 left-6 h-4 w-4 rounded-[2.5rem] bg-rose-400 dark:left-1" />
    </div>
  );
}
