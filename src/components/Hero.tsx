import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";

export const Hero = () => {
  const energyCounter = useAnimatedCounter({ end: 75, suffix: "%" });
  const noiseCounter = useAnimatedCounter({ end: 22, suffix: "dB" });
  const warrantyCounter = useAnimatedCounter({ end: 10, suffix: " ans" });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background z-10" />
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt="Modern HVAC System"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-6 md:px-10 text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-iluma-silver/20 backdrop-blur-sm border border-iluma-silver/30 mb-8 animate-fade-in">
          <div className="w-2 h-2 rounded-full bg-iluma-primary-glow animate-glow-pulse" />
          <span className="iluma-caption text-iluma-primary-glow">
            Technologie Iluma™ — Climatisation de Précision
          </span>
        </div>

        {/* Headline */}
        <h1 className="iluma-headline text-4xl md:text-6xl lg:text-7xl mb-6 max-w-5xl mx-auto animate-fade-in-up [animation-delay:100ms]">
          L'air pur comme{" "}
          <span className="bg-gradient-to-r from-iluma-primary via-iluma-primary-glow to-iluma-primary bg-clip-text text-transparent">
            œuvre d'art
          </span>
        </h1>

        {/* Subheadline */}
        <p className="iluma-body text-lg md:text-xl max-w-2xl mx-auto mb-12 animate-fade-in-up [animation-delay:200ms]">
          Des systèmes CVC ultra-performants pensés pour votre confort absolu. 
          Silencieux. Efficaces. Élégants.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up [animation-delay:300ms]">
          <MagneticButton strength={0.4}>
            <Button
              size="xl"
              variant="premium"
              className="group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Découvrir Iluma™
                <ArrowRight className="group-hover:translate-x-1 transition-transform duration-200" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-iluma-primary-glow/0 via-iluma-primary-glow/20 to-iluma-primary-glow/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </Button>
          </MagneticButton>
          <MagneticButton strength={0.3}>
            <Button
              size="xl"
              variant="glass"
              className="relative group"
            >
              <span className="relative z-10">Nos Réalisations</span>
              <div className="absolute inset-0 bg-iluma-primary/0 group-hover:bg-iluma-primary/10 transition-colors duration-300" />
            </Button>
          </MagneticButton>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-24 animate-fade-in [animation-delay:400ms]">
          <div className="text-center group">
            <div
              ref={energyCounter.ref}
              className="iluma-headline text-3xl md:text-4xl bg-gradient-to-br from-iluma-primary to-iluma-primary-glow bg-clip-text text-transparent mb-2 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(124,152,255,0.5)]"
            >
              {energyCounter.value}
            </div>
            <div className="iluma-caption text-muted-foreground">
              Économie d'énergie
            </div>
          </div>
          <div className="text-center group">
            <div
              ref={noiseCounter.ref}
              className="iluma-headline text-3xl md:text-4xl bg-gradient-to-br from-iluma-primary to-iluma-primary-glow bg-clip-text text-transparent mb-2 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(124,152,255,0.5)]"
            >
              {noiseCounter.value}
            </div>
            <div className="iluma-caption text-muted-foreground">
              Niveau sonore
            </div>
          </div>
          <div className="text-center group">
            <div
              ref={warrantyCounter.ref}
              className="iluma-headline text-3xl md:text-4xl bg-gradient-to-br from-iluma-primary to-iluma-primary-glow bg-clip-text text-transparent mb-2 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(124,152,255,0.5)]"
            >
              {warrantyCounter.value}
            </div>
            <div className="iluma-caption text-muted-foreground">
              Garantie Premium
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-float">
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="iluma-caption">Découvrir</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </div>

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-iluma-primary-glow/10 rounded-full blur-3xl pointer-events-none" />
    </section>
  );
};
