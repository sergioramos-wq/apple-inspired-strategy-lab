import { useScrollReveal } from "@/hooks/useScrollReveal";

export const EditorialSection = () => {
  const revealRef = useScrollReveal<HTMLElement>({ 
    threshold: 0.2,
    rootMargin: "0px 0px -100px 0px"
  });

  return (
    <section 
      ref={revealRef}
      className="py-32 md:py-48 bg-background"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        <div className="max-w-3xl mx-auto space-y-16">
          {/* Editorial content - vertical rhythm */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground leading-tight">
              Confort thermique redéfini
            </h2>
            
            <div className="space-y-6 text-base md:text-lg font-light text-muted-foreground leading-loose">
              <p>
                Nous installons des systèmes de climatisation et chauffage de précision, 
                conçus pour offrir un confort optimal tout en minimisant l'empreinte énergétique.
              </p>
              
              <p>
                Chaque installation est pensée avec soin, dans le respect de votre espace 
                et de vos besoins spécifiques.
              </p>
            </div>
          </div>
          
          {/* Key values - minimal list */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-16 border-t border-border/50">
            <div className="space-y-3">
              <div className="text-sm font-medium tracking-widest uppercase text-muted-foreground/60">
                Efficacité
              </div>
              <div className="text-2xl md:text-3xl font-light text-foreground">
                Jusqu'à 40% d'économies
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="text-sm font-medium tracking-widest uppercase text-muted-foreground/60">
                Silence
              </div>
              <div className="text-2xl md:text-3xl font-light text-foreground">
                Moins de 25 dB
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="text-sm font-medium tracking-widest uppercase text-muted-foreground/60">
                Garantie
              </div>
              <div className="text-2xl md:text-3xl font-light text-foreground">
                10 ans de tranquillité
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
