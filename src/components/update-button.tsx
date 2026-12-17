export default function UpdateButton({ onClick }: { onClick: () => void }) {
  return (
    <div
      className="flex h-10 w-10 shrink-0 cursor-pointer rounded-[0.625rem] bg-white bg-[url('/update-20.svg')] bg-center bg-no-repeat p-4 hover:bg-rose-400 hover:bg-[url('/update-white-20.svg')] max-sm:w-full dark:bg-stone-900 dark:hover:bg-rose-400"
      onClick={onClick}
    />
  );
}
