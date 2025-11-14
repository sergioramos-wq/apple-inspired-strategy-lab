import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/MagneticButton";

export const HeaderMinimal = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/30 transition-all duration-300">
      <nav className="container mx-auto px-6 md:px-12 lg:px-24 py-6" aria-label="Navigation principale">
        <div className="flex items-center justify-between">
          {/* Logo - ultra minimal */}
          <a 
            href="/" 
            className="text-xl md:text-2xl font-light tracking-tight text-foreground hover:text-primary transition-colors"
          >
            ABE
          </a>
          
          {/* Nav links - hidden on mobile for ultra minimal approach */}
          <div className="hidden md:flex items-center gap-12">
            <a 
              href="#services" 
              className="text-sm font-light tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              Services
            </a>
            <a 
              href="#realisations" 
              className="text-sm font-light tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              Réalisations
            </a>
            <a 
              href="#contact" 
              className="text-sm font-light tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </a>
          </div>
          
          {/* CTA button */}
          <MagneticButton>
            <Button
              size="sm"
              variant="outline"
              className="px-6 py-2 text-xs font-light tracking-wide border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-300 rounded-none"
            >
              Soumission
            </Button>
          </MagneticButton>
        </div>
      </nav>
    </header>
  );
};
