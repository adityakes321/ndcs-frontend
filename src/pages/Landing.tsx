import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  FileText,
  Users,
  Shield,
  Bell,
  TrendingUp,
  ArrowRight,
  Phone,
  Mail,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-hover py-20 text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 bg-secondary text-secondary-foreground" variant="secondary">
              Government of India | भारत सरकार
            </Badge>
            <h1 className="mb-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
              Digital Government Portal
            </h1>
            <p className="mb-8 text-lg opacity-90 sm:text-xl">
              Access government services, information, and resources in one unified platform.
              Secure, accessible, and designed for all citizens.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link to="/login">
                  Sign In
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/register">Create Account</Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.1),transparent)]" />
      </section>

      {/* Search Section */}
      <section className="border-b bg-card py-8">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for services, information, or documents..."
                className="h-14 pl-12 pr-4 text-base"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold">Quick Access</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Public Services",
                description: "Access essential government services",
                icon: FileText,
                href: "/content",
              },
              {
                title: "User Portal",
                description: "Manage your account and preferences",
                icon: Users,
                href: "/login",
              },
              {
                title: "Security",
                description: "Learn about data protection",
                icon: Shield,
                href: "/accessibility",
              },
              {
                title: "Announcements",
                description: "Latest updates and notifications",
                icon: Bell,
                href: "/notifications",
              },
            ].map((item) => (
              <Card key={item.title} className="group transition-shadow hover:shadow-md">
                <CardHeader>
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="ghost" className="group-hover:translate-x-1 transition-transform">
                    <Link to={item.href}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center text-3xl font-bold">Why Choose Our Portal</h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                title: "Secure & Compliant",
                description:
                  "Built with enterprise-grade security and full compliance with GIGW 3.0 standards",
                icon: Shield,
              },
              {
                title: "Accessible for All",
                description:
                  "WCAG 2.1 AA compliant with support for assistive technologies and multiple languages",
                icon: Users,
              },
              {
                title: "Always Available",
                description:
                  "24/7 access to services with 99.9% uptime and dedicated support channels",
                icon: TrendingUp,
              },
            ].map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-3xl font-bold">Latest Announcements</h2>
            <Button asChild variant="outline">
              <Link to="/notifications">View All</Link>
            </Button>
          </div>
          <div className="space-y-4">
            {[
              {
                title: "New Digital Services Launched",
                date: "November 27, 2025",
                description: "Access 15 new e-governance services through the portal",
              },
              {
                title: "Scheduled System Maintenance",
                date: "November 30, 2025",
                description: "Portal will be unavailable from 2:00 AM to 4:00 AM IST",
              },
              {
                title: "Security Update Completed",
                date: "November 25, 2025",
                description: "Enhanced authentication and encryption protocols now active",
              },
            ].map((announcement, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{announcement.title}</CardTitle>
                      <CardDescription>{announcement.date}</CardDescription>
                    </div>
                    <Badge>New</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{announcement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="border-t bg-card py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold">Need Assistance?</h2>
            <p className="mb-8 text-muted-foreground">
              Our support team is available to help you with any questions or concerns
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex items-center justify-center gap-3 rounded-lg border p-4">
                <Phone className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-sm font-medium">Helpline</p>
                  <p className="text-sm text-muted-foreground">1800-111-XXXX</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 rounded-lg border p-4">
                <Mail className="h-5 w-5 text-primary" />
                <div className="text-left">
                  <p className="text-sm font-medium">Email Support</p>
                  <p className="text-sm text-muted-foreground">support@gov.in</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
