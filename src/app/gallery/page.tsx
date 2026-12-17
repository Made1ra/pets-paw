"use client";

import { useState, type ChangeEvent } from "react";
import { usePathname } from "next/navigation";

import {
  useBreedsQuery,
  useGalleryImagesQuery,
  type GalleryFilters,
} from "@/hooks";
import { Category, Action } from "@/lib/enums";
import { formatDate } from "@/lib/utils";
import { useBreedStore, useLogStore } from "@/lib/stores";
import {
  ActionsContainer,
  Burger,
  Container,
  Grid,
  Label,
  LargeTextButton,
  LeftSection,
  LinkContainer,
  Modal,
  NavigationContainer,
  Option,
  PetImage,
  RightSectionContainer,
  SearchBar,
  Select,
  Smiles,
  SmallFavouriteButton,
  SmallLink,
  UpdateButton,
  UploadButton,
} from "@/components";

type GalleryImage = {
  id: string;
  url: string;
  breeds?: { reference_image_id: string; id: string; name?: string }[];
};

export default function Gallery() {
  const breeds = useBreedStore((state) => state.breeds);

  const addBreed = useBreedStore((state) => state.addBreed);

  const removeBreed = useBreedStore((state) => state.removeBreed);

  const addLog = useLogStore((state) => state.addLog);

  const [order, setOrder] = useState("Random");
  const [type, setType] = useState("Static");
  const [breedValue, setBreedValue] = useState("None");
  const [value, setValue] = useState("5 items per page");
  const [appliedFilters, setAppliedFilters] = useState<GalleryFilters>({
    order: "Random",
    type: "Static",
    breedValue: "None",
    value: "5 items per page",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const breedsQuery = useBreedsQuery();
  const allBreeds = breedsQuery.data ?? [];
  const selectedBreedId =
    allBreeds.find((breed) => breed.name === appliedFilters.breedValue)?.id ??
    "";
  const imagesQuery = useGalleryImagesQuery(
    appliedFilters,
    selectedBreedId,
    breedsQuery.isSuccess,
  );
  const searchedBreeds = (imagesQuery.data ?? []).map((image) => ({
    ...image,
    breeds: image.breeds ?? [],
  }));

  const pathname = usePathname();

  const openModal = () => {
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "auto";
  };

  const handleUploadButtonClick = () => {
    const nextFilters = { order, type, breedValue, value };
    const unchanged =
      order === appliedFilters.order &&
      type === appliedFilters.type &&
      breedValue === appliedFilters.breedValue &&
      value === appliedFilters.value;
    setAppliedFilters(nextFilters);
    if (unchanged) {
      void imagesQuery.refetch();
    }
  };

  const handleBreedValueChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setBreedValue(event.target.value);
  };

  const handleOrderChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setOrder(event.target.value);
  };

  const handleTypeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setType(event.target.value);
  };

  const handleValueChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setValue(event.target.value);
  };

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
    <>
      {isModalOpen && (
        <div className="fixed inset-0 z-20 bg-stone-900 bg-opacity-60" />
      )}
      <Container>
        <LeftSection isActive={pathname === "/gallery" ? 3 : 4} />
        <RightSectionContainer>
          <LinkContainer>
            <Burger isActive={pathname === "/gallery" ? 3 : 4} />
            <SearchBar />
            <Smiles />
          </LinkContainer>
          <ActionsContainer>
            <NavigationContainer>
              <SmallLink />
              <LargeTextButton>GALLERY</LargeTextButton>
              <UploadButton onClick={openModal} />
            </NavigationContainer>
            <div className="mb-5 flex w-full flex-wrap rounded-[1.25rem] bg-stone-50 py-4 pr-4 dark:bg-white dark:bg-opacity-5">
              <div className="flex w-full max-sm:flex-col max-sm:items-center max-sm:justify-center">
                <div className="flex w-1/2 flex-col max-sm:w-full">
                  <Label>ORDER</Label>
                  <Select
                    value={order}
                    onChange={handleOrderChange}
                    className="bg-white dark:bg-stone-900 dark:text-white"
                  >
                    <Option>Random</Option>
                    <Option>Desc</Option>
                    <Option>Asc</Option>
                  </Select>
                </div>
                <div className="flex w-1/2 flex-col max-sm:mt-4 max-sm:w-full">
                  <Label>TYPE</Label>
                  <Select
                    value={type}
                    onChange={handleTypeChange}
                    className="bg-white dark:bg-stone-900 dark:text-white"
                  >
                    <Option>All</Option>
                    <Option>Static</Option>
                    <Option>Animated</Option>
                  </Select>
                </div>
              </div>
              <div className="mt-4 flex w-full items-end justify-start max-sm:flex-col max-sm:items-center max-sm:justify-center">
                <div className="flex w-1/2 flex-col max-sm:w-full">
                  <Label>BREED</Label>
                  <Select
                    value={breedValue}
                    onChange={handleBreedValueChange}
                    className="bg-white dark:bg-stone-900 dark:text-white"
                  >
                    <Option>None</Option>
                    {allBreeds.map((breed) => (
                      <Option key={breed.id}>{breed.name}</Option>
                    ))}
                  </Select>
                </div>
                <div className="flex w-1/2 items-end max-sm:mt-4 max-sm:w-full max-sm:flex-col">
                  <div className="flex min-w-0 flex-1 flex-col max-sm:w-full">
                    <Label>LIMIT</Label>
                    <Select
                      value={value}
                      onChange={handleValueChange}
                      className="bg-white dark:bg-stone-900 dark:text-white"
                    >
                      <Option>5 items per page</Option>
                      <Option>10 items per page</Option>
                      <Option>15 items per page</Option>
                      <Option>20 items per page</Option>
                    </Select>
                  </div>
                  <UpdateButton onClick={handleUploadButtonClick} />
                </div>
              </div>
            </div>
            <div className="flex w-full flex-col gap-5 sm:hidden">
              {searchedBreeds.map((breed) => (
                <PetImage key={breed.id} url={breed.url}>
                  <SmallFavouriteButton
                    isFavourite={
                      breeds.find((b) => b.url === breed.url) !== undefined
                    }
                    onClick={() => handleClick(breed.id, breed.url)}
                  />
                </PetImage>
              ))}
            </div>
            <Grid
              type="Gallery"
              breedsImages={[]}
              galleryImages={searchedBreeds}
            />
            <Modal isOpen={isModalOpen} onClose={closeModal} />
          </ActionsContainer>
        </RightSectionContainer>
      </Container>
    </>
  );
}
