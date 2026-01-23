import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, Trash2 } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function MyDesigns() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    if (!isAuthenticated) return;
    fetchMyDesigns();
  }, [isAuthenticated]);

  const fetchMyDesigns = async () => {
    try {
      const response = await fetch("/api/designs/my-designs");
      if (response.ok) {
        const data = await response.json();
        setDesigns(data);
      }
    } catch (err) {
      console.error("Error fetching designs:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (designId) => {
    if (!confirm("Are you sure you want to delete this design?")) return;

    setDeleting(designId);
    try {
      const response = await fetch(`/api/designs/${designId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setDesigns(designs.filter((d) => d.id !== designId));
      }
    } catch (err) {
      console.error("Error deleting design:", err);
    } finally {
      setDeleting(null);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Sign in to view your designs
          </h1>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500 mt-4"
          >
            Sign In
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
              Create New Design
            </Button>
            <Button
              variant="outline"
              onClick={() => setLocation("/gallery")}
              className="border-purple-500/50"
            >
              Gallery
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
            My Designs
          </h1>
          <p className="text-xl text-gray-300">
            Manage and view all your created designs
          </p>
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
                className="bg-slate-800/50 border border-purple-500/30 rounded-2xl overflow-hidden hover:border-purple-400/50 transition group"
              >
                {/* Image */}
                <div
                  className="relative aspect-video bg-slate-700/50 overflow-hidden cursor-pointer"
                  onClick={() => setLocation(`/results/${design.id}`)}
                >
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

                  <p className="text-xs text-gray-500 mb-4">
                    Created{" "}
                    {new Date(design.createdAt).toLocaleDateString()}
                  </p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => setLocation(`/results/${design.id}`)}
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      View
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(design.id)}
                      disabled={deleting === design.id}
                      className="border-red-500/50 hover:border-red-400 hover:text-red-400"
                    >
                      {deleting === design.id ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Trash2 className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-6">
              You haven't created any designs yet.
            </p>
            <Button
              onClick={() => setLocation("/generate")}
              className="bg-gradient-to-r from-purple-500 to-pink-500"
            >
              Create Your First Design
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
