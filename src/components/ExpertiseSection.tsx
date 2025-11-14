import { ExpertiseCard } from "./ExpertiseCard";
import { Wind, Home, Building2, Factory } from "lucide-react";

export const ExpertiseSection = () => {
  const expertises = [
    {
      icon: Wind,
      title: "Résidentiel Premium",
      description:
        "Solutions CVC sur mesure pour votre maison. Confort optimal, efficacité énergétique maximale, design discret.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop",
      stats: [
        { label: "Installation 48h", value: "48h" },
        { label: "Garantie 10 ans", value: "10 ans" },
      ],
      delay: 0,
    },
    {
      icon: Building2,
      title: "Commercial",
      description:
        "Climatisation centralisée pour espaces commerciaux. Performance, fiabilité et contrôle intelligent multi-zones.",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
      stats: [
        { label: "Multi-zones", value: "Multi-zones" },
        { label: "IoT Ready", value: "IoT" },
      ],
      delay: 100,
    },
    {
      icon: Factory,
      title: "Industriel",
      description:
        "Systèmes de ventilation industrielle haute performance. Conformité aux normes les plus strictes.",
      image:
        "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?q=80&w=2070&auto=format&fit=crop",
      stats: [
        { label: "Normes ISO", value: "ISO" },
        { label: "24/7 Support", value: "24/7" },
      ],
      delay: 200,
    },
    {
      icon: Home,
      title: "Maintenance Proactive",
      description:
        "Service de maintenance préventive Iluma™. Prolongez la vie de votre système, réduisez les coûts.",
      image:
        "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2069&auto=format&fit=crop",
      stats: [
        { label: "Plan annuel", value: "Annuel" },
        { label: "Économie 30%", value: "30%" },
      ],
      delay: 300,
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="iluma-caption text-iluma-primary-glow mb-4">
            Notre Expertise
          </div>
          <h2 className="iluma-headline text-3xl md:text-5xl">
            Quatre domaines d'excellence
          </h2>
          <p className="iluma-body text-lg">
            Des solutions complètes pour chaque environnement. 
            De la conception à la maintenance, nous maîtrisons l'art du confort thermique.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {expertises.map((expertise, index) => (
            <ExpertiseCard key={index} {...expertise} />
          ))}
        </div>
      </div>
    </section>
  );
};
