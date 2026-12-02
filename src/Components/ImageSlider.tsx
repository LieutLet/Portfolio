import { useState } from "react";
import { ArrowBigLeft, ArrowBigRight, Circle, CircleDot } from "lucide-react";

type ImageSliderProps = {
  images: {
    url: string;
    alt: string;
  }[];
};

const ImageSlider = ({ images }: ImageSliderProps) => {
  const [imageIndex, setImageIndex] = useState(0);

  const nextImage = () => {
    if (imageIndex < images.length - 1) {
      setImageIndex(imageIndex + 1);
    } else {
      setImageIndex(0);
    }
  };

  const previousImage = () => {
    if (imageIndex > 0) {
      setImageIndex(imageIndex - 1);
    } else {
      setImageIndex(images.length - 1);
    }
  };

  return (
    <section aria-label="Image Slider" className="w-full h-full relative">
      <div className="w-full h-full flex overflow-hidden">
        {images.map(({ url, alt }, index) => (
          <img
            className="block object-contain transition duration-300 ease-in-out"
            style={{
              translate: `${-100 * imageIndex}%`,
            }}
            key={url}
            src={url}
            alt={alt}
            aria-hidden={imageIndex !== index}
          />
        ))}
      </div>

      <button
        onClick={previousImage}
        aria-label="View Previous Image"
        className="absolute top-0 bottom-0 left-0 p-[1rem] cursor-pointer transition duration-100 ease-in-out hover:bg-black/20 focus-visible:bg-black/20 "
      >
        <ArrowBigLeft aria-hidden color="#5d5d5d" fill="#5d5d5d" />
      </button>
      <button
        onClick={nextImage}
        aria-label="View Next Image"
        className="absolute top-0 bottom-0 right-0 p-[1rem] cursor-pointer transition duration-100 ease-in-out hover:bg-black/20 focus-visible:bg-black/20 "
      >
        <ArrowBigRight aria-hidden color="#5d5d5d" fill="#5d5d5d" />
      </button>

      <div className="absolute left-[50%] bottom-[.5rem] translate-[-50%] flex gap-4">
        {images.map((_, index) => (
          <button
            onClick={() => {
              setImageIndex(index);
            }}
            className="w-[1rem] h-[1rem] hover:scale-[1.2] focus-visible:scale-[1.2] transition duration-100 ease-in-out"
            aria-label={`View Image ${index + 1}`}
            key={index}
          >
            {index === imageIndex ? (
              <CircleDot aria-hidden />
            ) : (
              <Circle aria-hidden />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default ImageSlider;
