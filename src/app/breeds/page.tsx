"use client";

import { useState, type ChangeEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { useBreedImagesQuery, useBreedsQuery } from "@/hooks";
import {
  ActionsContainer,
  Burger,
  Button,
  Container,
  Grid,
  LargeTextButton,
  LeftSection,
  LinkContainer,
  NavigationContainer,
  Option,
  PetImage,
  RightSectionContainer,
  SearchBar,
  Select,
  Smiles,
  SmallLink,
  SortButton,
  SortRevertButton,
} from "@/components";

type BreedImage = {
  id: string;
  url: string;
  breeds?: { id: string; name: string }[];
};

export default function Breeds() {
  const [breedValue, setBreedValue] = useState("All breeds");
  const [value, setValue] = useState("Limit: 10");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc" | null>(
    null,
  );

  const breedsQuery = useBreedsQuery();
  const breeds = breedsQuery.data ?? [];
  const selectedBreedId =
    breeds.find((breed) => breed.name === breedValue)?.id ?? "";
  const imagesQuery = useBreedImagesQuery(
    selectedBreedId,
    value,
    breedsQuery.isSuccess,
  );
  const searchedBreeds = (imagesQuery.data ?? []).filter(
    (image): image is BreedImage & { breeds: { id: string; name: string }[] } =>
      Boolean(image.breeds?.length),
  );
  const displayedBreeds = sortDirection
    ? searchedBreeds.toSorted((a, b) => {
        const comparison = (a.breeds?.[0]?.name ?? "").localeCompare(
          b.breeds?.[0]?.name ?? "",
        );

        return sortDirection === "asc" ? comparison : -comparison;
      })
    : searchedBreeds;

  const pathname = usePathname();

  const handleChangeValue = (event: ChangeEvent<HTMLSelectElement>) => {
    setValue(event.target.value);
  };

  const handleChangeBreedValue = (event: ChangeEvent<HTMLSelectElement>) => {
    setBreedValue(event.target.value);
  };

  return (
    <Container>
      <LeftSection isActive={pathname === "/breeds" ? 2 : 4} />
      <RightSectionContainer>
        <LinkContainer>
          <Burger isActive={pathname === "/breeds" ? 2 : 4} />
          <SearchBar />
          <Smiles />
        </LinkContainer>
        <ActionsContainer>
          <NavigationContainer>
            <SmallLink />
            <LargeTextButton>BREEDS</LargeTextButton>
            <div className="flex min-w-[12rem] flex-1 flex-wrap items-center gap-2.5 max-sm:min-w-full sm:ml-2.5">
              <Select
                value={breedValue}
                onChange={handleChangeBreedValue}
                className="flex-1 basis-[7rem] bg-stone-50 text-[#8C8C8C] max-sm:basis-full dark:bg-stone-50/10 dark:text-neutral-400"
              >
                <Option>All breeds</Option>
                {breeds.map((breed) => (
                  <Option key={breed.id}>{breed.name}</Option>
                ))}
              </Select>
              <div className="flex items-center max-sm:w-full">
                <Select
                  value={value}
                  onChange={handleChangeValue}
                  className="w-[6.625rem] bg-stone-50 text-[#8C8C8C] max-sm:flex-1 dark:bg-stone-50/10 dark:text-neutral-400"
                >
                  <Option>Limit: 5</Option>
                  <Option>Limit: 10</Option>
                  <Option>Limit: 15</Option>
                  <Option>Limit: 20</Option>
                </Select>
                <SortRevertButton onClick={() => setSortDirection("asc")} />
                <SortButton onClick={() => setSortDirection("desc")} />
              </div>
            </div>
          </NavigationContainer>
          <div className="flex w-full flex-col gap-5 sm:hidden">
            {displayedBreeds.map((breed) => (
              <PetImage key={breed.id} url={breed.url}>
                <Link href={`/breeds/${breed.breeds[0]?.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {breed.breeds[0]?.name}
                  </Button>
                </Link>
              </PetImage>
            ))}
          </div>
          <Grid
            type="Breeds"
            breedsImages={displayedBreeds}
            galleryImages={[]}
          />
        </ActionsContainer>
      </RightSectionContainer>
    </Container>
  );
}
