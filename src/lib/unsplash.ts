import { UnsplashImage, UnsplashSearchResponse } from "@/types/unsplash";

const UNSPLASH_API_BASE = "https://api.unsplash.com";

let apiKey: string | null = null;

export const setUnsplashApiKey = (key: string) => {
  apiKey = key;
  localStorage.setItem("unsplash_api_key", key);
};

export const getUnsplashApiKey = (): string | null => {
  if (apiKey) return apiKey;
  apiKey = localStorage.getItem("unsplash_api_key");
  return apiKey;
};

export const clearUnsplashApiKey = () => {
  apiKey = null;
  localStorage.removeItem("unsplash_api_key");
};

export const fetchRandomImages = async (count: number = 4): Promise<UnsplashImage[]> => {
  const key = getUnsplashApiKey();
  if (!key) {
    throw new Error("API key not set");
  }

  const response = await fetch(
    `${UNSPLASH_API_BASE}/photos/random?count=${count}&client_id=${key}`
  );
  
  if (!response.ok) {
    throw new Error("Failed to fetch random images");
  }
  
  return response.json();
};

export const searchImages = async (
  query: string,
  page: number = 1,
  perPage: number = 12
): Promise<UnsplashSearchResponse> => {
  const key = getUnsplashApiKey();
  if (!key) {
    throw new Error("API key not set");
  }

  const response = await fetch(
    `${UNSPLASH_API_BASE}/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&client_id=${key}`
  );
  
  if (!response.ok) {
    throw new Error("Failed to search images");
  }
  
  return response.json();
};
