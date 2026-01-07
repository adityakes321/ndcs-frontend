import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const slides = [
    {
      image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=2000",
      tag: "INTELLIGENCE SYSTEM",
      title: "Modernizing the\nCoastal Horizon.",
      description: "Real-time vessel tracking and national maritime data synchronization."
    },
    {
      image: "https://images.unsplash.com/photo-1524522173746-f628baad3644?auto=format&fit=crop&q=80&w=2000",
      tag: "DATA INFRASTRUCTURE",
      title: "Built for the\nNext Generation.",
      description: "A secure, unified database for every port and terminal across the coastline."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const requires2FA = await login(email, password);

      if (requires2FA) {
        navigate("/verify-2fa");
        return;
      }

      toast({
        title: "Login Successful",
        description: "Welcome back to the Government Portal",
      });
      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Hero Section */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url("${slide.image}")` }}
          >
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 flex flex-col justify-center px-12 text-white h-full">
              <div className="mb-8">
                <p className="text-sm font-medium tracking-wider uppercase opacity-90">{slide.tag}</p>
              </div>
              <h1 className="text-5xl font-bold leading-tight mb-6 whitespace-pre-line">
                {slide.title}
              </h1>
              <p className="text-lg opacity-90 max-w-md">
                {slide.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Right Form Section */}
      <div className="flex-1 lg:w-1/2 flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-8 pb-0">
          <h2 className="text-2xl font-bold">NDCS</h2>
          <div className="flex border border-gray-200 rounded-lg p-1">
            <button className="px-4 py-2 text-sm font-medium bg-white border border-gray-300 rounded-md shadow-sm">
              Sign In
            </button>
            <Link 
              to="/register"
              className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 border border-transparent rounded-md"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 flex flex-col justify-center px-8 py-12">
          <div className="max-w-sm mx-auto w-full">
            <h1 className="text-3xl font-bold mb-2">Welcome back</h1>
            <p className="text-gray-600 mb-8">Enter your credentials to manage your fleet data.</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div>
                <Input
                  id="email"
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="h-12 border-gray-200 focus:border-gray-400"
                />
              </div>

              <div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="h-12 border-gray-200 focus:border-gray-400"
                />
              </div>

              <Button 
                type="submit" 
                className="group w-full h-12 bg-black hover:bg-gray-800 text-white font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg" 
                disabled={loading}
              >
                {loading ? "Signing in..." : (
                  <>
                    Continue <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </Button>

              <div className="text-center">
                <Link
                  to="/forgot-password"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Forgot your password?
                </Link>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 pb-8">
          <div className="max-w-sm mx-auto w-full text-center text-xs text-gray-500">
            <p>© 2025 National Database of Coastal Shipping.</p>
            <p>Internal Use Only • Encrypted Access</p>
          </div>
        </div>
      </div>
    </div>
  );
}
