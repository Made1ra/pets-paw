import Link from "next/link";

import { Category, Action } from "@/lib/enums";
import { useBreedStore, useLogStore } from "@/lib/stores";
import { formatDate } from "@/lib/utils";
import { Button, PetImage, SmallFavouriteButton } from "@/components";
import groupImages from "./group-images";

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

  const imageGroups =
    type === "Breeds" ? groupImages(breedsImages) : groupImages(galleryImages);

  const handleClick = (id: string, url: string) => {
    const savedBreed = breeds.find((breed) => breed.url === url);
    if (!savedBreed) {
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
      removeBreed(savedBreed.reference_image_id);

      addLog({
        reference_image_id: savedBreed.reference_image_id,
        dateOfEditing: formatDate(new Date()),
        category: Category.Favourites,
        action: Action.RemovedFrom,
      });
    }
  };

  return (
    <div className="mt-2 hidden w-full flex-col gap-5 sm:flex">
      {imageGroups.map(([first, second, third, fourth, fifth], index) =>
        index % 2 === 0 ? (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={first.id}
          >
            <PetImage
              className="col-start-1 row-span-2 row-start-1 bg-stone-300"
              url={first?.url ?? ""}
            >
              {type === "Breeds" && first?.breeds?.[0] && (
                <Link href={`/breeds/${first.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {first.breeds?.[0]?.name || ""}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && first && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === first.url)}
                  onClick={() => handleClick(first.id, first.url)}
                />
              )}
            </PetImage>
            <PetImage
              className="col-span-2 col-start-2 row-span-2 row-start-2 bg-stone-300"
              url={second?.url ?? ""}
            >
              {type === "Breeds" && second?.breeds?.[0] && (
                <Link href={`/breeds/${second.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {second.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && second && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === second.url)}
                  onClick={() => handleClick(second.id, second.url)}
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-2 row-start-1 bg-stone-300"
              url={third?.url ?? ""}
            >
              {type === "Breeds" && third?.breeds?.[0] && (
                <Link href={`/breeds/${third.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {third.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && third && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === third.url)}
                  onClick={() => handleClick(third.id, third.url)}
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-1 row-start-3 bg-stone-300"
              url={fourth?.url ?? ""}
            >
              {type === "Breeds" && fourth?.breeds?.[0] && (
                <Link href={`/breeds/${fourth.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {fourth.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && fourth && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === fourth.url)}
                  onClick={() => handleClick(fourth.id, fourth.url)}
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-3 row-start-1 bg-stone-300"
              url={fifth?.url ?? ""}
            >
              {type === "Breeds" && fifth?.breeds?.[0] && (
                <Link href={`/breeds/${fifth.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {fifth.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && fifth && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === fifth.url)}
                  onClick={() => handleClick(fifth.id, fifth.url)}
                />
              )}
            </PetImage>
          </div>
        ) : (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={first.id}
          >
            <PetImage
              className="col-start-3 row-span-2 row-start-1 bg-stone-300"
              url={first?.url ?? ""}
            >
              {type === "Breeds" && first?.breeds?.[0] && (
                <Link href={`/breeds/${first.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {first.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && first && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === first.url)}
                  onClick={() => handleClick(first.id, first.url)}
                />
              )}
            </PetImage>
            <PetImage
              className="col-span-2 col-start-1 row-span-2 row-start-1 bg-stone-300"
              url={second?.url ?? ""}
            >
              {type === "Breeds" && second?.breeds?.[0] && (
                <Link href={`/breeds/${second.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {second.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && second && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === second.url)}
                  onClick={() => handleClick(second.id, second.url)}
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-2 row-start-3 bg-stone-300"
              url={third?.url ?? ""}
            >
              {type === "Breeds" && third?.breeds?.[0] && (
                <Link href={`/breeds/${third.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {third.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && third && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === third.url)}
                  onClick={() => handleClick(third.id, third.url)}
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-3 row-start-3 bg-stone-300"
              url={fourth?.url ?? ""}
            >
              {type === "Breeds" && fourth?.breeds?.[0] && (
                <Link href={`/breeds/${fourth.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {fourth.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && fourth && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === fourth.url)}
                  onClick={() => handleClick(fourth.id, fourth.url)}
                />
              )}
            </PetImage>
            <PetImage
              className="col-start-1 row-start-3 bg-stone-300"
              url={fifth?.url ?? ""}
            >
              {type === "Breeds" && fifth?.breeds?.[0] && (
                <Link href={`/breeds/${fifth.breeds?.[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {fifth.breeds?.[0]?.name}
                  </Button>
                </Link>
              )}
              {type === "Gallery" && fifth && (
                <SmallFavouriteButton
                  isFavourite={breeds.some(({ url }) => url === fifth.url)}
                  onClick={() => handleClick(fifth.id, fifth.url)}
                />
              )}
            </PetImage>
          </div>
        ),
      )}
    </div>
  );
}
