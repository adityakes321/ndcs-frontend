import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNotifications } from "@/contexts/NotificationContext";
import { Bell, CheckCheck, AlertCircle, Info, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";

const typeConfig = {
  approval: { icon: Clock, color: "text-warning", bg: "bg-warning/10" },
  system: { icon: AlertCircle, color: "text-info", bg: "bg-info/10" },
  alert: { icon: Bell, color: "text-destructive", bg: "bg-destructive/10" },
  info: { icon: Info, color: "text-accent", bg: "bg-accent/10" },
};

export default function Notifications() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  const unreadNotifications = notifications.filter((n) => !n.read);
  const approvalNotifications = notifications.filter((n) => n.type === "approval");
  const systemNotifications = notifications.filter((n) => n.type === "system");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifications</h1>
          <p className="text-muted-foreground">
            {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button onClick={markAllAsRead} variant="outline">
            <CheckCheck className="mr-2 h-4 w-4" />
            Mark All Read
          </Button>
        )}
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">
            All
            {notifications.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {notifications.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="unread">
            Unread
            {unreadCount > 0 && (
              <Badge variant="default" className="ml-2">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="approvals">
            Approvals
            {approvalNotifications.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {approvalNotifications.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="system">
            System
            {systemNotifications.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {systemNotifications.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <NotificationList notifications={notifications} markAsRead={markAsRead} />
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          <NotificationList notifications={unreadNotifications} markAsRead={markAsRead} />
        </TabsContent>

        <TabsContent value="approvals" className="space-y-4">
          <NotificationList notifications={approvalNotifications} markAsRead={markAsRead} />
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <NotificationList notifications={systemNotifications} markAsRead={markAsRead} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function NotificationList({
  notifications,
  markAsRead,
}: {
  notifications: any[];
  markAsRead: (id: string) => void;
}) {
  if (notifications.length === 0) {
    return (
      <Card>
        <CardContent className="py-12">
          <div className="text-center">
            <Bell className="mx-auto h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 text-lg font-medium">No notifications</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              You're all caught up! Check back later for updates.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {notifications.map((notification) => {
        const config = typeConfig[notification.type];
        const Icon = config.icon;

        return (
          <Card
            key={notification.id}
            className={!notification.read ? "border-primary" : ""}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${config.bg}`}
                >
                  <Icon className={`h-5 w-5 ${config.color}`} />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-base">{notification.title}</CardTitle>
                    {!notification.read && (
                      <Badge variant="default" className="shrink-0">
                        New
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="text-sm">
                    {formatDistanceToNow(notification.timestamp, { addSuffix: true })}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{notification.message}</p>
              <div className="flex items-center gap-2">
                {notification.actionUrl && (
                  <Button asChild size="sm">
                    <Link to={notification.actionUrl}>
                      {notification.actionLabel || "View"}
                    </Link>
                  </Button>
                )}
                {!notification.read && (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => markAsRead(notification.id)}
                  >
                    Mark as Read
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </>
  );
}
