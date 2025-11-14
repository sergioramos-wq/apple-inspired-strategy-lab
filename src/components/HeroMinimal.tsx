import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/MagneticButton";

export const HeroMinimal = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-background overflow-hidden">
      {/* Ultra minimal hero - pure typography */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24 text-center">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Main Title - Ultra refined */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-foreground leading-[0.95]">
            ABE Climatisation
          </h1>
          
          {/* Subtle divider */}
          <div className="w-16 h-[1px] bg-border mx-auto" />
          
          {/* Subtitle - Minimal & elegant */}
          <p className="text-lg md:text-xl lg:text-2xl font-light text-muted-foreground tracking-wide max-w-2xl mx-auto leading-relaxed">
            Installation et entretien de thermopompes.<br />
            Précision. Efficacité. Silence.
          </p>
          
          {/* CTA - Ultra refined button */}
          <div className="pt-8">
            <MagneticButton>
              <Button
                size="lg"
                variant="outline"
                className="px-12 py-6 text-base font-light tracking-wide border-foreground/20 hover:border-foreground/40 hover:bg-foreground/5 transition-all duration-300 rounded-none"
              >
                Obtenir une soumission
              </Button>
            </MagneticButton>
          </div>
        </div>
      </div>
      
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-iluma-silver/30 via-transparent to-transparent pointer-events-none" />
    </section>
  );
};
