import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  initialValue?: string;
}

export const SearchBar = ({ onSearch, initialValue = "" }: SearchBarProps) => {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (value.trim()) {
        onSearch(value.trim());
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [value, onSearch]);

  return (
    <div className="relative w-full">
      <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="text"
        placeholder="Search for images... (e.g., nature, celebration, pets)"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-14 pl-12 pr-4 text-base shadow-card transition-all duration-300 focus:shadow-hover"
      />
    </div>
  );
};
