import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Slides from "@/components/constants/Slides";
import { DualPortalLogos } from "@/components/layout/DualPortalLogos";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { toast } = useToast();

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required");
      return;
    }

    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return;
    }

    setLoading(true);

    try {
      // TODO: Call API to send password reset email
      toast({
        title: "Reset Link Sent",
        description: "A password reset link has been sent to your email address.",
      });
      navigate("/login");
    } catch (err: any) {
      setError(err.message || "Failed to send reset link");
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
          <div className="flex rounded-lg border border-gray-200 p-1">
            <Link
              to="/login"
              className="rounded-md border border-transparent px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium shadow-sm"
            >
              Register
            </Link>
          </div>
        </div>

        {/* Form */}
        <div className="flex-1 flex flex-col justify-center px-6 py-6 md:py-10 min-h-0 overflow-y-auto">
          <div className="max-w-sm mx-auto w-full">
            <h1 className="mb-2 text-3xl font-bold">Forgot your password?</h1>
            <p className="mb-6 text-gray-600">
              Enter your email address and we'll send you a link to reset your password
            </p>

            <form onSubmit={handleVerifyEmail} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* Email */}
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 border-gray-200 focus:border-gray-400"
                />

                <Button
                  type="submit"
                  className="group h-12 w-full bg-[#E64833] text-white font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#d43823] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={loading}
                >
                  {loading ? "Sending..." : (
                    <>
                      Send Reset Link
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </Button>

                <div className="text-center">
                  <Link
                    to="/login"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    Back to Sign In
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
