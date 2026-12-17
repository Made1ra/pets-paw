"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";

import { useUploadImageMutation } from "@/hooks";
import { CloseButton, UploadBackground, UploadPhotoButton } from "@/components";

export default function Modal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const uploadMutation = useUploadImageMutation(() => setSelectedImage(null));

  const handleClose = () => {
    onClose();
    setSelectedImage(null);
    uploadMutation.reset();
  };

  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      uploadMutation.reset();
      setImageUrl(URL.createObjectURL(file));
    }
  };

  const uploadImage = () => {
    if (selectedImage) {
      uploadMutation.mutate(selectedImage);
    }
  };

  const { isSuccess, isError } = uploadMutation;

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-y-0 right-0 z-20 flex w-full max-w-[42.5rem] flex-col overflow-y-auto rounded-[1.25rem] bg-stone-50 p-5 max-sm:rounded-none sm:inset-y-[1.875rem] sm:right-1/2 sm:w-[calc(100%-3.75rem)] sm:translate-x-1/2 lg:right-[1.875rem] lg:w-[calc(50%-2.5rem)] lg:translate-x-0 dark:bg-stone-800">
      <CloseButton onClick={handleClose} />
      <div className="flex flex-col text-center wrap-break-word">
        <div className="mt-8 font-jost text-4xl font-medium text-stone-900 max-sm:text-xl dark:text-white">
          Upload a .jpg or .png Cat Image
        </div>
        <span className="mt-4 font-jost text-xl leading-[1.875rem] font-normal text-neutral-400">
          Any uploads must comply with the
          <a
            className="font-jost text-xl leading-[1.875rem] font-normal text-rose-400"
            target="_blank"
            href="https://thecatapi.com/privacy"
          >
            {" upload guidelines "}
          </a>
          or face deletion.
        </span>
        <div
          className={`relative mt-8 flex h-80 w-full justify-center self-center rounded-[1.25rem] border-2 border-dashed max-sm:h-[10.46875rem] dark:border-rose-400/20 ${
            isError
              ? "border-rose-400 bg-red-100 dark:bg-red-100/5"
              : "border-red-100 bg-white dark:bg-white/5"
          }`}
        >
          <input
            className="absolute inset-0 z-30 h-full w-full opacity-0"
            type="file"
            accept="image/*,.jpeg,.jpg,.png"
            onChange={handleImageChange}
          />
          <div className="relative mt-4 flex h-[17.5rem] w-full max-w-[34.88375rem] flex-col items-center justify-center rounded-[0.625rem] max-sm:h-[9.2495rem]">
            {selectedImage ? (
              <Image
                className="rounded-[0.625rem]"
                src={imageUrl}
                alt={selectedImage.name}
                fill
                sizes="100vw"
              />
            ) : (
              <>
                <UploadBackground />
                <div className="z-10 font-jost text-xl leading-[1.875rem] font-medium text-stone-900 dark:text-white">
                  Drag here
                  <span className="text-neutral-400">{" your file or "}</span>
                  {" Click here "}
                  <span className="text-neutral-400">to upload</span>
                </div>
              </>
            )}
          </div>
        </div>
        <div className="mt-8 font-jost text-xl leading-[1.875rem] font-normal text-neutral-400">
          {selectedImage
            ? `Image File Name: ${selectedImage.name}`
            : "No file selected"}
        </div>
        {isSuccess && (
          <div className="mt-8 flex h-[3.75rem] w-full items-center self-center rounded-[0.625rem] bg-white dark:bg-white/5">
            <div className="ml-5 h-5 w-5 bg-[url('/success-20.svg')] bg-center bg-no-repeat" />
            <div className="ml-2.5 font-jost text-base leading-normal font-normal text-neutral-400">
              Thanks for the Upload - Cat found!
            </div>
          </div>
        )}
        {isError && (
          <div className="mt-8 flex h-[3.75rem] w-full items-center self-center rounded-[0.625rem] bg-white dark:bg-white/5">
            <div className="ml-5 h-5 w-5 bg-[url('/error-20.svg')] bg-center bg-no-repeat" />
            <div className="ml-2.5 font-jost text-base leading-normal font-normal text-neutral-400">
              No Cat found - try a different one
            </div>
          </div>
        )}
        {selectedImage && !isSuccess && !isError && (
          <UploadPhotoButton
            isUploading={uploadMutation.isPending}
            onClick={uploadImage}
          />
        )}
      </div>
    </div>
  );
}
