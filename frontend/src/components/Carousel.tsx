import type { ProductImageType } from "@/types/Types";
import ChevronRightIcon from "@icons/chevron-right.svg?react";
import ChevronLeftIcon from "@icons/chevron-left.svg?react";
import Button from "./Button/Button";
import { useState } from "react";

interface CarouselProps {
  images: ProductImageType[];
}
const Carousel = ({ images }: CarouselProps) => {
  const [imgIndex, setImgIndex] = useState(0);
  const prev = () => {
    setImgIndex((imgIndex - 1 + images.length) % images.length);
  };
  const next = () => setImgIndex((imgIndex + 1) % images.length);

  return (
    <div className="flex-1 relative md:max-w-[650px] md:w-[650px] max-w-full overflow-x-hidden px-7 py-4 bg-primary-bg rounded-xl">
      <div
        className="flex transition-transform duration-500 rounded-xl w-full"
        style={{ transform: `translateX(-${imgIndex * 100}%)` }}
      >
        {images.map((image) => (
          <img
            key={image.id}
            src={image.url}
            alt={image.altText}
            className=" flex-shrink-0 w-full"
          />
        ))}
      </div>
      {images.length > 1 && (
        <>
          <Button
            style="white"
            action={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 py-1.5 px-1 rounded-full"
          >
            <ChevronLeftIcon />
          </Button>
          <Button
            style="white"
            action={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 py-1.5 px-1 rounded-full"
          >
            <ChevronRightIcon />
          </Button>
        </>
      )}
    </div>
  );
};

export default Carousel;
