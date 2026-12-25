import { Quote, Star } from "lucide-react";
import {
    Carousel as CarouselUI,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { TestimonialSlide } from "./types";

const TestimonialCarousel = ({ slides }: { slides: TestimonialSlide[] }) => {
    return (
        <CarouselUI className="w-full">
            <CarouselContent>
                {slides.map((slide) => (
                    <CarouselItem key={slide.id} className="basis-1/1 md:basis-1/2 lg:basis-1/1">
                        <div className="rounded-lg border border-gray-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
                            {/* Quote Icon */}
                            <Quote className="w-10 h-10 text-blue-500 mb-4" />

                            {/* Content */}
                            <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                                "{slide.content}"
                            </p>

                            {/* Rating */}
                            {slide.rating && (
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            size={16}
                                            className={i < Math.round(slide.rating!) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
                                        />
                                    ))}
                                </div>
                            )}

                            {/* Author Info */}
                            <div className="flex items-center gap-3">
                                {slide.avatar && (
                                    <img
                                        src={slide.avatar}
                                        alt={slide.author}
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                )}
                                <div className="flex-1">
                                    <p className="font-semibold text-gray-900">{slide.author}</p>
                                    <p className="text-sm text-gray-600">
                                        {slide.role} at {slide.company}
                                    </p>
                                </div>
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

export default TestimonialCarousel;
