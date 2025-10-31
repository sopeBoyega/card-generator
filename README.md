# 🎨 Thank You Card Generator

A beautiful, interactive web application for creating personalized thank-you cards using stunning images from Unsplash. Built with React, TypeScript, and Canvas API.

## ✨ Features

- 🖼️ **Image Search & Selection** - Browse thousands of high-quality images from Unsplash
- 🎯 **Smart Search** - Debounced search with pagination for optimal performance
- 🎨 **Customization Options** - Choose from 6 beautiful fonts and custom text colors
- 👁️ **Live Preview** - Real-time card preview as you customize
- 📥 **High-Quality Export** - Download cards as 800x1000px PNG images (4:5 ratio)
- 🎭 **Demo Mode** - Try the app without an API key using curated demo images
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- ⚡ **Performance Optimized** - React Query caching and debounced search

## 🚀 Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful component library
<!-- 
### State & Data Management
- **@tanstack/react-query** - Server state management with intelligent caching
- **React Hooks** - Local state management -->

### Key Libraries
- **Canvas API** - Dynamic image generation with text overlay
- **Unsplash API** - High-quality image search and retrieval
- **Lucide React** - Icon library
- **React Router** - Client-side routing

## 📦 Getting Started

### Prerequisites
- Node.js 16+ and npm installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Unsplash API key (optional - demo mode available)

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm install

# Start development server
npm run dev
```

### Getting an Unsplash API Key

1. Create a free account at [Unsplash Developers](https://unsplash.com/developers)
2. Create a new application
3. Copy your "Access Key"
4. Enter it in the app when prompted

**Note:** Demo mode is available if you want to try the app without an API key.
You can use mine better still 3PIjXU2auHyGGDyA6Vq_ZTIsZFA-WS5yGakHm6GqHl4

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── ApiKeySetup.tsx        # API key management modal
│   ├── CardPreview.tsx        # Live card preview component
│   ├── ImageCard.tsx          # Image selection card
│   ├── Pagination.tsx         # Pagination controls
│   └── SearchBar.tsx          # Debounced search input
├── lib/
│   ├── cardGenerator.ts       # Canvas API card generation logic
│   ├── demoImages.ts          # Demo mode fallback images
│   ├── unsplash.ts            # Unsplash API integration
│   └── utils.ts               # Utility functions
├── pages/
│   ├── Index.tsx              # Main application page
│   └── NotFound.tsx           # 404 page
├── types/
│   └── unsplash.ts            # TypeScript interfaces
├── App.tsx                    # Root component
├── main.tsx                   # Entry point
└── index.css                  # Global styles & design tokens
```

## 🎯 Key Components Breakdown

### `src/pages/Index.tsx` (Main Orchestrator)
The central hub managing:
- **State Management** - 9 pieces of state (selected image, user name, search query, page, etc.)
- **React Query Integration** - Two queries for random images and search results
- **View Switching** - Toggles between image selection and card creation views
- **Event Handlers** - Search, selection, preview, download, reset logic

### `src/lib/cardGenerator.ts` (Canvas Magic)
Generates thank-you cards using HTML5 Canvas:
```typescript
generateCardImage(imageUrl, userName, fontFamily, textColor)
```
- Creates 800x1000px canvas (4:5 aspect ratio)
- Loads image with CORS handling
- Adds semi-transparent overlay for text visibility
- Draws text with thick black outline for readability
- Returns base64 PNG data URL

**Key Technique:** Text outline ensures readability on any background:
1. Draw thick black stroke (`strokeText`)
2. Fill with colored text (`fillText`) on top

### `src/lib/unsplash.ts` (API Integration)
Manages Unsplash API:
- **API Key Management** - localStorage persistence
- **Random Images** - Fetches 4 random images
- **Search** - Paginated search with query support
- **Error Handling** - Proper error messages

### `src/components/CardPreview.tsx` (Live Preview)
Real-time preview using:
- `useEffect` hook triggers regeneration on any change
- Debounced generation prevents excessive renders
- Skeleton loading state during generation
- Automatic cleanup of previous previews

## 🔧 React Query Architecture

### Why React Query?
Provides intelligent caching, automatic refetching, and optimized data fetching:

```typescript
const { data: randomImages, isLoading: randomLoading } = useQuery({
  queryKey: ["randomImages"],
  queryFn: () => fetchRandomImages(4),
  enabled: !searchQuery && hasApiKey && !useDemoMode
});
```

### Cache Strategy
- **Query Keys** - `["randomImages"]` and `["searchImages", query, page]`
- **Conditional Fetching** - `enabled` flag prevents unnecessary API calls
- **Automatic Caching** - Repeated searches use cached data
- **Background Updates** - Stale data refreshes automatically

### Pagination
When `searchQuery` or `currentPage` changes, React Query:
1. Checks cache for existing data
2. Serves cached data instantly if available
3. Fetches fresh data in background if stale

## 🎨 Customization Options

### Available Fonts
- Inter (default)
- Playfair Display
- Montserrat
- Poppins
- Lora
- Roboto

### Color Picker
Full color picker for text customization with a default white color optimized for readability.

## 🏗️ Development

### Run Locally
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```




## 🔍 How It Works

### Application Flow

```
User Opens App
    ↓
Has API Key? → No → Demo Mode (curated images)
    ↓ Yes
    ↓
Image Selection View
    ├─ Search Images (debounced 500ms)
    ├─ Browse Random Images
    └─ Paginate Results
    ↓
Select Image
    ↓
Card Creation View
    ├─ Enter Name
    ├─ Choose Font
    ├─ Pick Color
    └─ Preview Updates Live
    ↓
Download Card (Canvas → PNG)
```

### Canvas Generation Process

1. **Create Canvas** - 800x1000px invisible canvas
2. **Load Image** - Async load with CORS headers
3. **Draw Background** - Stretch image to canvas size
4. **Add Overlay** - Semi-transparent dark layer (10% opacity)
5. **Draw Text Outline** - Thick black stroke for contrast
6. **Draw Text Fill** - Colored text on top
7. **Export** - Convert to base64 PNG data URL

### State Management Flow

```
Index.tsx (Central State)
    ├─ selectedImage: UnsplashImage | null
    ├─ userName: string
    ├─ searchQuery: string
    ├─ currentPage: number
    ├─ showPreview: boolean
    ├─ useDemoMode: boolean
    ├─ hasApiKey: boolean
    ├─ fontFamily: string
    └─ textColor: string
```

All state changes trigger React re-renders and potentially React Query refetches based on `queryKey` dependencies.

## 🐛 Troubleshooting

### CORS Errors
If you see CORS errors when generating cards:
- Ensure `img.crossOrigin = "anonymous"` is set (already implemented)
- Check that Unsplash images are accessible
- Verify browser console for specific CORS messages

### API Key Issues
- Verify API key is correct on [Unsplash Dashboard](https://unsplash.com/oauth/applications)
- Check API rate limits (50 requests/hour for free tier)
- Try demo mode as fallback

### Image Not Loading
- Check network tab for failed requests
- Verify Unsplash API is accessible
- Ensure API key has proper permissions

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🔗 Useful Links

- [Unsplash API Documentation](https://unsplash.com/documentation)
- [Canvas API Reference](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [React Query Documentation](https://tanstack.com/query/latest)

## 💡 Future Enhancements

Potential features for future development:
- Multiple text lines and positioning options
- Additional design templates
- Social media sharing integration
- Batch card generation
- Save drafts functionality
- Custom image upload support
