import { motion } from "framer-motion";
import { ZoomIn } from "lucide-react";

interface PortfolioCardProps {
  title: string;
  category: string;
  image: string;
  size: "small" | "medium" | "large";
  onClick: () => void;
}

export const PortfolioCard = ({ title, category, image, size, onClick }: PortfolioCardProps) => {
  const sizeClasses = {
    small: "col-span-1 row-span-1 h-[280px]",
    medium: "col-span-1 md:col-span-2 row-span-1 h-[280px]",
    large: "col-span-1 md:col-span-2 row-span-2 h-[580px]",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer iluma-card ${sizeClasses[size]}`}
      onClick={onClick}
    >
      {/* Image avec zoom progressif */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-iluma-dark/90 via-iluma-dark/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

      {/* Contenu */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium tracking-wider uppercase mb-3 iluma-caption bg-iluma-primary/20 text-iluma-primary border border-iluma-primary/30 backdrop-blur-sm">
            {category}
          </span>
          <h3 className="text-2xl font-semibold text-iluma-white mb-2 iluma-headline">
            {title}
          </h3>
        </div>

        {/* Icône zoom */}
        <div className="absolute top-6 right-6 w-12 h-12 rounded-full iluma-glass border border-iluma-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-500">
          <ZoomIn className="w-5 h-5 text-iluma-white" />
        </div>
      </div>

      {/* Glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none iluma-glow" />
    </motion.div>
  );
};
