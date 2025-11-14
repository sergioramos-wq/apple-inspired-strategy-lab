import { useScrollReveal } from "@/hooks/useScrollReveal";
import { MagneticButton } from "./MagneticButton";
import { Button } from "./ui/button";
import { Calculator, CreditCard, Clock, Percent } from "lucide-react";

const financingFeatures = [
  {
    icon: CreditCard,
    title: "Financement simplifié",
    description: "Approbation instantanée en ligne",
  },
  {
    icon: Clock,
    title: "Flexibilité",
    description: "Termes de 120 ou 180 mois",
  },
  {
    icon: Percent,
    title: "Taux compétitif",
    description: "À partir de 12,95% TAC",
  },
  {
    icon: Calculator,
    title: "Calculateur",
    description: "Estimez vos paiements mensuels",
  },
];

export const FinancingSectionMinimal = () => {
  const revealRef = useScrollReveal<HTMLElement>({
    threshold: 0.2,
    duration: 1,
    y: 30,
  });

  return (
    <section
      ref={revealRef}
      className="py-32 md:py-48 bg-background relative overflow-hidden"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-iluma-silver/10 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-20 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
            Financement disponible
          </h2>
          <p className="text-base md:text-lg font-light text-muted-foreground leading-relaxed">
            Réalisez votre projet dès maintenant avec notre partenaire financier.
          </p>
        </div>

        {/* Features Grid */}
        <div className="max-w-5xl mx-auto mb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {financingFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-4 group"
              >
                <div className="w-16 h-16 rounded-full bg-iluma-primary/5 flex items-center justify-center group-hover:bg-iluma-primary/10 transition-colors duration-500">
                  <Icon className="w-7 h-7 text-iluma-primary" />
                </div>
                <h3 className="text-base font-light text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm font-light text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Partner Logo + CTA */}
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Partner Badge - Ultra Minimal */}
          <div className="inline-flex items-center gap-3 px-6 py-3 border border-iluma-silver/30 bg-background/50 backdrop-blur-sm">
            <span className="text-xs font-light tracking-wide text-muted-foreground uppercase">
              En partenariat avec
            </span>
            <span className="text-sm font-light text-foreground">
              Abode Financial
            </span>
          </div>

          {/* CTA Button */}
          <div className="flex justify-center">
            <MagneticButton strength={0.15}>
              <Button
                asChild
                className="h-14 px-12 bg-iluma-primary text-white hover:bg-iluma-primary/90 font-light text-base tracking-wide transition-all"
              >
                <a
                  href="https://portal.abodefinancial.com/fr/lienweb/H4sIAAAAAAAEAHNlqGAoYUhlKGLIY0hkyGGwZTBiMGYwB0IAxWXfrBoAAAA"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Faire une demande
                </a>
              </Button>
            </MagneticButton>
          </div>

          {/* Additional Info */}
          <p className="text-xs md:text-sm font-light text-muted-foreground leading-relaxed max-w-lg mx-auto">
            Processus 100% en ligne • Approbation instantanée • Sans engagement
          </p>
        </div>
      </div>
    </section>
  );
};
