import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Zap, Shield, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "./MagneticButton";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

export const TechnologySection = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  const energyCounter = useAnimatedCounter({ end: 75, suffix: "%" });
  const noiseCounter = useAnimatedCounter({ end: 22, suffix: "dB" });

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = rect.height;
      const viewportHeight = window.innerHeight;
      
      const scrolled = Math.max(0, viewportHeight - rect.top);
      const progress = Math.min(1, scrolled / sectionHeight);
      
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: Zap,
      title: "Performance Extrême",
      description: "Refroidissement ultra-rapide avec technologie inverter avancée",
    },
    {
      icon: Shield,
      title: "Filtration Multicouche",
      description: "Purification d'air médicale HEPA H13 + ionisation",
    },
    {
      icon: Leaf,
      title: "Éco-Responsable",
      description: "Réfrigérant R32 à faible GWP, certifié Energy Star",
    },
  ];

  return (
    <section
      id="technologie"
      ref={sectionRef}
      className="relative py-24 md:py-32 bg-background overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Left: Image with Parallax */}
          <div className="relative">
            <div
              className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
              style={{
                transform: `translateY(${scrollProgress * -40}px)`,
                transition: "transform 0.1s linear",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1992&auto=format&fit=crop"
                alt="Technologie Iluma"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-iluma-primary/60 via-transparent to-transparent" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 iluma-glass rounded-xl p-4 animate-fade-in">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-iluma-primary flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-iluma-white" />
                  </div>
                  <div>
                    <div className="iluma-headline text-sm text-foreground">Certifié Premium</div>
                    <div className="iluma-caption text-xs text-muted-foreground">Energy Star & ISO 9001</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ambient Glow */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-iluma-primary-glow/20 rounded-full blur-3xl pointer-events-none" />
          </div>

          {/* Right: Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="iluma-caption text-iluma-primary-glow">
                Technologie Iluma™
              </div>
              <h2 className="iluma-headline text-3xl md:text-5xl">
                L'innovation au service du confort
              </h2>
              <p className="iluma-body text-lg">
                Nos systèmes intègrent les dernières avancées technologiques 
                pour offrir une expérience de climatisation sans compromis.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex gap-4 animate-fade-in-up group cursor-pointer p-4 rounded-xl transition-all duration-300 hover:bg-iluma-silver/5"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-iluma-silver/30 flex items-center justify-center group-hover:bg-iluma-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-iluma-primary/20">
                    <feature.icon className="w-6 h-6 text-iluma-primary group-hover:drop-shadow-[0_0_8px_rgba(124,152,255,0.6)]" />
                  </div>
                  <div>
                    <h3 className="iluma-headline text-lg mb-1 group-hover:text-iluma-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="iluma-body text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border">
              <div className="group">
                <div
                  ref={energyCounter.ref}
                  className="iluma-headline text-3xl text-iluma-primary mb-1 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(124,152,255,0.6)]"
                >
                  {energyCounter.value}
                </div>
                <div className="iluma-caption text-muted-foreground text-xs">Économie</div>
              </div>
              <div className="group">
                <div
                  ref={noiseCounter.ref}
                  className="iluma-headline text-3xl text-iluma-primary mb-1 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(124,152,255,0.6)]"
                >
                  {noiseCounter.value}
                </div>
                <div className="iluma-caption text-muted-foreground text-xs">Silence</div>
              </div>
              <div className="group">
                <div className="iluma-headline text-3xl text-iluma-primary mb-1 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(124,152,255,0.6)]">
                  A+++
                </div>
                <div className="iluma-caption text-muted-foreground text-xs">Efficacité</div>
              </div>
            </div>

            <MagneticButton strength={0.4} className="mt-4">
              <Button
                variant="premium"
                size="lg"
                className="relative overflow-hidden group"
              >
                <span className="relative z-10">Télécharger la Fiche Technique</span>
                <div className="absolute inset-0 bg-gradient-to-r from-iluma-primary-glow/0 via-iluma-primary-glow/20 to-iluma-primary-glow/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              </Button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
};
