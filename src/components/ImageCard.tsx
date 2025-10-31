import { UnsplashImage } from "@/types/unsplash";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

interface ImageCardProps {
  image: UnsplashImage;
  isSelected: boolean;
  onSelect: () => void;
}

export const ImageCard = ({ image, isSelected, onSelect }: ImageCardProps) => {
  return (
    <Card
      className={`group relative cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-hover ${
        isSelected ? "ring-4 ring-primary shadow-hover scale-[1.02]" : "shadow-card"
      }`}
      onClick={onSelect}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={image.urls.regular}
          alt={image.alt_description || "Unsplash image"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        
        {isSelected && (
          <div className="absolute inset-0 flex items-center justify-center bg-primary/20 backdrop-blur-[2px]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary shadow-lg">
              <Check className="h-8 w-8 text-primary-foreground" strokeWidth={3} />
            </div>
          </div>
        )}
        
        <div className="absolute bottom-0 left-0 right-0 p-3 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <p className="text-xs font-medium">Photo by {image.user.name}</p>
        </div>
      </div>
    </Card>
  );
};
