import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Shield } from "lucide-react";

export default function Accessibility() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Accessibility Statement</h1>
        <p className="text-muted-foreground">
          Our commitment to digital accessibility and compliance
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <CardTitle>Compliance Standards</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant="default" className="gap-1">
              <CheckCircle2 className="h-3 w-3" />
              WCAG 2.1 AA
            </Badge>
            <Badge variant="default" className="gap-1">
              <CheckCircle2 className="h-3 w-3" />
              GIGW 3.0
            </Badge>
            <Badge variant="default" className="gap-1">
              <CheckCircle2 className="h-3 w-3" />
              Section 508
            </Badge>
          </div>
          <p className="text-muted-foreground">
            This portal is designed and developed in compliance with Web Content Accessibility
            Guidelines (WCAG) 2.1 Level AA, Government of India Guidelines for Web (GIGW) 3.0,
            and Section 508 standards.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Accessibility Features</CardTitle>
          <CardDescription>Built-in features for all users</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {[
              {
                title: "Keyboard Navigation",
                description:
                  "Complete keyboard accessibility with visible focus indicators and logical tab order",
              },
              {
                title: "Screen Reader Support",
                description:
                  "Full compatibility with JAWS, NVDA, VoiceOver, and other screen readers",
              },
              {
                title: "Text Resizing",
                description:
                  "Adjustable font sizes (small, medium, large) without loss of functionality",
              },
              {
                title: "Color Contrast",
                description:
                  "All text and interactive elements meet minimum contrast ratio of 4.5:1",
              },
              {
                title: "Alternative Text",
                description:
                  "Descriptive alt text for all images and non-text content",
              },
              {
                title: "Skip Links",
                description:
                  "Skip to main content and skip to navigation links for efficient browsing",
              },
              {
                title: "Reduced Motion",
                description:
                  "Option to disable animations for users with vestibular disorders",
              },
              {
                title: "Form Labels",
                description:
                  "Clear labels, instructions, and error messages for all form fields",
              },
              {
                title: "Semantic HTML",
                description:
                  "Proper HTML5 semantic elements and ARIA labels throughout",
              },
              {
                title: "High Contrast Mode",
                description:
                  "Dedicated high contrast theme for users with visual impairments",
              },
              {
                title: "Focus Management",
                description:
                  "Logical focus order and focus trapping in modals and dialogs",
              },
              {
                title: "Multi-language Support",
                description:
                  "Interface available in multiple Indian languages with RTL support readiness",
              },
            ].map((feature, index) => (
              <li key={index} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium">{feature.title}</p>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Assistive Technologies</CardTitle>
          <CardDescription>Tested and compatible with</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="mb-2 font-medium">Screen Readers</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• JAWS (latest version)</li>
                <li>• NVDA (latest version)</li>
                <li>• VoiceOver (macOS and iOS)</li>
                <li>• TalkBack (Android)</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 font-medium">Browsers</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Chrome (latest 2 versions)</li>
                <li>• Firefox (latest 2 versions)</li>
                <li>• Safari (latest 2 versions)</li>
                <li>• Edge (latest 2 versions)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Keyboard Shortcuts</CardTitle>
          <CardDescription>Navigate efficiently using your keyboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Open search</span>
              <kbd className="rounded border bg-muted px-2 py-1 font-mono text-xs">/</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Navigate through interface</span>
              <kbd className="rounded border bg-muted px-2 py-1 font-mono text-xs">Tab</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Activate links and buttons</span>
              <kbd className="rounded border bg-muted px-2 py-1 font-mono text-xs">Enter</kbd>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Close dialogs</span>
              <kbd className="rounded border bg-muted px-2 py-1 font-mono text-xs">Esc</kbd>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Feedback & Support</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-muted-foreground">
            We are committed to ensuring digital accessibility for people with disabilities. If you
            encounter any accessibility barriers while using this portal, please contact us:
          </p>
          <div className="space-y-1">
            <p>
              <strong>Email:</strong> accessibility@gov.in
            </p>
            <p>
              <strong>Phone:</strong> 1800-111-XXXX
            </p>
          </div>
          <p className="text-sm text-muted-foreground">
            We will respond to your inquiry within 2 business days.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Continuous Improvement</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            We regularly review and test our portal to maintain and improve accessibility. This
            statement was last updated on November 28, 2025. We conduct accessibility audits
            quarterly and implement improvements based on user feedback and evolving standards.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
