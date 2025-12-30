import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Search, Phone, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How do I reset my password?",
    answer:
      "Click on 'Forgot Password' on the login page. Enter your registered email address, and you'll receive a password reset link. Follow the instructions in the email to create a new password.",
  },
  {
    question: "How do I enable two-factor authentication?",
    answer:
      "Go to Settings > Security and toggle on 'Two-Factor Authentication'. You'll be guided through the setup process to link your mobile device or authenticator app.",
  },
  {
    question: "What browsers are supported?",
    answer:
      "The portal supports the latest versions of Chrome, Firefox, Safari, and Edge. For the best experience, we recommend keeping your browser updated to the latest version.",
  },
  {
    question: "How do I submit content for review?",
    answer:
      "Navigate to Content Management, click 'Create Content', fill in the required fields, and select 'Submit for Review'. The content will be sent to the appropriate reviewers based on your organization's workflow.",
  },
  {
    question: "Can I access the portal from mobile devices?",
    answer:
      "Yes, the portal is fully responsive and optimized for mobile devices. You can access all features from your smartphone or tablet using any modern mobile browser.",
  },
  {
    question: "How do I change my display language?",
    answer:
      "Go to Settings > Language & Region and select your preferred language from the dropdown menu. The interface will update immediately to reflect your choice.",
  },
  {
    question: "What should I do if I encounter an error?",
    answer:
      "If you encounter an error, try refreshing the page first. If the issue persists, note the error message and contact our support team using the contact information below.",
  },
  {
    question: "How do I manage user permissions?",
    answer:
      "Only administrators can manage user permissions. Go to User Management, select a user, click 'Edit', and update their role and permissions. Changes take effect immediately.",
  },
];

export default function Help() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Help & Support</h1>
        <p className="text-muted-foreground">
          Find answers to common questions and get support
        </p>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search for help articles..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Phone className="h-6 w-6" />
            </div>
            <CardTitle>Phone Support</CardTitle>
            <CardDescription>Available Mon-Fri, 9 AM - 6 PM IST</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-lg font-semibold">1800-111-XXXX</p>
            <Button variant="outline" className="w-full">
              Call Now
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Mail className="h-6 w-6" />
            </div>
            <CardTitle>Email Support</CardTitle>
            <CardDescription>Response within 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-lg font-semibold">support@gov.in</p>
            <Button variant="outline" className="w-full">
              Send Email
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <MessageCircle className="h-6 w-6" />
            </div>
            <CardTitle>Live Chat</CardTitle>
            <CardDescription>Chat with our support team</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">Available now</p>
            <Button className="w-full">Start Chat</Button>
          </CardContent>
        </Card>
      </div>

      {/* FAQs */}
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>
            {filteredFaqs.length} question{filteredFaqs.length !== 1 ? "s" : ""} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredFaqs.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {filteredFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="py-8 text-center">
              <p className="text-muted-foreground">
                No results found. Try a different search term or contact support.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Additional Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <Button variant="outline" className="h-auto flex-col items-start p-4">
              <span className="font-semibold">User Guide</span>
              <span className="mt-1 text-sm text-muted-foreground">
                Comprehensive documentation for all features
              </span>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4">
              <span className="font-semibold">Video Tutorials</span>
              <span className="mt-1 text-sm text-muted-foreground">
                Step-by-step video walkthroughs
              </span>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4">
              <span className="font-semibold">System Status</span>
              <span className="mt-1 text-sm text-muted-foreground">
                Check current system health and uptime
              </span>
            </Button>
            <Button variant="outline" className="h-auto flex-col items-start p-4">
              <span className="font-semibold">API Documentation</span>
              <span className="mt-1 text-sm text-muted-foreground">
                For developers integrating with the portal
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
