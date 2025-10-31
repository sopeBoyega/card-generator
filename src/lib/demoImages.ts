import { UnsplashImage } from "@/types/unsplash";

// Demo images for when API key is not available
export const demoImages: UnsplashImage[] = [
  {
    id: "demo-1",
    urls: {
      raw: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1000&fit=crop",
      full: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1000&fit=crop",
      regular: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1000&fit=crop",
      small: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=500&fit=crop",
      thumb: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=250&fit=crop",
    },
    alt_description: "Mountain landscape",
    description: "Beautiful mountain landscape",
    user: {
      name: "Demo User",
      username: "demo",
    },
  },
  {
    id: "demo-2",
    urls: {
      raw: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=1000&fit=crop",
      full: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=1000&fit=crop",
      regular: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=1000&fit=crop",
      small: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=500&fit=crop",
      thumb: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=200&h=250&fit=crop",
    },
    alt_description: "Forest trail",
    description: "Peaceful forest trail",
    user: {
      name: "Demo User",
      username: "demo",
    },
  },
  {
    id: "demo-3",
    urls: {
      raw: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=1000&fit=crop",
      full: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=1000&fit=crop",
      regular: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=1000&fit=crop",
      small: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=500&fit=crop",
      thumb: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=200&h=250&fit=crop",
    },
    alt_description: "Foggy lake",
    description: "Serene foggy lake",
    user: {
      name: "Demo User",
      username: "demo",
    },
  },
  {
    id: "demo-4",
    urls: {
      raw: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=1000&fit=crop",
      full: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=1000&fit=crop",
      regular: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=1000&fit=crop",
      small: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=500&fit=crop",
      thumb: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=200&h=250&fit=crop",
    },
    alt_description: "Dense forest",
    description: "Lush green forest",
    user: {
      name: "Demo User",
      username: "demo",
    },
  },
];

export const searchDemoImages = (query: string): UnsplashImage[] => {
  const lowerQuery = query.toLowerCase();
  return demoImages.filter(
    (img) =>
      img.alt_description?.toLowerCase().includes(lowerQuery) ||
      img.description?.toLowerCase().includes(lowerQuery)
  );
};
