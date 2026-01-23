import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, Download, Share2, Heart } from "lucide-react";

export default function Results() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [match, params] = useRoute("/results/:id");
  const [design, setDesign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!match || !params?.id) return;

    const fetchDesign = async () => {
      try {
        const response = await fetch(`/api/designs/${params.id}`);
        if (!response.ok) throw new Error("Design not found");
        const data = await response.json();
        setDesign(data);
        setLiked(data.isLiked || false);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDesign();
  }, [match, params?.id]);

  const handleLike = async () => {
    if (!user) return;

    try {
      const endpoint = liked ? "unlike" : "like";
      const response = await fetch(`/api/designs/${params.id}/${endpoint}`, {
        method: "POST",
      });

      if (response.ok) {
        setLiked(!liked);
        setDesign({
          ...design,
          likesCount: liked
            ? design.likesCount - 1
            : design.likesCount + 1,
        });
      }
    } catch (err) {
      console.error("Error toggling like:", err);
    }
  };

  const handleExport = async (format) => {
    try {
      const response = await fetch(`/api/designs/${params.id}/export`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ format }),
      });

      if (!response.ok) throw new Error("Export failed");

      const data = await response.json();
      // In production, trigger download from data.downloadUrl
      alert(`Design exported as ${format.toUpperCase()}`);
    } catch (err) {
      console.error("Error exporting:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-purple-400 animate-spin" />
      </div>
    );
  }

  if (error || !design) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Design not found</h1>
          <Button onClick={() => setLocation("/")} className="mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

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
              Create New
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
            Design Results
          </h1>
          <p className="text-gray-300">
            Your prompt: <span className="text-white italic">"{design.promptText}"</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-12">
          <Button
            onClick={() => handleLike()}
            variant={liked ? "default" : "outline"}
            className={liked ? "bg-pink-500 hover:bg-pink-600" : "border-purple-500/50"}
          >
            <Heart className={`w-5 h-5 mr-2 ${liked ? "fill-current" : ""}`} />
            {design.likesCount} Likes
          </Button>

          <Button
            onClick={() => handleExport("png")}
            variant="outline"
            className="border-purple-500/50"
          >
            <Download className="w-5 h-5 mr-2" />
            Export PNG
          </Button>

          <Button
            onClick={() => handleExport("pdf")}
            variant="outline"
            className="border-purple-500/50"
          >
            <Download className="w-5 h-5 mr-2" />
            Export PDF
          </Button>

          <Button
            onClick={() => handleExport("style-guide")}
            variant="outline"
            className="border-purple-500/50"
          >
            <Download className="w-5 h-5 mr-2" />
            Style Guide
          </Button>

          <Button
            variant="outline"
            className="border-purple-500/50 ml-auto"
          >
            <Share2 className="w-5 h-5 mr-2" />
            Share
          </Button>
        </div>

        {/* Design Variations */}
        <div className="grid md:grid-cols-3 gap-8">
          {design.images && design.images.length > 0 ? (
            design.images.map((image, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-purple-500/30 rounded-2xl overflow-hidden hover:border-purple-400/50 transition group"
              >
                <div className="relative aspect-video bg-slate-700/50 overflow-hidden">
                  <img
                    src={image.url}
                    alt={`Variation ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-4">
                    <span className="text-white font-semibold">
                      Variation {index + 1}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-400">
                    {image.width}x{image.height}px
                  </p>
                  <Button
                    size="sm"
                    className="w-full mt-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  >
                    Use This Design
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <p className="text-gray-400">No design images available</p>
            </div>
          )}
        </div>

        {/* Additional Actions */}
        <div className="mt-16 bg-slate-800/50 border border-purple-500/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-white mb-6">What's next?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-white mb-2">
                🎨 Customize
              </h3>
              <p className="text-gray-300 text-sm">
                Download and customize the design in your favorite design tool
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">
                🚀 Develop
              </h3>
              <p className="text-gray-300 text-sm">
                Use the style guide to implement the design in your website
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">
                📤 Share
              </h3>
              <p className="text-gray-300 text-sm">
                Share your design with the community and get feedback
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
