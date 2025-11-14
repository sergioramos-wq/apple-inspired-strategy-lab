import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  const navigation = [
    { name: "Expertise", href: "#expertise" },
    { name: "Technologie", href: "#technologie" },
    { name: "Réalisations", href: "#realisations" },
    { name: "Témoignages", href: "#temoignages" },
  ];

  return (
    <>
      <header
        role="banner"
        aria-label="Navigation principale"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center focus:outline-none"
              aria-label="Iluma - Retour à l'accueil"
            >
              <span className="iluma-headline text-xl md:text-2xl tracking-tight">
                Iluma<span className="text-iluma-primary-glow">™</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8" role="navigation" aria-label="Menu principal">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="iluma-caption text-foreground/70 hover:text-foreground transition-colors duration-200 relative group focus:text-foreground"
                  aria-label={`Aller à ${item.name}`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-iluma-primary-glow group-hover:w-full transition-all duration-300" aria-hidden="true" />
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button variant="premium" size="default" aria-label="Demander une consultation gratuite">
                Consultation Gratuite
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 hover:bg-accent rounded-md transition-colors focus:outline-none"
              aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation mobile"
          className="fixed inset-0 z-40 md:hidden bg-background/95 backdrop-blur-lg animate-fade-in"
        >
          <div className="flex flex-col items-center justify-center h-full gap-8">
            <nav role="navigation" aria-label="Menu mobile">
              {navigation.map((item, index) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="iluma-headline text-2xl text-foreground/70 hover:text-foreground transition-colors animate-fade-in-up block text-center py-2"
                  style={{ animationDelay: `${index * 50}ms` }}
                  aria-label={`Aller à ${item.name}`}
                >
                  {item.name}
                </a>
              ))}
            </nav>
            <Button
              variant="premium"
              size="lg"
              className="animate-fade-in-up"
              style={{ animationDelay: "200ms" }}
              aria-label="Demander une consultation gratuite"
            >
              Consultation Gratuite
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
