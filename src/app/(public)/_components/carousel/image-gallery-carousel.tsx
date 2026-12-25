import { useState } from "react";
import {
    Carousel as CarouselUI,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { ImageSlide } from "./types";
import { X } from "lucide-react";

interface ImageGalleryCarouselProps {
    slides: ImageSlide[];
    showThumbnails?: boolean;
}

const ImageGalleryCarousel = ({
    slides,
    showThumbnails = true,
}: ImageGalleryCarouselProps) => {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    return (
        <>
            {/* Main Carousel */}
            <CarouselUI className="w-full" onValueChange={(index) => setSelectedIndex(index)}>
                <CarouselContent>
                    {slides.map((slide) => (
                        <CarouselItem key={slide.id}>
                            <div
                                className="relative h-96 bg-gray-100 rounded-lg overflow-hidden cursor-pointer group"
                                onClick={() => setIsLightboxOpen(true)}
                            >
                                <img
                                    src={slide.src}
                                    alt={slide.alt}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

                                {/* Caption */}
                                {slide.caption && (
                                    <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white p-4">
                                        <p className="text-sm">{slide.caption}</p>
                                    </div>
                                )}
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
            </CarouselUI>

            {/* Thumbnails */}
            {showThumbnails && (
                <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                    {slides.map((slide, index) => (
                        <button
                            key={slide.id}
                            onClick={() => setSelectedIndex(index)}
                            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${index === selectedIndex
                                    ? "border-blue-500"
                                    : "border-gray-300 hover:border-gray-400"
                                }`}
                        >
                            <img
                                src={slide.src}
                                alt={slide.alt}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}

            {/* Lightbox Modal */}
            {isLightboxOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
                    <button
                        onClick={() => setIsLightboxOpen(false)}
                        className="absolute top-4 right-4 text-white hover:text-gray-300"
                    >
                        <X size={32} />
                    </button>

                    <div className="relative w-4/5 h-4/5 max-w-4xl">
                        <img
                            src={slides[selectedIndex].src}
                            alt={slides[selectedIndex].alt}
                            className="w-full h-full object-contain"
                        />

                        {/* Navigation in Lightbox */}
                        <button
                            onClick={() =>
                                setSelectedIndex((prev) =>
                                    prev === 0 ? slides.length - 1 : prev - 1
                                )
                            }
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 bg-black/30 hover:bg-black/50 p-2 rounded-full transition-colors"
                        >
                            ←
                        </button>
                        <button
                            onClick={() =>
                                setSelectedIndex((prev) =>
                                    prev === slides.length - 1 ? 0 : prev + 1
                                )
                            }
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 bg-black/30 hover:bg-black/50 p-2 rounded-full transition-colors"
                        >
                            →
                        </button>

                        {/* Counter */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white px-4 py-2 rounded-full text-sm">
                            {selectedIndex + 1} / {slides.length}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ImageGalleryCarousel;
