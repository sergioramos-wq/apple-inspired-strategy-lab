import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ExpertiseCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  stats?: { label: string; value: string }[];
  delay?: number;
}

export const ExpertiseCard = ({
  icon: Icon,
  title,
  description,
  image,
  stats = [],
  delay = 0,
}: ExpertiseCardProps) => {
  return (
    <div
      className="group iluma-card overflow-hidden animate-fade-in-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Image Container with 3D Hover Effect */}
      <div className="relative aspect-[4/3] overflow-hidden bg-iluma-silver/20">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-110"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />
        
        {/* Icon Badge */}
        <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-iluma-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6 text-iluma-white" />
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h3 className="iluma-headline text-2xl">{title}</h3>
        <p className="iluma-body text-sm leading-relaxed">{description}</p>

        {/* Stats */}
        {stats.length > 0 && (
          <div className="flex gap-3 pt-2">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="px-3 py-1.5 rounded-full bg-iluma-silver/30 border border-iluma-silver/50"
              >
                <span className="iluma-caption text-iluma-primary text-[10px]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <Button
          variant="ghost"
          className="group/btn p-0 h-auto hover:bg-transparent"
        >
          <span className="iluma-caption text-iluma-primary">En savoir plus</span>
          <ArrowRight className="w-4 h-4 text-iluma-primary transition-transform duration-200 group-hover/btn:translate-x-1" />
        </Button>
      </div>
    </div>
  );
};
