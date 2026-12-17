import Link from "next/link";
import { Button, PetImage } from "@/components";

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
  const gridPattern: Array<typeof images> = [];
  const gridSize = 5;
  for (let i = 0; i < images.length; i += gridSize) {
    gridPattern.push(images.slice(i, i + gridSize));
  }

  return (
    <div className="mt-2 hidden w-full flex-col gap-5 sm:flex">
      {gridPattern.map((_, i) =>
        i % 2 === 0 ? (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={gridPattern[i][0].id}
          >
            <PetImage
              className={`col-start-1 row-span-2 row-start-1 bg-stone-300 ${!gridPattern[i][0] && "invisible"}`}
              url={gridPattern[i][0]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][0]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][0]?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-2 row-start-1 bg-stone-300 ${!gridPattern[i][1] && "invisible"}`}
              url={gridPattern[i][1]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][1]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][1]?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-3 row-start-1 bg-stone-300 ${!gridPattern[i][2] && "invisible"}`}
              url={gridPattern[i][2]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][2]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][2]?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-span-2 col-start-2 row-span-2 row-start-2 bg-stone-300 ${!gridPattern[i][3] && "invisible"}`}
              url={gridPattern[i][3]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][3]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][3]?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-1 row-start-3 bg-stone-300 ${!gridPattern[i][4] && "invisible"}`}
              url={gridPattern[i][4]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][4]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][4]?.name}
                </Button>
              </Link>
            </PetImage>
          </div>
        ) : (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={gridPattern[i][0].id}
          >
            <PetImage
              className={`col-start-3 row-start-3 bg-stone-300 ${!gridPattern[i][0] && "invisible"}`}
              url={gridPattern[i][0]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][0]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][0]?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-2 row-start-3 bg-stone-300 ${!gridPattern[i][1] && "invisible"}`}
              url={gridPattern[i][1]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][1]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][1]?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-3 row-span-2 row-start-1 bg-stone-300 ${!gridPattern[i][2] && "invisible"}`}
              url={gridPattern[i][2]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][2]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][2]?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-span-2 col-start-1 row-span-2 row-start-1 bg-stone-300 ${!gridPattern[i][3] && "invisible"}`}
              url={gridPattern[i][3]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][3]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][3]?.name}
                </Button>
              </Link>
            </PetImage>
            <PetImage
              className={`col-start-1 row-start-3 bg-stone-300 ${!gridPattern[i][4] && "invisible"}`}
              url={gridPattern[i][4]?.image?.url}
            >
              <Link href={`/breeds/${gridPattern[i][4]?.id}`}>
                <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                  {gridPattern[i][4]?.name}
                </Button>
              </Link>
            </PetImage>
          </div>
        ),
      )}
    </div>
  );
}
