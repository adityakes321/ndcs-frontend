
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useToast } from "@/hooks/use-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";
import { Shield, Bell, Globe, Palette, User } from "lucide-react";
import { useState } from "react";

export default function Settings() {
  const { user } = useAuth();
  const { theme, setTheme, fontSize, setFontSize, reducedMotion, toggleReducedMotion } = useTheme();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<"profile" | "password">("profile");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loadingPassword, setLoadingPassword] = useState(false);

  const validatePasswordStrength = (password: string): boolean => {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleSave = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile information has been successfully updated.",
    });
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");

    if (!oldPassword || !newPassword || !confirmPassword) {
      setPasswordError("All password fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("New Password and Confirm Password do not match");
      return;
    }

    if (!validatePasswordStrength(newPassword)) {
      setPasswordError(
        "Password must be at least 8 characters with uppercase, lowercase, and number"
      );
      return;
    }

    setLoadingPassword(true);

    try {
      // TODO: Call API to change password with oldPassword and newPassword
      toast({
        title: "Password Changed Successfully",
        description: "Your password has been updated.",
      });
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      setPasswordError(err.message || "Failed to change password");
    } finally {
      setLoadingPassword(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab Toggle */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab("profile")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                activeTab === "profile"
                  ? "bg-[#E64833] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <User className="inline-block mr-2 h-4 w-4" />
              My Profile
            </button>
            <button
              onClick={() => setActiveTab("password")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                activeTab === "password"
                  ? "bg-[#E64833] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              <Shield className="inline-block mr-2 h-4 w-4" />
              Reset Password
            </button>
          </div>
        </CardContent>
      </Card>

      {/* My Profile Tab */}
      {activeTab === "profile" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <CardTitle>Profile Information</CardTitle>
            </div>
            <CardDescription>Update your personal information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue={user?.name} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" defaultValue={user?.email} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobile">Mobile Number</Label>
              <Input id="mobile" type="tel" defaultValue={user?.mobile} />
            </div>
            <Button 
              onClick={handleSave}
              className="bg-[#E64833] hover:bg-[#d43823]"
            >
              Update Profile
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Reset Password Tab */}
      {activeTab === "password" && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <CardTitle>Reset Password</CardTitle>
            </div>
            <CardDescription>Update your password</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleChangePassword} className="space-y-4">
              {passwordError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{passwordError}</AlertDescription>
                </Alert>
              )}

              {/* Old Password */}
              <div className="space-y-2">
                <Label htmlFor="oldPassword">Old Password</Label>
                <Input
                  id="oldPassword"
                  type="password"
                  placeholder="Old Password"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  required
                />
              </div>

              {/* New Password */}
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input
                  id="newPassword"
                  type="password"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                />
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
              </div>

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
                disabled={loadingPassword}
                className="bg-[#E64833] hover:bg-[#d43823]"
              >
                {loadingPassword ? "Changing..." : "Change Password"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

    </div>
  )
}