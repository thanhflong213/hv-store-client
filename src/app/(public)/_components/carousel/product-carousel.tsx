import { Button } from "@/components/ui/button";
import {
    Carousel as CarouselUI,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductSlide } from "./types";
import { Star } from "lucide-react";

const ProductCarousel = ({ slides }: { slides: ProductSlide[] }) => {
    return (
        <CarouselUI className="w-full">
            <CarouselContent>
                {slides.map((slide) => (
                    <CarouselItem key={slide.id} className="basis-1/1 md:basis-1/2 lg:basis-1/3">
                        <div className="rounded-lg border border-gray-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                            {/* Image Container */}
                            <div className="relative h-48 bg-gray-100 overflow-hidden">
                                <img
                                    src={slide.image}
                                    alt={slide.name}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                                />
                                {slide.badge && (
                                    <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                        {slide.badge}
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="p-4">
                                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                                    {slide.name}
                                </h3>

                                {/* Rating */}
                                {slide.rating && (
                                    <div className="flex items-center gap-1 mb-3">
                                        <div className="flex gap-0.5">
                                            {Array.from({ length: 5 }).map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={14}
                                                    className={i < Math.round(slide.rating!) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-xs text-gray-600">
                                            ({slide.reviews})
                                        </span>
                                    </div>
                                )}

                                {/* Price */}
                                <div className="mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-lg text-gray-900">
                                            ${slide.price.toFixed(2)}
                                        </span>
                                        {slide.originalPrice && (
                                            <span className="text-sm text-gray-500 line-through">
                                                ${slide.originalPrice.toFixed(2)}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Button */}
                                <Button className="w-full" size="sm">
                                    Add to Cart
                                </Button>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
        </CarouselUI>
    );
};

export default ProductCarousel;
