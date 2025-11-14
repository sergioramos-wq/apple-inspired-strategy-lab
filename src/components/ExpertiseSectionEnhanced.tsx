import { motion } from "framer-motion";
import { ExpertiseCard } from "./ExpertiseCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Zap, Home, Building, Factory } from "lucide-react";

const expertiseData = [
  {
    title: "Résidentiel Premium",
    description: "Systèmes CVC intelligents pour maisons et condos de luxe. Confort optimal et efficacité énergétique maximale.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    icon: Home,
    stats: [
      { label: "Projets", value: "250+" },
      { label: "Satisfaction", value: "98%" },
    ],
  },
  {
    title: "Commercial Haute Performance",
    description: "Solutions CVC pour bureaux, commerces et espaces publics. Ventilation optimale et air pur garanti.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    icon: Building,
    stats: [
      { label: "Projets", value: "180+" },
      { label: "Économie", value: "65%" },
    ],
  },
  {
    title: "Industriel & Institutionnel",
    description: "Systèmes CVC robustes pour usines, entrepôts et institutions. Fiabilité et performance continues.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    icon: Factory,
    stats: [
      { label: "Projets", value: "120+" },
      { label: "Uptime", value: "99.8%" },
    ],
  },
  {
    title: "Installation Express",
    description: "Service d'installation rapide et professionnel. Mise en service garantie sous 48h avec certification complète.",
    image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&q=80",
    icon: Zap,
    stats: [
      { label: "Délai", value: "48h" },
      { label: "Garantie", value: "10 ans" },
    ],
  },
];

export const ExpertiseSectionEnhanced = () => {
  const headerRef = useScrollReveal({ threshold: 0.2, y: 30, duration: 0.8 });
  const gridRef = useScrollReveal({ threshold: 0.1, stagger: 0.15, y: 50, duration: 1 });

  return (
    <section
      id="expertise"
      className="py-24 md:py-32 px-6 bg-background relative overflow-hidden"
      aria-labelledby="expertise-heading"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-iluma-primary/5 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-4 iluma-caption bg-iluma-primary/10 text-iluma-primary border border-iluma-primary/20">
            Notre Expertise
          </span>
          <h2
            id="expertise-heading"
            className="text-4xl md:text-5xl font-bold mb-6 iluma-headline"
          >
            Solutions CVC Sur Mesure
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto iluma-body">
            Découvrez nos services d'installation et maintenance pour tous types de projets
          </p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 gap-8">
          {expertiseData.map((item, index) => (
            <ExpertiseCard
              key={index}
              title={item.title}
              description={item.description}
              image={item.image}
              icon={item.icon}
              stats={item.stats}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
