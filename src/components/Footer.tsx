import { Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  const links = {
    services: [
      { name: "Résidentiel", href: "#" },
      { name: "Commercial", href: "#" },
      { name: "Industriel", href: "#" },
      { name: "Maintenance", href: "#" },
    ],
    company: [
      { name: "À propos", href: "#" },
      { name: "Carrières", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Contact", href: "#" },
    ],
    legal: [
      { name: "Confidentialité", href: "#" },
      { name: "Conditions", href: "#" },
      { name: "Garanties", href: "#" },
    ],
  };

  return (
    <footer className="bg-iluma-charcoal text-iluma-white">
      <div className="container mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <span className="iluma-headline text-2xl">
                Iluma<span className="text-iluma-primary-glow">™</span>
              </span>
            </div>
            <p className="iluma-body text-iluma-white/70 max-w-sm">
              Systèmes CVC premium pour environnements exigeants. 
              Confort absolu, performance extrême.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-iluma-primary-glow" />
                <span className="iluma-body text-iluma-white/70">1-800-ILUMA-PRO</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-iluma-primary-glow" />
                <span className="iluma-body text-iluma-white/70">contact@iluma.ca</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-iluma-primary-glow" />
                <span className="iluma-body text-iluma-white/70">Montréal, QC</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="iluma-caption text-iluma-white mb-4">Services</h3>
            <ul className="space-y-2">
              {links.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="iluma-body text-sm text-iluma-white/60 hover:text-iluma-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="iluma-caption text-iluma-white mb-4">Entreprise</h3>
            <ul className="space-y-2">
              {links.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="iluma-body text-sm text-iluma-white/60 hover:text-iluma-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="iluma-caption text-iluma-white mb-4">Légal</h3>
            <ul className="space-y-2">
              {links.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="iluma-body text-sm text-iluma-white/60 hover:text-iluma-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-iluma-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="iluma-caption text-xs text-iluma-white/50">
            © 2024 Iluma™. Tous droits réservés.
          </p>
          <p className="iluma-caption text-xs text-iluma-white/50">
            Conçu avec précision au Québec
          </p>
        </div>
      </div>
    </footer>
  );
};
