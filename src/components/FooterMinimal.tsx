import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/MagneticButton";

export const FooterMinimal = () => {
  return (
    <footer className="bg-iluma-silver/30 border-t border-border/30">
      {/* Main footer content */}
      <div className="container mx-auto px-6 md:px-12 lg:px-24 py-24 md:py-32">
        <div className="max-w-4xl mx-auto">
          {/* Footer CTA */}
          <div className="text-center space-y-12 mb-24">
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
              Prêt à améliorer votre confort ?
            </h2>
            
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
          
          {/* Contact info - ultra minimal grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-border/30 text-center md:text-left">
            <div className="space-y-2">
              <div className="text-xs font-medium tracking-widest uppercase text-muted-foreground/60 mb-3">
                Téléphone
              </div>
              <a 
                href="tel:+15146670000" 
                className="text-sm font-light text-foreground hover:text-primary transition-colors"
              >
                (514) 667-0000
              </a>
            </div>
            
            <div className="space-y-2">
              <div className="text-xs font-medium tracking-widest uppercase text-muted-foreground/60 mb-3">
                Courriel
              </div>
              <a 
                href="mailto:info@abeclimatisation.com" 
                className="text-sm font-light text-foreground hover:text-primary transition-colors"
              >
                info@abeclimatisation.com
              </a>
            </div>
            
            <div className="space-y-2">
              <div className="text-xs font-medium tracking-widest uppercase text-muted-foreground/60 mb-3">
                Région
              </div>
              <div className="text-sm font-light text-foreground">
                Grand Montréal
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom bar - ultra minimal */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-muted-foreground">
            <div>
              © {new Date().getFullYear()} ABE Climatisation Inc. Tous droits réservés.
            </div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-foreground transition-colors">
                Confidentialité
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Conditions
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
