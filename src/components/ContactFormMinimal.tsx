import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Check, Loader2 } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

const contactSchema = z.object({
  name: z.string().min(2, "Nom requis"),
  email: z.string().email("Email invalide"),
  phone: z.string().optional(),
  message: z.string().min(10, "Message trop court"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactFormMinimal = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const onSubmit = (data: ContactFormData) => {
    setIsSubmitting(true);

    // Construct mailto link
    const subject = encodeURIComponent("Demande de soumission — ABE Climatisation");
    const body = encodeURIComponent(
      `Nom: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Téléphone: ${data.phone || "Non fourni"}\n\n` +
      `Message:\n${data.message}`
    );
    
    // Open email client
    window.location.href = `mailto:info@abeclimatisation.com?subject=${subject}&body=${body}`;

    // Show success state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      reset();

      // Reset success state after 4 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 4000);
    }, 1000);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-24 space-y-6"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 rounded-full bg-iluma-primary/10 flex items-center justify-center"
            >
              <Check className="w-10 h-10 text-iluma-primary" />
            </motion.div>
            <h3 className="text-2xl font-light text-foreground">Message envoyé</h3>
            <p className="text-sm text-muted-foreground text-center max-w-md">
              Votre client email s'est ouvert. Nous vous répondrons sous peu.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-8"
          >
            {/* Name */}
            <div className="space-y-3">
              <label 
                htmlFor="name" 
                className="block text-xs font-light tracking-wide text-foreground uppercase"
              >
                Nom
              </label>
              <Input
                id="name"
                {...register("name")}
                className={`h-12 bg-background border-iluma-silver/40 focus:border-iluma-primary transition-colors ${
                  errors.name && touchedFields.name ? "border-red-400" : ""
                }`}
                placeholder="Votre nom complet"
              />
              <AnimatePresence>
                {errors.name && touchedFields.name && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xs text-red-500 font-light"
                  >
                    {errors.name.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Email */}
            <div className="space-y-3">
              <label 
                htmlFor="email" 
                className="block text-xs font-light tracking-wide text-foreground uppercase"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                className={`h-12 bg-background border-iluma-silver/40 focus:border-iluma-primary transition-colors ${
                  errors.email && touchedFields.email ? "border-red-400" : ""
                }`}
                placeholder="votre@email.com"
              />
              <AnimatePresence>
                {errors.email && touchedFields.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xs text-red-500 font-light"
                  >
                    {errors.email.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Phone (optional) */}
            <div className="space-y-3">
              <label 
                htmlFor="phone" 
                className="block text-xs font-light tracking-wide text-muted-foreground uppercase"
              >
                Téléphone <span className="text-xs normal-case">(optionnel)</span>
              </label>
              <Input
                id="phone"
                type="tel"
                {...register("phone")}
                className="h-12 bg-background border-iluma-silver/40 focus:border-iluma-primary transition-colors"
                placeholder="514-123-4567"
              />
            </div>

            {/* Message */}
            <div className="space-y-3">
              <label 
                htmlFor="message" 
                className="block text-xs font-light tracking-wide text-foreground uppercase"
              >
                Message
              </label>
              <Textarea
                id="message"
                {...register("message")}
                className={`min-h-[160px] bg-background border-iluma-silver/40 focus:border-iluma-primary transition-colors resize-none ${
                  errors.message && touchedFields.message ? "border-red-400" : ""
                }`}
                placeholder="Décrivez votre projet..."
              />
              <AnimatePresence>
                {errors.message && touchedFields.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xs text-red-500 font-light"
                  >
                    {errors.message.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <MagneticButton strength={0.2}>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-foreground text-background hover:bg-foreground/90 font-light text-base tracking-wide transition-all"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-3">
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Envoi en cours...
                    </span>
                  ) : (
                    "Envoyer la demande"
                  )}
                </Button>
              </MagneticButton>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};
