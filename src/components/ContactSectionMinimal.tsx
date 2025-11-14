import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ContactFormMinimal } from "./ContactFormMinimal";
import { Phone, Mail, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Téléphone",
    value: "514-123-4567",
    href: "tel:5141234567",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@abeclimatisation.com",
    href: "mailto:info@abeclimatisation.com",
  },
  {
    icon: MapPin,
    label: "Service",
    value: "Rive-Nord de Montréal",
    href: null,
  },
];

export const ContactSectionMinimal = () => {
  const revealRef = useScrollReveal<HTMLElement>({
    threshold: 0.2,
    duration: 1,
    y: 30,
  });

  return (
    <section
      ref={revealRef}
      id="contact"
      className="py-32 md:py-48 bg-iluma-silver/20"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-20 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
            Parlons de votre projet
          </h2>
          <p className="text-base md:text-lg font-light text-muted-foreground leading-relaxed">
            Obtenez une soumission gratuite pour votre installation de thermopompe.
          </p>
        </div>

        {/* Contact Info Cards - Minimal */}
        <div className="max-w-4xl mx-auto mb-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            const content = (
              <div className="flex flex-col items-center p-8 bg-background border border-iluma-silver/30 hover:border-iluma-primary/30 transition-all duration-500">
                <Icon className="w-6 h-6 text-iluma-primary mb-4" />
                <p className="text-xs font-light tracking-wide text-muted-foreground uppercase mb-2">
                  {info.label}
                </p>
                <p className="text-sm font-light text-foreground text-center">
                  {info.value}
                </p>
              </div>
            );

            return info.href ? (
              <a
                key={index}
                href={info.href}
                className="block hover:scale-[1.02] transition-transform duration-300"
              >
                {content}
              </a>
            ) : (
              <div key={index}>{content}</div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-3xl mx-auto">
          <ContactFormMinimal />
        </div>

        {/* Additional Info */}
        <div className="max-w-2xl mx-auto mt-16 text-center">
          <p className="text-xs md:text-sm font-light text-muted-foreground leading-relaxed">
            Réponse rapide • Soumission gratuite • Service professionnel
          </p>
        </div>
      </div>
    </section>
  );
};
