import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Loader2, Sparkles, ArrowRight } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Generate() {
  const { isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">
            Sign in to create designs
          </h1>
          <p className="text-gray-300 mb-8">
            You need to be logged in to generate designs.
          </p>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-pink-500"
          >
            Sign In Now
          </Button>
        </div>
      </div>
    );
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please describe your design");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/designs/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: prompt.trim(),
          categoryId: category ? parseInt(category) : null,
          title: prompt.substring(0, 50),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate design");
      }

      const data = await response.json();
      setLocation(`/results/${data.id}`);
    } catch (err) {
      setError(err.message || "Failed to generate design");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-purple-500/20 bg-slate-900/80 backdrop-blur-md">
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
              onClick={() => setLocation("/gallery")}
              className="border-purple-500/50"
            >
              Gallery
            </Button>
            <Button
              variant="outline"
              onClick={() => setLocation("/my-designs")}
              className="border-purple-500/50"
            >
              My Designs
            </Button>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
            Create Your Design
          </h1>
          <p className="text-xl text-gray-300">
            Describe what you want and let AI create stunning designs for you
          </p>
        </div>

        <div className="bg-slate-800/50 border border-purple-500/30 rounded-3xl p-8 sm:p-12">
          <div className="space-y-6">
            {/* Prompt Input */}
            <div>
              <label className="block text-sm font-semibold text-white mb-3">
                Design Description
              </label>
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your website design... e.g., 'A modern e-commerce site with blue and white colors, minimalist design, hero section with product showcase'"
                className="w-full h-32 bg-slate-700/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 p-4 focus:border-purple-400 focus:outline-none resize-none"
              />
              <p className="text-sm text-gray-400 mt-2">
                {prompt.length} characters
              </p>
            </div>

            {/* Category Selection */}
            <div>
              <label className="block text-sm font-semibold text-white mb-3">
                Design Category (Optional)
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-700/50 border border-purple-500/30 rounded-xl text-white p-3 focus:border-purple-400 focus:outline-none"
              >
                <option value="">Select a category</option>
                <option value="1">E-commerce</option>
                <option value="2">Portfolio</option>
                <option value="3">Blog</option>
                <option value="4">Landing Page</option>
                <option value="5">404 Page</option>
              </select>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-4 text-red-200">
                {error}
              </div>
            )}

            {/* Generate Button */}
            <div className="pt-4">
              <Button
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                size="lg"
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg py-6 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Generating Design...
                  </>
                ) : (
                  <>
                    Generate Design <ArrowRight className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </div>

            {/* Tips */}
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-6 mt-8">
              <h3 className="font-semibold text-white mb-3">💡 Tips for better designs:</h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                <li>• Be specific about colors, layout, and style</li>
                <li>• Mention your target audience or industry</li>
                <li>• Describe the mood (modern, minimalist, bold, etc.)</li>
                <li>• Include specific elements you want (hero section, cards, etc.)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
