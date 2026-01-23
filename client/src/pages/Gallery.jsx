import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, Search, Heart } from "lucide-react";

export default function Gallery() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [likedDesigns, setLikedDesigns] = useState(new Set());

  useEffect(() => {
    fetchCategories();
    fetchGallery();
  }, [selectedCategory, searchQuery]);

  const fetchCategories = async () => {
    try {
      const response = await fetch("/api/categories");
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (err) {
      console.error("Error fetching categories:", err);
    }
  };

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedCategory) params.append("categoryId", selectedCategory);
      if (searchQuery) params.append("search", searchQuery);
      params.append("limit", "20");

      const response = await fetch(`/api/gallery?${params}`);
      if (response.ok) {
        const data = await response.json();
        setDesigns(data.designs || []);

        // Track liked designs
        const liked = new Set();
        data.designs?.forEach((design) => {
          if (design.isLiked) liked.add(design.id);
        });
        setLikedDesigns(liked);
      }
    } catch (err) {
      console.error("Error fetching gallery:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (designId) => {
    if (!user) {
      alert("Please sign in to like designs");
      return;
    }

    try {
      const isLiked = likedDesigns.has(designId);
      const endpoint = isLiked ? "unlike" : "like";

      const response = await fetch(`/api/designs/${designId}/${endpoint}`, {
        method: "POST",
      });

      if (response.ok) {
        const newLiked = new Set(likedDesigns);
        if (isLiked) {
          newLiked.delete(designId);
        } else {
          newLiked.add(designId);
        }
        setLikedDesigns(newLiked);

        // Update designs list
        setDesigns(
          designs.map((d) =>
            d.id === designId
              ? {
                  ...d,
                  likesCount: isLiked
                    ? d.likesCount - 1
                    : d.likesCount + 1,
                }
              : d
          )
        );
      }
    } catch (err) {
      console.error("Error toggling like:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-purple-500/20 bg-slate-900/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-2xl font-bold"
          >
            <Sparkles className="w-8 h-8 text-purple-400" />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Neura
            </span>
          </button>
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => setLocation("/generate")}
              className="border-purple-500/50"
            >
              Create Design
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
            Design Gallery
          </h1>
          <p className="text-xl text-gray-300">
            Explore designs created by the community
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search designs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 pl-12 pr-4 py-3 focus:border-purple-400 focus:outline-none"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("")}
              className={`px-4 py-2 rounded-full font-medium transition ${
                selectedCategory === ""
                  ? "bg-purple-500 text-white"
                  : "bg-slate-800/50 text-gray-300 hover:bg-slate-700/50"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id.toString())}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  selectedCategory === cat.id.toString()
                    ? "bg-purple-500 text-white"
                    : "bg-slate-800/50 text-gray-300 hover:bg-slate-700/50"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Designs Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-12 h-12 text-purple-400 animate-spin" />
          </div>
        ) : designs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {designs.map((design) => (
              <div
                key={design.id}
                className="bg-slate-800/50 border border-purple-500/30 rounded-2xl overflow-hidden hover:border-purple-400/50 transition group cursor-pointer"
                onClick={() => setLocation(`/results/${design.id}`)}
              >
                {/* Image */}
                <div className="relative aspect-video bg-slate-700/50 overflow-hidden">
                  {design.images && design.images.length > 0 ? (
                    <img
                      src={design.images[0].url}
                      alt={design.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No image
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-white mb-2 line-clamp-2">
                    {design.title}
                  </h3>

                  {design.description && (
                    <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                      {design.description}
                    </p>
                  )}

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-purple-500/20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(design.id);
                      }}
                      className={`flex items-center gap-1 text-sm font-medium transition ${
                        likedDesigns.has(design.id)
                          ? "text-pink-400"
                          : "text-gray-400 hover:text-pink-400"
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          likedDesigns.has(design.id) ? "fill-current" : ""
                        }`}
                      />
                      {design.likesCount}
                    </button>
                    <span className="text-xs text-gray-500">
                      {new Date(design.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-6">
              No designs found. Try adjusting your filters or search query.
            </p>
            <Button
              onClick={() => setLocation("/generate")}
              className="bg-gradient-to-r from-purple-500 to-pink-500"
            >
              Create the First Design
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
