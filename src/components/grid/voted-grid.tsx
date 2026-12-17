import { Category, Action } from "@/lib/enums";
import type { Breed } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { useBreedStore, useLogStore } from "@/lib/stores";
import { PetImage } from "@/components";

export default function VotedGrid({
  type,
  images,
}: {
  type: Category;
  images: Breed[];
}) {
  const removeBreed = useBreedStore((state) => state.removeBreed);
  const addLog = useLogStore((state) => state.addLog);

  const gridPattern: Array<typeof images> = [];
  const gridSize = 5;
  for (let i = 0; i < images.length; i += gridSize) {
    gridPattern.push(images.slice(i, i + gridSize));
  }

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
      {gridPattern.map((_, i) =>
        i % 2 === 0 ? (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={gridPattern[i][0].reference_image_id}
          >
            <PetImage
              className={`col-start-1 row-span-2 row-start-1 bg-stone-300 ${!gridPattern[i][0] && "invisible"}`}
              url={gridPattern[i][0]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][0].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-2 row-start-1 bg-stone-300 ${!gridPattern[i][1] && "invisible"}`}
              url={gridPattern[i][1]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][1].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-3 row-start-1 bg-stone-300 ${!gridPattern[i][2] && "invisible"}`}
              url={gridPattern[i][2]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][2].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-span-2 col-start-2 row-span-2 row-start-2 bg-stone-300 ${!gridPattern[i][3] && "invisible"}`}
              url={gridPattern[i][3]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][3].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-1 row-start-3 bg-stone-300 ${!gridPattern[i][4] && "invisible"}`}
              url={gridPattern[i][4]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][4].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
          </div>
        ) : (
          <div
            className="grid w-full grid-cols-3 grid-rows-[repeat(3,8.75rem)] gap-5"
            key={gridPattern[i][0].reference_image_id}
          >
            <PetImage
              className={`col-start-3 row-start-3 bg-stone-300 ${!gridPattern[i][0] && "invisible"}`}
              url={gridPattern[i][0]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][0].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-2 row-start-3 bg-stone-300 ${!gridPattern[i][1] && "invisible"}`}
              url={gridPattern[i][1]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][1].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-3 row-span-2 row-start-1 bg-stone-300 ${!gridPattern[i][2] && "invisible"}`}
              url={gridPattern[i][2]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][2].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-span-2 col-start-1 row-span-2 row-start-1 bg-stone-300 ${!gridPattern[i][3] && "invisible"}`}
              url={gridPattern[i][3]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][3].reference_image_id)
                  }
                  className="absolute z-10 h-10 w-10 rounded-[0.625rem] bg-white bg-[url('/fav-color-20.svg')] bg-center bg-no-repeat hover:bg-rose-400 hover:bg-[url('/fav-full-white-20.svg')]"
                />
              )}
            </PetImage>
            <PetImage
              className={`col-start-1 row-start-3 bg-stone-300 ${!gridPattern[i][4] && "invisible"}`}
              url={gridPattern[i][4]?.url}
            >
              {type === Category.Favourites && (
                <div
                  onClick={() =>
                    handleClick(gridPattern[i][4].reference_image_id)
                  }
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
