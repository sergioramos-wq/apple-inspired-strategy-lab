import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Wind, Snowflake, Zap, Award } from "lucide-react";

const expertiseAreas = [
  {
    icon: Wind,
    title: "Thermopompes murales",
    description: "Installation et entretien de systèmes muraux haute efficacité pour un confort optimal.",
  },
  {
    icon: Snowflake,
    title: "Thermopompes centrales",
    description: "Solutions de climatisation centrale pour toute la maison avec technologie avancée.",
  },
  {
    icon: Zap,
    title: "Systèmes bi-énergie",
    description: "Combinaison intelligente électricité/gaz pour maximiser l'efficacité énergétique.",
  },
  {
    icon: Award,
    title: "Service après-vente",
    description: "Entretien préventif, réparations et garantie pour la durabilité de vos équipements.",
  },
];

export const ExpertiseSectionEnhanced = () => {
  const revealRef = useScrollReveal<HTMLElement>({
    threshold: 0.2,
    duration: 1,
    y: 30,
  });

  return (
    <section
      ref={revealRef}
      className="py-32 md:py-48 bg-iluma-silver/20"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-20 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
            Notre expertise
          </h2>
          <p className="text-base md:text-lg font-light text-muted-foreground leading-relaxed">
            Des solutions de climatisation adaptées à vos besoins spécifiques.
          </p>
        </div>

        {/* Expertise Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon;
            return (
              <div
                key={index}
                className="group p-8 md:p-10 bg-background border border-iluma-silver/30 hover:border-iluma-primary/30 transition-all duration-500 hover:shadow-lg"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-full bg-iluma-primary/5 flex items-center justify-center group-hover:bg-iluma-primary/10 transition-colors duration-500">
                    <Icon className="w-7 h-7 text-iluma-primary" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-light text-foreground">
                      {area.title}
                    </h3>
                    <p className="text-sm md:text-base font-light text-muted-foreground leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certifications Badge - Minimal */}
        <div className="max-w-4xl mx-auto mt-20 flex flex-wrap justify-center gap-6 md:gap-8">
          <div className="inline-flex items-center gap-2 px-5 py-3 border border-iluma-silver/30 bg-background/50">
            <Award className="w-5 h-5 text-iluma-primary" />
            <span className="text-xs font-light tracking-wide text-foreground uppercase">
              Licence RBQ
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-5 py-3 border border-iluma-silver/30 bg-background/50">
            <Award className="w-5 h-5 text-iluma-primary" />
            <span className="text-xs font-light tracking-wide text-foreground uppercase">
              Partenaire CAA-Québec
            </span>
          </div>
          <div className="inline-flex items-center gap-2 px-5 py-3 border border-iluma-silver/30 bg-background/50">
            <Award className="w-5 h-5 text-iluma-primary" />
            <span className="text-xs font-light tracking-wide text-foreground uppercase">
              Garantie étendue
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
