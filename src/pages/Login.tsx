import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Slides from "@/components/constants/Slides";
import Captcha from "@/components/constants/Captcha";
import { DualPortalLogos } from "@/components/layout/DualPortalLogos";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ captcha state (correct & stable)
  const [captchaToken, setCaptchaToken] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // ✅ captcha required
    if (!captchaToken) {
      setError("Please complete the captcha verification");
      return;
    }

    setLoading(true);

    try {
      const requires2FA = await login(email, password, captchaToken);

      if (requires2FA) {
        navigate("/verify-2fa");
        return;
      }

      toast({
        title: "Login Successful",
        description: "Welcome back to the National Database of Coastal Shipping",
      });

      navigate("/dashboard");
    } catch (err: any) {
      setError(err.message || "Invalid email or password");

      // ✅ reset captcha ONLY on failure
      setCaptchaToken("");
      if (window.grecaptcha) {
        window.grecaptcha.reset();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left Hero Section */}
      <Slides />

      {/* Right Form Section */}
      <div className="flex flex-1 flex-col lg:w-1/2">
        {/* Header */}
        <div className="flex items-center justify-between p-8 pb-0">
          <h2 className="text-2xl font-bold">NDCS</h2>
          <div className="flex rounded-lg border border-gray-200 p-1">
            <button className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium shadow-sm">
              Sign In
            </button>
            <Link
              to="/register"
              className="rounded-md border border-transparent px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 flex flex-col justify-center px-8 py-12">
          <div className="max-w-sm mx-auto w-full">
            <h1 className="mb-2 text-3xl font-bold">Welcome back</h1>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-3">
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  className="h-12 border-gray-200 focus:border-gray-400"
                />

                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className="h-12 border-gray-200 focus:border-gray-400"
                />

                {/* ✅ Google reCAPTCHA v2 */}
                <Captcha
                  siteKey={import.meta.env.VITE_RECAPTCHA_SITE_KEY || "6LdAGEosAAAAAO-xRg7ERR_SmAiPfUDLAW9oXBCo"}
                  onVerify={(token) => setCaptchaToken(token)}
                  onError={() => {
                    setCaptchaToken("");
                    setError("Captcha verification failed. Please try again.");
                  }}
                  className="w-full"
                />
              </div>

              <Button
                type="submit"
                className="group h-12 w-full bg-violet-600 text-white font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:bg-violet-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                disabled={loading || !captchaToken}
              >
                {loading ? "Signing in..." : (
                  <>
                    Continue
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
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

            <div className="mt-8 flex justify-center">
              <DualPortalLogos />
            </div>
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
