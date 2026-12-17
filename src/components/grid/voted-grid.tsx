import { Category, Action } from "@/lib/enums";
import type { Breed } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { useBreedStore, useLogStore } from "@/lib/stores";
import { PetImage } from "@/components";
import groupImages from "./group-images";

export default function VotedGrid({
  type,
  images,
}: {
  type: Category;
  images: Breed[];
}) {
  const removeBreed = useBreedStore((state) => state.removeBreed);
  const addLog = useLogStore((state) => state.addLog);

  const imageGroups = groupImages(images);

  const handleClick = (referenceImageId: string) => {
    removeBreed(referenceImageId);
    addLog({
      reference_image_id: referenceImageId,
      dateOfEditing: formatDate(new Date()),
      category: Category.Favourites,
      action: Action.RemovedFrom,
    });
  };

  return (
    <div className="mt-2 hidden w-full flex-col gap-5 sm:flex">
      {imageGroups.map(([first, second, third, fourth, fifth], index) =>
        index % 2 === 0 ? (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={first.reference_image_id}
          >
            <PetImage
              className={`col-start-1 row-span-2 row-start-1 bg-stone-300 ${!first && "invisible"}`}
              url={first?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(first.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-2 row-start-1 bg-stone-300 ${!second && "invisible"}`}
              url={second?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(second.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-3 row-start-1 bg-stone-300 ${!third && "invisible"}`}
              url={third?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(third.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-span-2 col-start-2 row-span-2 row-start-2 bg-stone-300 ${!fourth && "invisible"}`}
              url={fourth?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(fourth.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-1 row-start-3 bg-stone-300 ${!fifth && "invisible"}`}
              url={fifth?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(fifth.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
          </div>
        ) : (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={first.reference_image_id}
          >
            <PetImage
              className={`col-start-3 row-start-3 bg-stone-300 ${!first && "invisible"}`}
              url={first?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(first.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-2 row-start-3 bg-stone-300 ${!second && "invisible"}`}
              url={second?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(second.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-3 row-span-2 row-start-1 bg-stone-300 ${!third && "invisible"}`}
              url={third?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(third.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-span-2 col-start-1 row-span-2 row-start-1 bg-stone-300 ${!fourth && "invisible"}`}
              url={fourth?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(fourth.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-1 row-start-3 bg-stone-300 ${!fifth && "invisible"}`}
              url={fifth?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() => handleClick(fifth.reference_image_id)}
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
          </div>
        ),
      )}
    </div>
  );
}
