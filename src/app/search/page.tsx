"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

import { useBreedSearchQuery, type BreedSearchResult } from "@/hooks";
import {
  ActionsContainer,
  BoldText,
  Burger,
  Button,
  Container,
  LargeTextButton,
  LeftSection as LeftContent,
  LinkContainer,
  NavigationContainer,
  PetImage,
  RightSectionContainer,
  SearchBar,
  SearchGrid,
  Smiles,
  SmallLink,
  TextSpan,
} from "@/components";

export default function Search() {
  return (
    <Suspense fallback={<p role="status">Loading search…</p>}>
      <SearchResults />
    </Suspense>
  );
}

function SearchResults() {
  const term = useSearchParams().get("q")?.trim() ?? "";

  const breedsQuery = useBreedSearchQuery(term);
  const searchedBreeds = (breedsQuery.data ?? []).filter(
    (breed): breed is BreedSearchResult & { image: { url: string } } =>
      Boolean(breed.image?.url),
  );

  return (
    <Container>
      <LeftContent isActive={4} />
      <RightSectionContainer>
        <LinkContainer>
          <Burger isActive={4} />
          <SearchBar term={term} />
          <Smiles />
        </LinkContainer>
        <ActionsContainer>
          <NavigationContainer>
            <SmallLink />
            <LargeTextButton>SEARCH</LargeTextButton>
          </NavigationContainer>
          {searchedBreeds.length > 0 && (
            <TextSpan className="mb-2">
              Search results for: <BoldText>{term}</BoldText>
            </TextSpan>
          )}
          <div className="flex w-full flex-col gap-5 sm:hidden">
            {searchedBreeds.map((breed) => (
              <PetImage key={breed.id} url={breed.image.url}>
                <Link href={`/breeds/${breed.id}`}>
                  <Button className="absolute bottom-2 left-1/2 z-20 max-w-[90%] -translate-x-1/2 truncate dark:bg-zinc-800">
                    {breed.name}
                  </Button>
                </Link>
              </PetImage>
            ))}
          </div>
          <SearchGrid images={searchedBreeds} />
        </ActionsContainer>
      </RightSectionContainer>
    </Container>
  );
}
