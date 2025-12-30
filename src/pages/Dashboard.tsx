import { useAuth } from "@/contexts/AuthContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Activity,
  UserCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">
          {getGreeting()}, {user?.name}
        </h1>
        <p className="text-muted-foreground">
          Welcome to your {user?.role?.replace("_", " ")} dashboard
        </p>
      </div>

      {user?.role === "admin" && <AdminDashboard />}
      {user?.role === "content_manager" && <ContentManagerDashboard />}
      {user?.role === "moderator" && <ModeratorDashboard />}
      {user?.role === "end_user" && <EndUserDashboard />}
    </div>
  );
}

function AdminDashboard() {
  const stats = [
    { label: "Total Users", value: "1,284", change: "+12%", icon: Users, trend: "up" },
    { label: "Active Content", value: "456", change: "+8%", icon: FileText, trend: "up" },
    { label: "Pending Approvals", value: "23", change: "-15%", icon: Clock, trend: "down" },
    { label: "System Health", value: "98.5%", change: "+0.3%", icon: Activity, trend: "up" },
  ];

  const recentActivity = [
    { action: "New user registered", user: "Priya Sharma", time: "5 minutes ago", type: "user" },
    { action: "Content published", user: "Amit Patel", time: "15 minutes ago", type: "content" },
    { action: "User role updated", user: "System", time: "1 hour ago", type: "system" },
    { action: "Approval granted", user: "Rajesh Kumar", time: "2 hours ago", type: "approval" },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${stat.trend === "up" ? "text-accent" : "text-destructive"}`}>
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest actions across the portal</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                    <Activity className="h-4 w-4" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      by {activity.user} • {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button asChild className="w-full justify-start">
              <Link to="/users">
                <Users className="mr-2 h-4 w-4" />
                Manage Users
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/content">
                <FileText className="mr-2 h-4 w-4" />
                Review Content
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/analytics">
                <TrendingUp className="mr-2 h-4 w-4" />
                View Analytics
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full justify-start">
              <Link to="/settings">
                <Activity className="mr-2 h-4 w-4" />
                System Settings
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

function ContentManagerDashboard() {
  const contentStats = [
    { label: "Draft Content", value: "12", icon: FileText },
    { label: "In Review", value: "5", icon: Clock },
    { label: "Published", value: "143", icon: CheckCircle2 },
    { label: "Scheduled", value: "8", icon: TrendingUp },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contentStats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Recent Content</CardTitle>
          <CardDescription>Items you've created or updated recently</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { title: "Policy Update Notice", status: "published", date: "2 days ago" },
              { title: "Service Guidelines", status: "in_review", date: "3 days ago" },
              { title: "Annual Report Draft", status: "draft", date: "5 days ago" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.date}</p>
                </div>
                <Badge variant={item.status === "published" ? "default" : "secondary"}>
                  {item.status.replace("_", " ")}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}

function ModeratorDashboard() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Review Queue</CardTitle>
          <CardDescription>Items awaiting your review</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { title: "User content submission", priority: "high", time: "30 min" },
              { title: "Comment moderation", priority: "medium", time: "1 hour" },
              { title: "Policy review", priority: "low", time: "2 hours" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge
                    variant={
                      item.priority === "high"
                        ? "destructive"
                        : item.priority === "medium"
                        ? "default"
                        : "secondary"
                    }
                  >
                    {item.priority}
                  </Badge>
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">SLA: {item.time}</p>
                  </div>
                </div>
                <Button size="sm">Review</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Today's Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Items Reviewed</span>
            <span className="text-2xl font-bold">24</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Approved</span>
            <span className="text-2xl font-bold text-accent">18</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Rejected</span>
            <span className="text-2xl font-bold text-destructive">6</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function EndUserDashboard() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Welcome to the Portal</CardTitle>
          <CardDescription>Access services and information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            This portal provides access to various government services and information. Use the navigation
            menu to explore available services.
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            <Button asChild>
              <Link to="/content">
                <FileText className="mr-2 h-4 w-4" />
                Browse Content
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/help">
                <Activity className="mr-2 h-4 w-4" />
                Get Help
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { title: "New e-Services launched", date: "Today" },
              { title: "System maintenance scheduled", date: "Yesterday" },
              { title: "Policy update published", date: "2 days ago" },
            ].map((update, index) => (
              <div key={index} className="flex justify-between">
                <span className="font-medium">{update.title}</span>
                <span className="text-sm text-muted-foreground">{update.date}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
