import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Key, ExternalLink, X } from "lucide-react";
import { toast } from "sonner";

interface ApiKeySetupProps {
  onApiKeySet: (key: string) => void;
  onUseDemoImages: () => void;
  onClose?: () => void;
}

export const ApiKeySetup = ({ onApiKeySet, onUseDemoImages, onClose }: ApiKeySetupProps) => {
  const [apiKey, setApiKey] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey.trim()) {
      toast.error("Please enter an API key");
      return;
    }
    onApiKeySet(apiKey.trim());
  };

  return (
    <Card className="mx-auto max-w-2xl p-6 shadow-hover md:p-8">
      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 transition-colors hover:bg-muted"
        >
          <X className="h-5 w-5" />
        </button>
      )}
      
      <div className="mb-6 flex items-center gap-3">
        <div className="rounded-full bg-gradient-primary p-3">
          <Key className="h-6 w-6 text-primary-foreground" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Unsplash API Setup</h2>
          <p className="text-muted-foreground">Connect to thousands of free images</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-lg bg-muted/50 p-4">
          <h3 className="mb-2 font-semibold">How to get your free API key:</h3>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="font-semibold">1.</span>
              <span>
                Visit{" "}
                <a
                  href="https://unsplash.com/developers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:underline"
                >
                  Unsplash Developers
                  <ExternalLink className="h-3 w-3" />
                </a>
              </span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">2.</span>
              <span>Create a free account or sign in</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">3.</span>
              <span>Create a new application (Demo/Development)</span>
            </li>
            <li className="flex gap-2">
              <span className="font-semibold">4.</span>
              <span>Copy your "Access Key"</span>
            </li>
          </ol>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="apiKey" className="mb-2 block text-sm font-medium">
              Paste Your Access Key
            </label>
            <Input
              id="apiKey"
              type="text"
              placeholder="Enter your Unsplash Access Key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="h-12 font-mono text-sm"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-primary transition-all duration-300 hover:shadow-hover"
            size="lg"
          >
            <Key className="mr-2 h-5 w-5" />
            Connect to Unsplash
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Or</span>
          </div>
        </div>

        <Button
          onClick={onUseDemoImages}
          variant="outline"
          className="w-full transition-all duration-300 hover:shadow-card"
          size="lg"
        >
          Try with Demo Images
        </Button>
      </div>
    </Card>
  );
};
