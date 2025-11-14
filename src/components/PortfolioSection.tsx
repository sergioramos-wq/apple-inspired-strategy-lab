import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioCard } from "./PortfolioCard";
import { PortfolioLightbox } from "./PortfolioLightbox";

interface PortfolioItem {
  id: number;
  title: string;
  category: "Résidentiel" | "Commercial" | "Industriel";
  image: string;
  size: "small" | "medium" | "large";
  description?: string;
}

// Données temporaires (à remplacer par vraies images)
const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Villa Moderne Westmount",
    category: "Résidentiel",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    size: "large",
    description: "Installation complète d'éclairage LED intelligent dans une villa de luxe",
  },
  {
    id: 2,
    title: "Condo Griffintown",
    category: "Résidentiel",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    size: "small",
    description: "Système d'éclairage sur mesure pour condo moderne",
  },
  {
    id: 3,
    title: "Bureau Tech Montreal",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    size: "medium",
    description: "Éclairage commercial intelligent pour espace tech",
  },
  {
    id: 4,
    title: "Restaurant Vieux-Port",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    size: "small",
    description: "Ambiance lumineuse sur mesure pour restaurant gastronomique",
  },
  {
    id: 5,
    title: "Usine Laval",
    category: "Industriel",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80",
    size: "medium",
    description: "Installation industrielle haute performance",
  },
  {
    id: 6,
    title: "Loft Plateau",
    category: "Résidentiel",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    size: "small",
    description: "Éclairage architectural pour loft contemporain",
  },
];

type FilterType = "Tous" | "Résidentiel" | "Commercial" | "Industriel";

export const PortfolioSection = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("Tous");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filters: FilterType[] = ["Tous", "Résidentiel", "Commercial", "Industriel"];

  const filteredItems =
    activeFilter === "Tous"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const handleCardClick = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const handleNavigate = (direction: "prev" | "next") => {
    if (direction === "prev") {
      setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
    } else {
      setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <section className="py-32 px-6 bg-gradient-to-b from-iluma-dark to-iluma-dark-muted relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-iluma-primary/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-4 iluma-caption bg-iluma-primary/10 text-iluma-primary border border-iluma-primary/20"
          >
            Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 iluma-headline text-iluma-white"
          >
            Nos Réalisations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-iluma-muted max-w-2xl mx-auto iluma-body"
          >
            Découvrez nos projets d'éclairage résidentiel, commercial et industriel
          </motion.p>
        </div>

        {/* Filtres */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-iluma-primary text-iluma-white shadow-lg shadow-iluma-primary/30"
                  : "iluma-glass border border-iluma-white/10 text-iluma-muted hover:border-iluma-primary/30 hover:text-iluma-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-auto"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <PortfolioCard
                key={item.id}
                title={item.title}
                category={item.category}
                image={item.image}
                size={item.size}
                onClick={() => handleCardClick(index)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <PortfolioLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        currentIndex={currentIndex}
        items={filteredItems}
        onNavigate={handleNavigate}
      />
    </section>
  );
};
