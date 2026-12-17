import Image from "next/image";

export default function GirlAndPet() {
  return (
    <div className="relative aspect-[680/840] w-full">
      <div className="absolute inset-0 rounded-[1.25rem] bg-red-100 dark:bg-stone-50 dark:bg-opacity-10" />
      <Image
        className="absolute right-[-1.875rem] top-1/2 z-20 h-auto w-[114%] max-w-none -translate-y-1/2"
        src="/girl-and-pet.svg"
        alt="Girl and pet"
        width={775}
        height={900}
      />
    </div>
  );
}
