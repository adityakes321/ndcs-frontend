import { useState } from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";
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
    <div className="flex h-screen overflow-hidden">
      {/* Left Hero Section */}
      <Slides />

      {/* Right Form Section */}
      <div className="flex flex-1 flex-col lg:w-1/2 h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-0">
          <h2 className="text-2xl font-bold">NDCS</h2>
          <div className="flex rounded-lg bg-[#E64833] p-1">
            <NavLink
              to="/login"
              end
              className={({ isActive }: { isActive: boolean }) =>
                isActive
                  ? "rounded-md px-4 py-2 text-sm font-medium bg-white text-[#E64833]"
                  : "rounded-md px-4 py-2 text-sm font-medium text-white/90 hover:text-white"
              }
            >
              Sign In
            </NavLink>
            <NavLink
              to="/register"
              className={({ isActive }: { isActive: boolean }) =>
                isActive
                  ? "rounded-md px-4 py-2 text-sm font-medium bg-white text-[#E64833]"
                  : "rounded-md px-4 py-2 text-sm font-medium text-white/90 hover:text-white"
              }
            >
              Register
            </NavLink>  
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 flex flex-col justify-center px-6 py-4 md:py-8 min-h-0">
          <div className="max-w-md mx-auto w-full">
            <h1 className="mb-1 text-3xl font-bold md:text-4xl">Welcome back</h1>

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
                className="group h-12 w-full bg-[#E64833] text-white font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#d43823] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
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
        <div className="px-6 pb-6">
          <div className="max-w-sm mx-auto w-full text-center text-xs text-gray-500">
            <p>© 2026 National Database of Coastal Shipping.</p>
            <p>Internal Use Only • Encrypted Access</p>
          </div>
        </div>
      </div>
    </div>
  );
}
