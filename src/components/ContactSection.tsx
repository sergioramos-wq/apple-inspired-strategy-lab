import { motion } from "framer-motion";
import { ContactForm } from "./ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    label: "Téléphone",
    value: "(514) 555-0123",
    href: "tel:+15145550123",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@iluma.ca",
    href: "mailto:info@iluma.ca",
  },
  {
    icon: MapPin,
    label: "Adresse",
    value: "Montreal, QC",
    href: null,
  },
  {
    icon: Clock,
    label: "Heures",
    value: "Lun-Ven 8h-17h",
    href: null,
  },
];

export const ContactSection = () => {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-iluma-dark-muted to-iluma-dark relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-iluma-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 left-0 w-[600px] h-[600px] bg-iluma-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-4 iluma-caption bg-iluma-primary/10 text-iluma-primary border border-iluma-primary/20"
          >
            Contact
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 iluma-headline text-iluma-white"
          >
            Parlons de Votre Projet
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-iluma-muted max-w-2xl mx-auto iluma-body"
          >
            Contactez-nous pour une consultation gratuite et découvrez comment nous pouvons
            illuminer votre espace
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 space-y-6"
          >
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const Component = info.href ? "a" : "div";

              return (
                <Component
                  key={index}
                  href={info.href || undefined}
                  className="flex items-start gap-4 p-6 rounded-2xl iluma-glass border border-iluma-white/10 hover:border-iluma-primary/30 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-iluma-primary/10 border border-iluma-primary/20 flex items-center justify-center group-hover:bg-iluma-primary/20 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-iluma-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-iluma-muted mb-1 iluma-caption">
                      {info.label}
                    </p>
                    <p className="text-iluma-white font-medium">{info.value}</p>
                  </div>
                </Component>
              );
            })}

            {/* CTA supplémentaire */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-iluma-primary/10 to-iluma-accent/10 border border-iluma-primary/20">
              <h3 className="text-xl font-semibold text-iluma-white mb-3 iluma-headline">
                Besoin d'une urgence ?
              </h3>
              <p className="text-iluma-muted mb-4 iluma-body">
                Service d'urgence 24/7 disponible pour les projets critiques
              </p>
              <a
                href="tel:+15145550199"
                className="inline-flex items-center text-iluma-primary hover:text-iluma-primary-glow transition-colors font-medium"
              >
                <Phone className="w-4 h-4 mr-2" />
                (514) 555-0199
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-3 p-8 md:p-12 rounded-2xl iluma-glass border border-iluma-white/10"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
