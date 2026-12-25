import { Button } from "@/components/ui/button";
import {
  Carousel as CarouselUI,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { CarouselSlide, heroCarouselMocks } from "./types";

const HeroCarousel = ({ slides = heroCarouselMocks }: { slides?: CarouselSlide[] } = {}) => {
  return (
    <CarouselUI>
      <CarouselContent >
        {slides.map((slide) => (
          <CarouselItem key={slide.id}>
            <div className="relative h-55 sm:h-65 md:h-75 overflow-hidden rounded-lg bg-muted">
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
                <h2 className="mb-2 font-bold text-3xl">{slide.title}</h2>
                <p className="mb-6 max-w-md text-sm opacity-90">
                  {slide.description}
                </p>
                <Button variant="secondary">{slide.cta}</Button>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-4" />
      <CarouselNext className="right-4" />
    </CarouselUI>)
};

export default HeroCarousel;
