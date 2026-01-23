import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import {
  Sparkles,
  ArrowRight,
  Zap,
  Palette,
  Share2,
  Download,
} from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-purple-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Neura
            </span>
          </div>
          <div className="flex gap-4">
            {isAuthenticated ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => setLocation("/generate")}
                  className="border-purple-500/50 hover:border-purple-400"
                >
                  Create Design
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setLocation("/gallery")}
                  className="border-purple-500/50 hover:border-purple-400"
                >
                  Gallery
                </Button>
              </>
            ) : (
              <Button
                onClick={() => setLocation("/login")}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 inline-block">
            <div className="px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-purple-300">
                AI-Powered Design Generation
              </span>
            </div>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
              Generate Website Designs
            </span>
            <br />
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
              in Seconds
            </span>
          </h1>

          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Describe your vision. Let AI create stunning, professional website
            designs instantly. No design experience needed. No expensive agencies.
            Just pure creativity.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            {isAuthenticated ? (
              <Button
                onClick={() => setLocation("/generate")}
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg px-8 py-6"
              >
                Start Creating <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            ) : (
              <Button
                onClick={() => setLocation("/login")}
                size="lg"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg px-8 py-6"
              >
                Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            )}
            <Button
              onClick={() => setLocation("/gallery")}
              variant="outline"
              size="lg"
              className="border-purple-500/50 hover:border-purple-400 text-lg px-8 py-6"
            >
              Browse Gallery
            </Button>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative mb-20">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-3xl rounded-3xl"></div>
            <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border border-purple-500/30 p-8 sm:p-12 aspect-video flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10"></div>
              <div className="relative text-center">
                <Palette className="w-16 h-16 text-purple-400 mx-auto mb-4 opacity-50" />
                <p className="text-gray-400">
                  Your AI-generated designs will appear here
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50 border-t border-purple-500/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
            Powerful Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-slate-700/50 border border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/50 transition">
              <Zap className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">
                Lightning Fast
              </h3>
              <p className="text-gray-300">
                Generate professional designs in under 60 seconds. No waiting,
                no complexity.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-700/50 border border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/50 transition">
              <Sparkles className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">
                Multiple Variations
              </h3>
              <p className="text-gray-300">
                Get 3 unique design variations for every prompt. Choose your
                favorite or mix and match.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-700/50 border border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/50 transition">
              <Download className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">
                Easy Export
              </h3>
              <p className="text-gray-300">
                Export as PNG, PDF, or complete style guide. Ready to use or
                customize further.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-700/50 border border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/50 transition">
              <Share2 className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">
                Share & Collaborate
              </h3>
              <p className="text-gray-300">
                Share your designs with the community. Get inspiration from
                others.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="bg-slate-700/50 border border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/50 transition">
              <Palette className="w-12 h-12 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">
                Smart Categories
              </h3>
              <p className="text-gray-300">
                Designs for e-commerce, portfolios, blogs, landing pages, and
                more.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="bg-slate-700/50 border border-purple-500/30 rounded-2xl p-8 hover:border-purple-400/50 transition">
              <Sparkles className="w-12 h-12 text-pink-400 mb-4" />
              <h3 className="text-xl font-bold text-white mb-3">
                AI-Powered
              </h3>
              <p className="text-gray-300">
                Powered by cutting-edge AI models for stunning, modern designs
                every time.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent">
            Ready to Create?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of designers and developers creating amazing websites
            with Neura.
          </p>
          {isAuthenticated ? (
            <Button
              onClick={() => setLocation("/generate")}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg px-8 py-6"
            >
              Start Creating Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          ) : (
            <Button
              onClick={() => setLocation("/login")}
              size="lg"
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg px-8 py-6"
            >
              Get Started Free <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-purple-500/20 py-8 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>© 2025 Neura. AI-Powered Design Generation.</p>
        </div>
      </footer>
    </div>
  );
}
