import { useScrollReveal } from "@/hooks/useScrollReveal";

export const GalleryMinimal = () => {
  const revealRef = useScrollReveal<HTMLElement>({ 
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px"
  });

  // Placeholder for future real images from /public
  const images = [
    {
      title: "Installation résidentielle",
      description: "Thermopompe murale haut de gamme"
    },
    {
      title: "Système commercial",
      description: "Installation multi-zones"
    },
    {
      title: "Unité extérieure",
      description: "Design compact et silencieux"
    },
  ];

  return (
    <section 
      ref={revealRef}
      className="py-32 md:py-48 bg-iluma-silver/30"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Section title - minimal */}
        <div className="max-w-3xl mx-auto mb-24 text-center">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground mb-6">
            Nos réalisations
          </h2>
          <p className="text-base md:text-lg font-light text-muted-foreground">
            Chaque installation est unique, pensée pour s'intégrer harmonieusement à son environnement.
          </p>
        </div>
        
        {/* Gallery grid - ultra clean */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-7xl mx-auto">
          {images.map((image, index) => (
            <div 
              key={index}
              className="group relative aspect-[3/4] bg-iluma-silver/50 overflow-hidden transition-all duration-500 hover:shadow-lg"
            >
              {/* Placeholder for image - will be replaced with real images */}
              <div className="absolute inset-0 bg-gradient-to-br from-iluma-silver to-background flex items-center justify-center">
                <div className="text-center space-y-3 px-6">
                  <div className="text-sm font-medium tracking-widest uppercase text-muted-foreground/40">
                    Image à venir
                  </div>
                  <div className="text-xs text-muted-foreground/30">
                    {image.title}
                  </div>
                </div>
              </div>
              
              {/* Image caption - minimal */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="text-sm font-light text-foreground">
                  {image.title}
                </div>
                <div className="text-xs font-light text-muted-foreground mt-1">
                  {image.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
