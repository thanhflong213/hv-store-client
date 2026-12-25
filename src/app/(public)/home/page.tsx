"use client";

import {
  HeroCarousel,
  ProductCarousel,
  TestimonialCarousel,
  ImageGalleryCarousel,
  CardCarousel,
  heroCarouselMocks,
  productCarouselMocks,
  testimonialCarouselMocks,
  type ImageSlide,
  type CardSlide,
} from "../_components/carousel";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Heart, Zap, Truck, Shield } from "lucide-react";

// Mock data for additional sections
const galleryMocks: ImageSlide[] = [
  {
    id: "1",
    src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
    alt: "Premium Headphones",
    caption: "Premium Audio Experience",
  },
  {
    id: "2",
    src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop",
    alt: "Smart Watch",
    caption: "Stay Connected",
  },
  {
    id: "3",
    src: "https://images.unsplash.com/photo-1607936591413-26f3fa3228ce?w=800&h=600&fit=crop",
    alt: "USB Cable",
    caption: "Fast Charging Solution",
  },
];

const featuresMocks: CardSlide[] = [
  {
    id: "1",
    title: "Free Shipping",
    content: "On orders over $50. Fast and reliable delivery to your doorstep.",
    icon: <Truck className="w-8 h-8 text-blue-500" />,
    color: "bg-gradient-to-br from-blue-50 to-blue-100",
  },
  {
    id: "2",
    title: "Secure Payment",
    content: "100% secure transactions with multiple payment options available.",
    icon: <Shield className="w-8 h-8 text-green-500" />,
    color: "bg-gradient-to-br from-green-50 to-green-100",
  },
  {
    id: "3",
    title: "Fast Shipping",
    content: "Same-day shipping available for orders placed before 12 PM.",
    icon: <Zap className="w-8 h-8 text-yellow-500" />,
    color: "bg-gradient-to-br from-yellow-50 to-yellow-100",
  },
  {
    id: "4",
    title: "Satisfaction Guaranteed",
    content: "30-day money-back guarantee on all products. No questions asked.",
    icon: <Heart className="w-8 h-8 text-red-500" />,
    color: "bg-gradient-to-br from-red-50 to-red-100",
  },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [active, setActive] = useState(2);
  const items = [1, 2, 3, 4, 5, 6, 7, 8];
  const total = items.length;

  return (
    <div className="w-full">
      {/* ========================================
          1. HERO SECTION with Carousel
          ======================================== */}
      <section className="py-8 px-4 md:px-8">
        <HeroCarousel slides={heroCarouselMocks} />
      </section>

      {/* ========================================
          2. CATEGORY SECTION
          ======================================== */}
      <section className="py-12 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
          <div className="flex w-full overflow-auto" style={{ scrollbarWidth: "none" }}>
            <div className="flex flex-row gap-5 justify-start animate-scroll-x pr-5">
              {[
                "Electronics",
                "Accessories",
                "Clothing",
                "Home",
                "Sports",
              ].map((category, index) => (
                <div
                  key={index}
                  className="min-w-32 h-32 flex flex-col items-center justify-center bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
                >
                  <div className="text-3xl mb-2">📦</div>
                  <span className="text-sm font-medium text-center px-2">
                    {category}
                  </span>
                </div>
              ))}
            </div>
            <div
              aria-hidden
              className="flex flex-row gap-5 justify-start animate-scroll-x pr-5"
            >
              {[
                "Electronics",
                "Accessories",
                "Clothing",
                "Home",
                "Sports",
              ].map((category, index) => (
                <div
                  key={index}
                  className="min-w-32 h-32 flex flex-col items-center justify-center bg-white rounded-lg shadow-sm border border-gray-200"
                >
                  <div className="text-3xl mb-2">📦</div>
                  <span className="text-sm font-medium text-center px-2">
                    {category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          3. FEATURED PRODUCTS with Carousel
          ======================================== */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
            <p className="text-gray-600">
              Check out our best-selling products of the season
            </p>
          </div>
          <ProductCarousel slides={productCarouselMocks} />
        </div>
      </section>

      {/* ========================================
          4. FEATURES SECTION with Card Carousel
          ======================================== */}
      <section className="py-12 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Choose Us</h2>
          <CardCarousel slides={featuresMocks} />
        </div>
      </section>

      {/* ========================================
          5. INTERACTIVE 3D CAROUSEL
          ======================================== */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Latest Collection
          </h2>
          <div className="relative w-full flex justify-center items-center py-12">
            <div className="relative w-full h-80 flex justify-center items-center">
              {items.map((item, index) => {
                let offset = index - active;

                if (offset > total / 2) offset -= total;
                if (offset < -total / 2) offset += total;

                if (Math.abs(offset) > 2) return null;

                return (
                  <div
                    key={index}
                    onClick={() => setActive(index)}
                    className="absolute cursor-pointer transition-all duration-500"
                    style={{
                      transform: `
            translateX(${offset * 120}px)
            translateY(${Math.abs(offset) * 25}px)
            scale(${offset === 0 ? 1.2 : 0.8})
          `,
                      zIndex: 10 - Math.abs(offset),
                      filter: offset === 0 ? "blur(0px)" : "blur(3px)",
                      opacity: offset === 0 ? 1 : 0.6,
                    }}
                  >
                    <div className="w-24 h-24 flex items-center justify-center bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl shadow-md text-white font-bold text-lg hover:shadow-lg transition-shadow">
                      {item}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          6. IMAGE GALLERY with Lightbox
          ======================================== */}
      <section className="py-12 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Gallery</h2>
          <ImageGalleryCarousel slides={galleryMocks} showThumbnails={true} />
        </div>
      </section>

      {/* ========================================
          7. TESTIMONIALS with Carousel
          ======================================== */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Customer Reviews</h2>
            <p className="text-gray-600">
              See what our customers are saying about us
            </p>
          </div>
          <TestimonialCarousel slides={testimonialCarouselMocks} />
        </div>
      </section>

      {/* ========================================
          8. STATS SECTION
          ======================================== */}
      <section className="py-12 px-4 md:px-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold mb-2">10K+</h3>
              <p className="text-blue-100">Happy Customers</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">5K+</h3>
              <p className="text-blue-100">Products Available</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">24/7</h3>
              <p className="text-blue-100">Customer Support</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold mb-2">99%</h3>
              <p className="text-blue-100">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================
          9. PROMOTION/CTA SECTION
          ======================================== */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-orange-400 to-pink-500 rounded-lg p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">
            Get Exclusive Deals & Updates
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Subscribe to our newsletter and get 20% off your first order
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/20 border-white/30 text-white placeholder:text-white/60 sm:max-w-xs"
            />
            <Button className="bg-white text-orange-600 hover:bg-gray-100">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* ========================================
          10. BLOG/ARTICLES SECTION
          ======================================== */}
      <section className="py-12 px-4 md:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <article
                key={item}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-48 bg-gray-300 flex items-center justify-center">
                  <span className="text-4xl">📰</span>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2">Blog Article {item}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Discover tips and tricks on how to make the most of our
                    products.
                  </p>
                  <a href="#" className="text-blue-600 hover:underline text-sm font-medium">
                    Read More →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================
          11. CTA SECTION
          ======================================== */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-600 text-lg mb-8">
            Browse our complete collection and find exactly what you need
          </p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            Shop Now
          </Button>
        </div>
      </section>
    </div>
  );
}
