import Link from "next/link";

import { Category, Action } from "@/lib/enums";
import { useBreedStore, useLogStore } from "@/lib/stores";
import { formatDate } from "@/lib/utils";
import { Button, PetImage, SmallFavouriteButton } from "@/components";

export default function Grid({
  type,
  breedsImages,
  galleryImages,
}: {
  type: "Breeds" | "Gallery";
  breedsImages: {
    id: string;
    url: string;
    breeds: {
      name?: string;
      id: string;
    }[];
  }[];
  galleryImages: {
    id: string;
    url: string;
    breeds?: {
      reference_image_id: string;
      id: string;
      name?: string;
    }[];
  }[];
}) {
  const breeds = useBreedStore((state) => state.breeds);

  const addBreed = useBreedStore((state) => state.addBreed);

  const removeBreed = useBreedStore((state) => state.removeBreed);

  const addLog = useLogStore((state) => state.addLog);

  let images = [];
  if (type === "Breeds") {
    images = breedsImages;
  } else {
    images = galleryImages;
  }

  const gridPattern: Array<typeof images> = [];
  const gridSize = 5;
  for (let i = 0; i < images.length; i += gridSize) {
    gridPattern.push(images.slice(i, i + gridSize));
  }

  const handleClick = (id: string, url: string) => {
    const filteredBreeds = breeds.find((breed) => breed.url === url);
    if (!filteredBreeds) {
      addBreed({
        reference_image_id: id,
        dateOfEditing: formatDate(new Date()),
        category: Category.Favourites,
        url,
      });

      addLog({
        reference_image_id: id,
        dateOfEditing: formatDate(new Date()),
        category: Category.Favourites,
        action: Action.AddedTo,
      });
    } else {
      removeBreed(filteredBreeds.reference_image_id);

      addLog({
        reference_image_id: filteredBreeds.reference_image_id,
        dateOfEditing: formatDate(new Date()),
        category: Category.Favourites,
        action: Action.RemovedFrom,
      });
    }
  };

  return (
    <div className="mt-2 hidden w-full flex-col gap-5 sm:flex">
      {gridPattern.map((_, i) =>
        i % 2 === 0 ? (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={gridPattern[i][0].id}
          >
            <PetImage
              className="col-start-1 row-span-2 row-start-1 bg-stone-300"
              url={gridPattern[i][0]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][0].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][0].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][0].breeds?.[0]?.name || ""}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][0] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][0].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][0].id, gridPattern[i][0].url)
                  }
                />
              )}
            </PetImage>
            <PetImage
              className="col-span-2 col-start-2 row-span-2 row-start-2 bg-stone-300"
              url={gridPattern[i][1]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][1].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][1].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][1].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][1] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][1].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][1].id, gridPattern[i][1].url)
                  }
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-2 row-start-1 bg-stone-300"
              url={gridPattern[i][2]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][2].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][2].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][2].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][2] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][2].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][2].id, gridPattern[i][2].url)
                  }
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-1 row-start-3 bg-stone-300"
              url={gridPattern[i][3]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][3].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][3].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][3].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][3] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][3].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][3].id, gridPattern[i][3].url)
                  }
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-3 row-start-1 bg-stone-300"
              url={gridPattern[i][4]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][4].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][4].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][4].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][4] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][4].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][4].id, gridPattern[i][4].url)
                  }
                />
              )}
            </PetImage>
          </div>
        ) : (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={gridPattern[i][0].id}
          >
            <PetImage
              className="col-start-3 row-span-2 row-start-1 bg-stone-300"
              url={gridPattern[i][0]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][0].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][0].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][0].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][0] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][0].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][0].id, gridPattern[i][0].url)
                  }
                />
              )}
            </PetImage>
            <PetImage
              className="col-span-2 col-start-1 row-span-2 row-start-1 bg-stone-300"
              url={gridPattern[i][1]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][1].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][1].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][1].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][1] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][1].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][1].id, gridPattern[i][1].url)
                  }
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-2 row-start-3 bg-stone-300"
              url={gridPattern[i][2]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][2].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][2].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][2].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][2] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][2].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][2].id, gridPattern[i][2].url)
                  }
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-3 row-start-3 bg-stone-300"
              url={gridPattern[i][3]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][3].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][3].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][3].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][3] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][3].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][3].id, gridPattern[i][3].url)
                  }
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-1 row-start-3 bg-stone-300"
              url={gridPattern[i][4]?.url ?? ""}
            >
              {type === "Breeds" && gridPattern[i][4].breeds?.[0] && (
                <Link href={`/breeds/${gridPattern[i][4].breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {gridPattern[i][4].breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && gridPattern[i][4] && (
                <SmallFavouriteButton
                  isFavourite={
                    breeds.find((b) => b.url === gridPattern[i][4].url) !==
                    undefined
                  }
                  onClick={() =>
                    handleClick(gridPattern[i][4].id, gridPattern[i][4].url)
                  }
                />
              )}
            </PetImage>
          </div>
        ),
      )}
    </div>
  );
}
