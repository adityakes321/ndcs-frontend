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
  const [newPassword, setNewPassword] = useState("");
  const [reEnterPassword, setReEnterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { toast } = useToast();

  const validatePasswordStrength = (password: string): boolean => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!newPassword || !reEnterPassword || !confirmPassword) {
      setError("All password fields are required");
      return;
    }

    if (newPassword !== reEnterPassword) {
      setError("New Password and Re-enter Password do not match");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New Password and Confirm Password do not match");
      return;
    }

    if (!validatePasswordStrength(newPassword)) {
      setError(
        "Password must be at least 8 characters with uppercase, lowercase, and number"
      );
      return;
    }

    setLoading(true);

    try {
      // TODO: Call API to reset password with new password
      toast({
        title: "Password Reset Successful",
        description: "Your password has been reset. Please log in with your new password.",
      });
      navigate("/login");
    } catch (err: any) {
      setError(err.message || "Failed to reset password");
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
        <div className="flex-1 flex flex-col justify-center px-8 py-12">
          <div className="max-w-sm mx-auto w-full">
            <h1 className="mb-2 text-3xl font-bold">Reset your password</h1>
            <p className="mb-6 text-gray-600">
              Create a new password for your account
            </p>

            <form onSubmit={handleVerifyEmail} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                {/* New Password */}
                <Input
                  type="password"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="h-12 border-gray-200 focus:border-gray-400"
                />

                {/* Re-enter Password */}
                <Input
                  type="password"
                  placeholder="Re-enter Password"
                  value={reEnterPassword}
                  onChange={(e) => setReEnterPassword(e.target.value)}
                  required
                  className="h-12 border-gray-200 focus:border-gray-400"
                />

                {/* Confirm Password */}
                <Input
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="h-12 border-gray-200 focus:border-gray-400"
                />

                <div className="text-xs text-gray-600 bg-gray-50 p-3 rounded">
                  <p className="font-semibold mb-2">Password must contain:</p>
                  <ul className="space-y-1">
                    <li>✓ At least 8 characters</li>
                    <li>✓ One uppercase letter (A-Z)</li>
                    <li>✓ One lowercase letter (a-z)</li>
                    <li>✓ One number (0-9)</li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="group h-12 w-full bg-[#E64833] text-white font-medium transition-all duration-300 ease-in-out hover:scale-105 hover:bg-[#d43823] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={loading}
                >
                  {loading ? "Resetting..." : (
                    <>
                      Reset Password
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
