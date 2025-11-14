import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect } from "react";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  image: string;
  description?: string;
}

interface PortfolioLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  currentIndex: number;
  items: PortfolioItem[];
  onNavigate: (direction: "prev" | "next") => void;
}

export const PortfolioLightbox = ({
  isOpen,
  onClose,
  currentIndex,
  items,
  onNavigate,
}: PortfolioLightboxProps) => {
  const currentItem = items[currentIndex];

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate("prev");
      if (e.key === "ArrowRight") onNavigate("next");
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onNavigate]);

  // Prevent scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && currentItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-iluma-dark/95 backdrop-blur-xl"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-12 h-12 rounded-full iluma-glass border border-iluma-white/20 flex items-center justify-center hover:bg-iluma-white/10 transition-all duration-300 z-10"
            aria-label="Fermer"
          >
            <X className="w-6 h-6 text-iluma-white" />
          </button>

          {/* Navigation buttons */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate("prev");
            }}
            className="absolute left-6 w-12 h-12 rounded-full iluma-glass border border-iluma-white/20 flex items-center justify-center hover:bg-iluma-white/10 transition-all duration-300 z-10"
            aria-label="Précédent"
          >
            <ChevronLeft className="w-6 h-6 text-iluma-white" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onNavigate("next");
            }}
            className="absolute right-6 w-12 h-12 rounded-full iluma-glass border border-iluma-white/20 flex items-center justify-center hover:bg-iluma-white/10 transition-all duration-300 z-10"
            aria-label="Suivant"
          >
            <ChevronRight className="w-6 h-6 text-iluma-white" />
          </button>

          {/* Content */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="max-w-6xl max-h-[90vh] mx-auto px-20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
            </div>

            {/* Info */}
            <div className="mt-6 text-center">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase mb-3 iluma-caption bg-iluma-primary/20 text-iluma-primary border border-iluma-primary/30">
                {currentItem.category}
              </span>
              <h2 className="text-3xl font-semibold text-iluma-white mb-2 iluma-headline">
                {currentItem.title}
              </h2>
              {currentItem.description && (
                <p className="text-iluma-muted max-w-2xl mx-auto iluma-body">
                  {currentItem.description}
                </p>
              )}
              <p className="text-sm text-iluma-muted/60 mt-4 iluma-caption">
                {currentIndex + 1} / {items.length}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
