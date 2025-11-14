import { useScrollReveal } from "@/hooks/useScrollReveal";

export const TestimonialsMinimal = () => {
  const revealRef = useScrollReveal<HTMLElement>({ 
    threshold: 0.2,
    rootMargin: "0px 0px -100px 0px"
  });

  const testimonials = [
    {
      quote: "Installation impeccable, service professionnel. Notre maison est maintenant confortable toute l'année.",
      author: "Marie-Claude B.",
      location: "Laval"
    },
    {
      quote: "Système silencieux et efficace. L'équipe a pris le temps de tout expliquer et l'installation est d'une propreté exemplaire.",
      author: "Jean-François L.",
      location: "Montréal"
    },
    {
      quote: "Service après-vente exceptionnel. Je recommande sans hésitation pour l'installation de thermopompes.",
      author: "Sophie D.",
      location: "Rive-Sud"
    }
  ];

  return (
    <section 
      ref={revealRef}
      className="py-32 md:py-48 bg-background"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Section title */}
        <div className="max-w-3xl mx-auto mb-24 text-center">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground mb-6">
            Témoignages
          </h2>
          <div className="w-16 h-[1px] bg-border mx-auto" />
        </div>
        
        {/* Testimonials grid - ultra clean */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="space-y-6 group"
            >
              {/* Quote */}
              <p className="text-base md:text-lg font-light text-foreground leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              {/* Author info - minimal */}
              <div className="pt-4 border-t border-border/30 space-y-1">
                <div className="text-sm font-medium text-foreground">
                  {testimonial.author}
                </div>
                <div className="text-xs font-light text-muted-foreground tracking-wide">
                  {testimonial.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
