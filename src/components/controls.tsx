import { Category, Action } from "@/lib/enums";
import { useBreedStore, useLogStore } from "@/lib/stores";
import { formatDate } from "@/lib/utils";
import { DislikeButton, FavouriteButton, LikeButton } from "@/components";

export default function Controls({
  referenceImageId,
  url,
  onLikeDislikeClick,
}: {
  referenceImageId: string;
  url: string;
  onLikeDislikeClick: () => void;
}) {
  const breeds = useBreedStore((state) => state.breeds);
  const addBreed = useBreedStore((state) => state.addBreed);
  const removeBreed = useBreedStore((state) => state.removeBreed);
  const addLog = useLogStore((state) => state.addLog);

  const handleClick = (category: Category) => {
    const savedBreed = breeds.find(
      (breed) => breed.reference_image_id === referenceImageId,
    );
    if (!savedBreed) {
      addBreed({
        reference_image_id: referenceImageId,
        dateOfEditing: formatDate(new Date()),
        category,
        url,
      });

      addLog({
        reference_image_id: referenceImageId,
        dateOfEditing: formatDate(new Date()),
        category,
        action: Action.AddedTo,
      });
    } else if (savedBreed.category !== category) {
      removeBreed(referenceImageId);

      addLog({
        reference_image_id: referenceImageId,
        dateOfEditing: formatDate(new Date()),
        category,
        action: Action.RemovedFrom,
      });

      addBreed({
        reference_image_id: referenceImageId,
        dateOfEditing: formatDate(new Date()),
        category,
        url,
      });

      addLog({
        reference_image_id: referenceImageId,
        dateOfEditing: formatDate(new Date()),
        category,
        action: Action.AddedTo,
      });
    } else {
      removeBreed(referenceImageId);

      addLog({
        reference_image_id: referenceImageId,
        dateOfEditing: formatDate(new Date()),
        category,
        action: Action.RemovedFrom,
      });
    }

    if (category === Category.Likes || category === Category.Dislikes) {
      onLikeDislikeClick();
    }
  };

  return (
    <div className="m-4 flex h-11 w-[11.125rem] flex-shrink-0 items-center justify-center sm:h-20 sm:w-64">
      <LikeButton onClick={() => handleClick(Category.Likes)} />
      <FavouriteButton onClick={() => handleClick(Category.Favourites)} />
      <DislikeButton onClick={() => handleClick(Category.Dislikes)} />
    </div>
  );
}
