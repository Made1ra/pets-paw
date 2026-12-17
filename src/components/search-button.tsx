export default function SearchButton() {
  return (
    <button
      type="submit"
      aria-label="Search"
      className="mr-2.5 h-10 w-10 shrink-0 rounded-[0.625rem] bg-red-100 bg-[url('/search-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url(/search-white-20.svg)] focus-visible:outline-rose-600 dark:bg-rose-400 dark:bg-opacity-20 dark:hover:bg-rose-400"
    />
  );
}
