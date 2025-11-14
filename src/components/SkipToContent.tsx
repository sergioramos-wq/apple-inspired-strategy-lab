export const SkipToContent = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-6 focus:py-3 focus:rounded-lg focus:bg-iluma-primary focus:text-iluma-white focus:font-medium focus:shadow-xl focus:ring-4 focus:ring-iluma-primary/50 focus:outline-none iluma-headline text-sm transition-all duration-300"
      aria-label="Passer au contenu principal"
    >
      Passer au contenu principal
    </a>
  );
};
