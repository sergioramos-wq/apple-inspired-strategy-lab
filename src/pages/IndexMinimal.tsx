import { HeaderMinimal } from "@/components/HeaderMinimal";
import { ScrollProgress } from "@/components/ScrollProgress";
import { HeroMinimal } from "@/components/HeroMinimal";
import { EditorialSection } from "@/components/EditorialSection";
import { ExpertiseSectionEnhanced } from "@/components/ExpertiseSectionEnhanced";
import { VideoSection } from "@/components/VideoSection";
import { GalleryMinimal } from "@/components/GalleryMinimal";
import { FinancingSectionMinimal } from "@/components/FinancingSectionMinimal";
import { TestimonialsMinimal } from "@/components/TestimonialsMinimal";
import { ContactSectionMinimal } from "@/components/ContactSectionMinimal";
import { FooterMinimal } from "@/components/FooterMinimal";

const IndexMinimal = () => {
  return (
    <div className="min-h-screen bg-background">
      <ScrollProgress />
      <HeaderMinimal />
      
      <main id="main-content" role="main" aria-label="Contenu principal">
        <HeroMinimal />
        <EditorialSection />
        <ExpertiseSectionEnhanced />
        <VideoSection />
        <GalleryMinimal />
        <FinancingSectionMinimal />
        <TestimonialsMinimal />
        <ContactSectionMinimal />
      </main>
      
      <FooterMinimal />
    </div>
  );
};

export default IndexMinimal;
