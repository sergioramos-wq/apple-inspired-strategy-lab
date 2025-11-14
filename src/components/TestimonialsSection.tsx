import { Star, Quote } from "lucide-react";

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sophie Tremblay",
      role: "Propriétaire — Westmount",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
      quote: "Installation impeccable. Le système est si silencieux qu'on oublie qu'il existe. Une vraie œuvre d'ingénierie.",
      rating: 5,
    },
    {
      name: "Marc Dubois",
      role: "Directeur — Complexe Commercial",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop",
      quote: "75% de réduction sur nos coûts énergétiques dès la première année. ROI exceptionnel.",
      rating: 5,
    },
    {
      name: "Isabelle Gagnon",
      role: "Architecte d'intérieur",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
      quote: "Le design minimaliste s'intègre parfaitement dans nos projets haut de gamme. Mes clients adorent.",
      rating: 5,
    },
  ];

  const certifications = [
    { name: "Energy Star", image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200" },
    { name: "ISO 9001", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200" },
    { name: "AHRI", image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200" },
    { name: "EPA", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200" },
  ];

  return (
    <section id="temoignages" className="py-24 md:py-32 bg-iluma-silver/10">
      <div className="container mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="iluma-caption text-iluma-primary-glow mb-4">
            Témoignages
          </div>
          <h2 className="iluma-headline text-3xl md:text-5xl">
            La confiance de nos clients
          </h2>
          <p className="iluma-body text-lg">
            Plus de 500 installations premium au Québec. 
            Une satisfaction client de 98%.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="iluma-card p-6 space-y-4 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Rating */}
              <div className="flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-iluma-primary-glow text-iluma-primary-glow"
                  />
                ))}
              </div>

              {/* Quote */}
              <div className="relative">
                <Quote className="absolute -top-2 -left-2 w-8 h-8 text-iluma-primary/20" />
                <p className="iluma-body text-base leading-relaxed pl-6">
                  {testimonial.quote}
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="iluma-headline text-sm">{testimonial.name}</div>
                  <div className="iluma-caption text-xs text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="space-y-8">
          <div className="text-center">
            <div className="iluma-caption text-muted-foreground">
              Certifications & Partenaires
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="group relative w-24 h-24 rounded-xl bg-background border border-border/50 flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:border-iluma-primary/30 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="iluma-caption text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                  {cert.name}
                </div>
              </div>
            ))}
          </div>

          {/* Guarantee Badge */}
          <div className="text-center pt-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-iluma-primary/10 border border-iluma-primary/20">
              <div className="w-2 h-2 rounded-full bg-iluma-primary-glow animate-glow-pulse" />
              <span className="iluma-caption text-iluma-primary text-xs">
                Garantie 10 ans • Installation 48h • Support 24/7
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
