import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { generateCardImage } from "@/lib/cardGenerator";

interface CardPreviewProps {
  imageUrl: string;
  userName: string;
  fontFamily?: string;
  textColor?: string;
}

export const CardPreview = ({ imageUrl, userName, fontFamily = "Inter", textColor = "#FFFFFF" }: CardPreviewProps) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!imageUrl || !userName.trim()) {
      setPreviewUrl(null);
      return;
    }

    const generatePreview = async () => {
      setIsLoading(true);
      try {
        const url = await generateCardImage(imageUrl, userName, fontFamily, textColor);
        setPreviewUrl(url);
      } catch (error) {
        console.error("Error generating preview:", error);
      } finally {
        setIsLoading(false);
      }
    };

    generatePreview();
  }, [imageUrl, userName, fontFamily, textColor]);

  if (isLoading) {
    return (
      <Card className="overflow-hidden shadow-card">
        <Skeleton className="aspect-[4/5] w-full" />
      </Card>
    );
  }

  if (!previewUrl) {
    return null;
  }

  return (
    <Card className="overflow-hidden shadow-hover transition-all duration-300 hover:scale-[1.02]">
      <div className="relative aspect-[4/5]">
        <img
          src={previewUrl}
          alt="Card preview"
          className="h-full w-full object-cover"
        />
      </div>
    </Card>
  );
};
