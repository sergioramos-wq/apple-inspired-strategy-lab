import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useRef } from "react";

export const VideoSection = () => {
  const revealRef = useScrollReveal<HTMLElement>({ 
    threshold: 0.3,
    duration: 1.2,
    y: 20
  });
  
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Ensure video plays on mount and stays muted
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch((error) => {
        console.log("Autoplay prevented:", error);
      });
    }
  }, []);

  return (
    <section 
      ref={revealRef}
      className="py-32 md:py-48 bg-background overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-24">
        {/* Section intro - minimal */}
        <div className="max-w-3xl mx-auto mb-16 text-center space-y-6">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-foreground">
            Excellence en action
          </h2>
          <p className="text-base md:text-lg font-light text-muted-foreground leading-relaxed">
            Découvrez notre approche méticuleuse de l'installation.
          </p>
        </div>

        {/* Video container - ultra clean */}
        <div className="relative max-w-7xl mx-auto">
          {/* Subtle border frame */}
          <div className="relative bg-iluma-silver/20 p-1 md:p-2">
            <video
              ref={videoRef}
              className="w-full h-auto aspect-video object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/VIDEO-2025-09-26-20-07-59.mp4" type="video/mp4" />
              <p className="text-sm text-muted-foreground p-8 text-center">
                Votre navigateur ne supporte pas la lecture de vidéos.
              </p>
            </video>
          </div>
          
          {/* Subtle gradient overlay at edges for depth */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background/10 to-transparent" />
          </div>
        </div>

        {/* Optional caption - ultra refined */}
        <div className="max-w-3xl mx-auto mt-12 text-center">
          <p className="text-xs md:text-sm font-light text-muted-foreground tracking-wide">
            Installation de thermopompe résidentielle — Précision et soin du détail
          </p>
        </div>
      </div>
    </section>
  );
};
