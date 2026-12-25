// Base carousel slide interface
export interface CarouselSlide {
  id: string;
  title: string;
  description: string;
  cta: string;
  imageUrl?: string;
}

// Product carousel interface
export interface ProductSlide {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  reviews?: number;
  badge?: string;
}

// Testimonial carousel interface
export interface TestimonialSlide {
  id: string;
  author: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating?: number;
}

// Image gallery interface
export interface ImageSlide {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

// Generic card interface
export interface CardSlide {
  id: string;
  title: string;
  content: string;
  icon?: React.ReactNode;
  color?: string;
}

// Mock data
export const heroCarouselMocks: CarouselSlide[] = [
  {
    id: "1",
    title: "Dashboard Overview",
    description: "Manage your data and monitor system activity easily.",
    cta: "View Dashboard",
  },
  {
    id: "2",
    title: "Product Management",
    description: "Create, edit and manage your products efficiently.",
    cta: "Manage Products",
  },
  {
    id: "3",
    title: "User Accounts",
    description: "Control user access and permissions.",
    cta: "View Users",
  },
];

export const productCarouselMocks: ProductSlide[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 99.99,
    originalPrice: 149.99,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 128,
    badge: "Sale",
  },
  {
    id: "2",
    name: "Smart Watch",
    price: 199.99,
    originalPrice: 249.99,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 256,
    badge: "Hot",
  },
  {
    id: "3",
    name: "USB-C Cable",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1607936591413-26f3fa3228ce?w=500&h=500&fit=crop",
    rating: 4.3,
    reviews: 89,
  },
];

export const testimonialCarouselMocks: TestimonialSlide[] = [
  {
    id: "1",
    author: "John Doe",
    role: "CEO",
    company: "Tech Corp",
    content:
      "This product has transformed the way we do business. Highly recommended!",
    rating: 5,
  },
  {
    id: "2",
    author: "Jane Smith",
    role: "Product Manager",
    company: "Innovation Inc",
    content: "Outstanding quality and exceptional customer support throughout.",
    rating: 5,
  },
  {
    id: "3",
    author: "Mike Johnson",
    role: "Founder",
    company: "Startup Hub",
    content: "Best investment we've made. The ROI has been incredible.",
    rating: 4.5,
  },
];
