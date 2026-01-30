import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import { AppLayout } from "@/components/layout/AppLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Suspense } from "react";
import MajorAndNonMajorPorts from "./pages/MasterManagement/GroupA/Organizations";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Verify2FA from "./pages/Verify2FA";
import Dashboard from "./pages/Dashboard";
import UserManagementMain from "./pages/UserManagement/UserManagement.Main";
import Content from "./pages/RoleManagement";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Help from "./pages/Help";
import Accessibility from "./pages/Accessibility";
import NotFound from "./pages/NotFound";
import Profile from "./pages/Profile";
import NonPortOrganization from "./pages/MasterManagement/GroupB";
import IndianStates from "./pages/MasterManagement/GroupC";
import { Group } from "lucide-react";
import GroupA from "./pages/License Management/GroupA";
import GroupB from "./pages/License Management/GroupB";
import VesselRegistry from "./pages/VesselRegistry/VesselRegistry";
import CrewManning from "./pages/CrewManning/CrewManning";
import ComplianceInspection from "./pages/ComplianceInspection/ComplianceInspection";
import AnalyticsReporting from "./pages/AnalyticsReporting/AnalyticsReporting";
import VoyageRoute from "./pages/VoyageRoute/VoyageRoute";
import GroupC from "./pages/License Management/GroupC";
import GroupD from "./pages/License Management/GroupD";
import GroupE from "./pages/License Management/GroupE";
const queryClient = new QueryClient();

function AppRoutes() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Landing />}
      />
      <Route
        path="/login"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />}
      />
      <Route
        path="/register"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />}
      />
      <Route
        path="/forgot-password"
        element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <ForgotPassword />}
      />
      <Route path="/verify-2fa" element={<Verify2FA />} />

      {/* Protected routes with layout */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Dashboard />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/users-Management"
        element={
          <ProtectedRoute allowedRoles={["admin", "moderator"]}>
            <AppLayout>
              <UserManagementMain />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute allowedRoles={["admin", "moderator"]}>
            <AppLayout>
              <Profile />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Master-Management/Organizations"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AppLayout>
              <MajorAndNonMajorPorts />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Master-Management/Non-Port-Organization"
        element={
          <ProtectedRoute>
            <AppLayout>
              <NonPortOrganization />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Master-Management/Indian-States"
        element={
          <ProtectedRoute>
            <AppLayout>
              <IndianStates />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/License-Management/GroupA"
        element={
          <ProtectedRoute>
            <AppLayout>
              <GroupA />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/License-Management/GroupB"
        element={
          <ProtectedRoute>
            <AppLayout>
              <GroupB />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Role-Management"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Content />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Vessel-Registry"
        element={
          <ProtectedRoute>
            <AppLayout>
              <VesselRegistry />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Crew-Manning"
        element={
          <ProtectedRoute>
            <AppLayout>
              <CrewManning />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Compliance-Inspection"
        element={
          <ProtectedRoute>
            <AppLayout>
              <ComplianceInspection />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Analytics-Reporting"
        element={
          <ProtectedRoute>
            <AppLayout>
              <AnalyticsReporting />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/Voyage-Route"
        element={
          <ProtectedRoute>
            <AppLayout>
              <VoyageRoute />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/License-Management/GroupC"
        element={
          <ProtectedRoute>
            <AppLayout>
              <GroupC />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/License-Management/GroupD"
        element={
          <ProtectedRoute>
            <AppLayout>
              <GroupD />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/License-Management/GroupE"
        element={
          <ProtectedRoute>
            <AppLayout>
              <GroupE />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/notifications"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Notifications />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Settings />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/help"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Help />
            </AppLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/accessibility"
        element={
          <ProtectedRoute>
            <AppLayout>
              <Accessibility />
            </AppLayout>
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter future={{ v7_relativeSplatPath: true, v7_startTransition: true }}>
      <ThemeProvider>
        <AuthProvider>
          <NotificationProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <Suspense fallback={
                <div className="flex h-screen w-screen items-center justify-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                </div>
              }>
                <AppRoutes />
              </Suspense>
            </TooltipProvider>
          </NotificationProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
