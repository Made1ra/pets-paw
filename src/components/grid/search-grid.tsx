import Link from "next/link";
import { Button, PetImage } from "@/components";
import groupImages from "./group-images";

export default function SearchGrid({
  images,
}: {
  images: {
    name: string;
    image: {
      url: string;
    };
    id: string;
  }[];
}) {
  const imageGroups = groupImages(images);

  return (
    <div className="mt-2 hidden w-full flex-col gap-5 sm:flex">
      {imageGroups.map(([first, second, third, fourth, fifth], index) =>
        index % 2 === 0 ? (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={first.id}
          >
            <PetImage
              className={`col-start-1 row-span-2 row-start-1 bg-stone-300 ${!first && "invisible"}`}
              url={first?.image?.url}
            >
              <Link href={`/breeds/${first?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {first?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-2 row-start-1 bg-stone-300 ${!second && "invisible"}`}
              url={second?.image?.url}
            >
              <Link href={`/breeds/${second?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {second?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-3 row-start-1 bg-stone-300 ${!third && "invisible"}`}
              url={third?.image?.url}
            >
              <Link href={`/breeds/${third?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {third?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-span-2 col-start-2 row-span-2 row-start-2 bg-stone-300 ${!fourth && "invisible"}`}
              url={fourth?.image?.url}
            >
              <Link href={`/breeds/${fourth?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {fourth?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-1 row-start-3 bg-stone-300 ${!fifth && "invisible"}`}
              url={fifth?.image?.url}
            >
              <Link href={`/breeds/${fifth?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {fifth?.name}
                </Button>
              </Link>
            </PetImage>
          </div>
        ) : (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={first.id}
          >
            <PetImage
              className={`col-start-3 row-start-3 bg-stone-300 ${!first && "invisible"}`}
              url={first?.image?.url}
            >
              <Link href={`/breeds/${first?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {first?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-2 row-start-3 bg-stone-300 ${!second && "invisible"}`}
              url={second?.image?.url}
            >
              <Link href={`/breeds/${second?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {second?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-3 row-span-2 row-start-1 bg-stone-300 ${!third && "invisible"}`}
              url={third?.image?.url}
            >
              <Link href={`/breeds/${third?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {third?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-span-2 col-start-1 row-span-2 row-start-1 bg-stone-300 ${!fourth && "invisible"}`}
              url={fourth?.image?.url}
            >
              <Link href={`/breeds/${fourth?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {fourth?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-1 row-start-3 bg-stone-300 ${!fifth && "invisible"}`}
              url={fifth?.image?.url}
            >
              <Link href={`/breeds/${fifth?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {fifth?.name}
                </Button>
              </Link>
            </PetImage>
          </div>
        ),
      )}
    </div>
  );
}
