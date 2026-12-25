import { Button } from "@/components/ui/button";
import {
    Carousel as CarouselUI,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import { CardSlide } from "./types";

const CardCarousel = ({ slides }: { slides: CardSlide[] }) => {
    return (
        <CarouselUI className="w-full">
            <CarouselContent>
                {slides.map((slide) => (
                    <CarouselItem key={slide.id} className="basis-1/1 md:basis-1/2 lg:basis-1/3">
                        <div
                            className={`rounded-lg p-6 h-full flex flex-col justify-between ${slide.color || "bg-gradient-to-br from-slate-50 to-slate-100"
                                } border border-gray-200 shadow-sm hover:shadow-md transition-shadow`}
                        >
                            {/* Icon */}
                            {slide.icon && (
                                <div className="mb-4 text-3xl">{slide.icon}</div>
                            )}

                            {/* Title */}
                            <h3 className="font-bold text-lg mb-3 text-gray-900">
                                {slide.title}
                            </h3>

                            {/* Content */}
                            <p className="text-gray-600 text-sm mb-6 flex-grow">
                                {slide.content}
                            </p>

                            {/* Action Button */}
                            <Button variant="outline" className="w-full">
                                Learn More
                            </Button>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
        </CarouselUI>
    );
};

export default CardCarousel;
