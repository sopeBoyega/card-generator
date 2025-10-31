import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchRandomImages, searchImages, getUnsplashApiKey, setUnsplashApiKey } from "@/lib/unsplash";
import { demoImages, searchDemoImages } from "@/lib/demoImages";
import { UnsplashImage } from "@/types/unsplash";
import { ImageCard } from "@/components/ImageCard";
import { SearchBar } from "@/components/SearchBar";
import { CardPreview } from "@/components/CardPreview";
import { Pagination } from "@/components/Pagination";
import { ApiKeySetup } from "@/components/ApiKeySetup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Download, ArrowLeft, Sparkles, Settings, Type, Palette } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { generateCardImage, downloadImage } from "@/lib/cardGenerator";
import { Skeleton } from "@/components/ui/skeleton";

const Index = () => {
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(null);
  const [userName, setUserName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showPreview, setShowPreview] = useState(false);
  const [useDemoMode, setUseDemoMode] = useState(false);
  const [showApiSetup, setShowApiSetup] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [fontFamily, setFontFamily] = useState("Inter");
  const [textColor, setTextColor] = useState("#FFFFFF");

  useEffect(() => {
    const key = getUnsplashApiKey();
    setHasApiKey(!!key);
  }, []);

  const { data: randomImages, isLoading: loadingRandom, error: randomError } = useQuery({
    queryKey: ["randomImages"],
    queryFn: () => fetchRandomImages(4),
    enabled: !searchQuery && hasApiKey && !useDemoMode,
    retry: false,
  });

  const { data: searchResults, isLoading: loadingSearch, error: searchError } = useQuery({
    queryKey: ["searchImages", searchQuery, currentPage],
    queryFn: () => searchImages(searchQuery, currentPage, 12),
    enabled: !!searchQuery && hasApiKey && !useDemoMode,
    retry: false,
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const handleApiKeySet = (key: string) => {
    setUnsplashApiKey(key);
    setHasApiKey(true);
    setUseDemoMode(false);
    setShowApiSetup(false);
    toast.success("API key saved successfully!");
  };

  const handleUseDemoImages = () => {
    setUseDemoMode(true);
    setShowApiSetup(false);
    toast.success("Using demo images");
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedImage(null);
  };

  const handleImageSelect = (image: UnsplashImage) => {
    setSelectedImage(image);
    setShowPreview(false);
  };

  const handleCreateCard = () => {
    if (!userName.trim()) {
      toast.error("Please enter your name");
      return;
    }
    setShowPreview(true);
  };

  const handleDownload = async () => {
    if (!selectedImage || !userName.trim()) return;

    try {
      toast.loading("Generating your card...");
      const cardUrl = await generateCardImage(selectedImage.urls.regular, userName, fontFamily, textColor);
      downloadImage(cardUrl, `thank-you-${userName.toLowerCase()}.png`);
      toast.success("Card downloaded successfully!");
    } catch (error) {
      console.error("Error downloading card:", error);
      toast.error("Failed to download card");
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setUserName("");
    setShowPreview(false);
    setSearchQuery("");
    setCurrentPage(1);
  };

  // Determine which images to show
  let images: UnsplashImage[] | undefined;
  let isLoading = false;
  let totalPages = 1;

  if (useDemoMode) {
    if (searchQuery) {
      const filtered = searchDemoImages(searchQuery);
      images = filtered.length > 0 ? filtered : demoImages;
    } else {
      images = demoImages;
    }
  } else if (hasApiKey) {
    images = searchQuery ? searchResults?.results : randomImages;
    isLoading = searchQuery ? loadingSearch : loadingRandom;
    totalPages = searchResults?.total_pages || 1;
  }

  // Show API setup if no key and not in demo mode
  if (!hasApiKey && !useDemoMode && !showApiSetup) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-bg p-4">
        <ApiKeySetup
          onApiKeySet={handleApiKeySet}
          onUseDemoImages={handleUseDemoImages}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-bg">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8 text-center md:mb-12">
          <div className="mb-4 flex items-center justify-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            <h1 className="bg-gradient-primary bg-clip-text text-4xl font-bold text-transparent md:text-5xl lg:text-6xl">
              Thank You Card Maker
            </h1>
          </div>
          <p className="text-lg text-muted-foreground md:text-xl">
            Create beautiful personalized thank you cards in seconds
          </p>
          {useDemoMode && (
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowApiSetup(true)}
                className="gap-2"
              >
                <Settings className="h-4 w-4" />
                Connect Unsplash API for unlimited images
              </Button>
            </div>
          )}
        </div>

        {/* API Setup Modal */}
        {showApiSetup && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <ApiKeySetup
              onApiKeySet={handleApiKeySet}
              onUseDemoImages={handleUseDemoImages}
              onClose={() => setShowApiSetup(false)}
            />
          </div>
        )}

        {!selectedImage ? (
          /* Image Selection View */
          <div className="space-y-6 md:space-y-8">
            {!useDemoMode && (
              <div className="mx-auto max-w-2xl">
                <SearchBar onSearch={handleSearch} initialValue={searchQuery} />
              </div>
            )}

            {isLoading ? (
              <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
                {[...Array(searchQuery ? 12 : 4)].map((_, i) => (
                  <Skeleton key={i} className="aspect-[4/5] w-full" />
                ))}
              </div>
            ) : images && images.length > 0 ? (
              <>
                <div className="grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
                  {images.map((image) => (
                    <ImageCard
                      key={image.id}
                      image={image}
                      isSelected={false}
                      onSelect={() => handleImageSelect(image)}
                    />
                  ))}
                </div>

                {searchQuery && !useDemoMode && (
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                )}
              </>
            ) : (
              <Card className="p-12 text-center shadow-card">
                <p className="text-lg text-muted-foreground">
                  No images found. Try a different search term.
                </p>
              </Card>
            )}
          </div>
        ) : (
          /* Card Creation View */
          <div className="space-y-6 md:space-y-8">
            <Button
              variant="outline"
              onClick={handleReset}
              className="gap-2 transition-all duration-300 hover:shadow-card"
            >
              <ArrowLeft className="h-4 w-4" />
              Choose Different Image
            </Button>

            <div className="grid gap-8 lg:grid-cols-2">
              {/* Left Side - Selected Image & Input */}
              <div className="space-y-6">
                <Card className="overflow-hidden shadow-card">
                  <img
                    src={selectedImage.urls.regular}
                    alt={selectedImage.alt_description || "Selected image"}
                    className="aspect-[4/5] w-full object-cover"
                  />
                </Card>

                <Card className="space-y-4 p-6 shadow-card">
                  <div>
                    <Label htmlFor="name">Enter Your Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="e.g., John Doe"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="mt-2 h-12 text-base transition-all duration-300 focus:shadow-card"
                    />
                  </div>

                  <div>
                    <Label htmlFor="font" className="flex items-center gap-2">
                      <Type className="h-4 w-4" />
                      Font Style
                    </Label>
                    <Select value={fontFamily} onValueChange={setFontFamily}>
                      <SelectTrigger id="font" className="mt-2">
                        <SelectValue placeholder="Select font" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Inter">Inter (Modern)</SelectItem>
                        <SelectItem value="Playfair Display">Playfair Display (Elegant)</SelectItem>
                        <SelectItem value="Montserrat">Montserrat (Bold)</SelectItem>
                        <SelectItem value="Bebas Neue">Bebas Neue (Impact)</SelectItem>
                        <SelectItem value="Pacifico">Pacifico (Playful)</SelectItem>
                        <SelectItem value="Righteous">Righteous (Strong)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="color" className="flex items-center gap-2">
                      <Palette className="h-4 w-4" />
                      Text Color
                    </Label>
                    <div className="mt-2 grid grid-cols-6 gap-2">
                      {[
                        { value: "#FFFFFF", label: "White" },
                        { value: "#000000", label: "Black" },
                        { value: "#FF6B6B", label: "Red" },
                        { value: "#4ECDC4", label: "Teal" },
                        { value: "#FFE66D", label: "Yellow" },
                        { value: "#95E1D3", label: "Mint" },
                        { value: "#FF8B94", label: "Pink" },
                        { value: "#A8E6CF", label: "Green" },
                        { value: "#FFD3B6", label: "Peach" },
                        { value: "#AA96DA", label: "Purple" },
                        { value: "#FCBAD3", label: "Rose" },
                        { value: "#B8E6E6", label: "Cyan" },
                      ].map((color) => (
                        <button
                          key={color.value}
                          onClick={() => setTextColor(color.value)}
                          className={`h-10 w-full rounded-md border-2 transition-all hover:scale-110 ${
                            textColor === color.value ? "border-primary ring-2 ring-primary" : "border-border"
                          }`}
                          style={{ backgroundColor: color.value }}
                          title={color.label}
                          aria-label={`Select ${color.label} color`}
                        />
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleCreateCard}
                    disabled={!userName.trim()}
                    className="w-full gap-2 bg-gradient-primary transition-all duration-300 hover:shadow-hover"
                    size="lg"
                  >
                    <Sparkles className="h-5 w-5" />
                    Preview Card
                  </Button>
                </Card>
              </div>

              {/* Right Side - Preview */}
              <div className="space-y-4">
                {showPreview && userName.trim() ? (
                  <>
                    <div className="text-center">
                      <h2 className="mb-2 text-2xl font-bold">Your Card Preview</h2>
                      <p className="text-muted-foreground">
                        This is how your card will look!
                      </p>
                    </div>
                    
                    <CardPreview
                      imageUrl={selectedImage.urls.regular}
                      userName={userName}
                      fontFamily={fontFamily}
                      textColor={textColor}
                    />

                    <Button
                      onClick={handleDownload}
                      className="w-full gap-2 bg-gradient-secondary transition-all duration-300 hover:shadow-hover"
                      size="lg"
                    >
                      <Download className="h-5 w-5" />
                      Download Card
                    </Button>
                  </>
                ) : (
                  <Card className="flex aspect-[4/5] items-center justify-center p-8 text-center shadow-card">
                    <div>
                      <Sparkles className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                      <p className="text-lg text-muted-foreground">
                        Enter your name and click "Preview Card" to see your personalized thank you card
                      </p>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
