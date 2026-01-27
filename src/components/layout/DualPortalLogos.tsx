import { cn } from "@/lib/utils";

interface DualPortalLogosProps {
  className?: string;
}

export function DualPortalLogos({ className }: DualPortalLogosProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-gray-600">Developed and Hosted by</p>
      <div
        className={cn(
          "flex items-center gap-4 max-w-full",
          className,
        )}
        aria-label="Partner institutions"
      >
      <img
        src="/logos/IITM/IITM_logo.png"
        alt="Indian Institute of Technology Madras"
        className="h-10 w-auto object-contain"
        loading="lazy"
      />
      <span className="h-8 w-px bg-gray-200" aria-hidden="true" />
      <img
        src="/logos/NTCPWC/ntcpwc-logo.jpg"
        alt="National Technology Centre for Ports, Waterways and Coasts"
        className="h-10 w-auto object-contain"
        loading="lazy"
      />
      </div>
    </div>
  );
}


