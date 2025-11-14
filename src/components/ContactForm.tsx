import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";

const contactSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Le nom doit contenir au moins 2 caractères" })
    .max(100, { message: "Le nom ne peut pas dépasser 100 caractères" }),
  email: z
    .string()
    .email({ message: "Adresse email invalide" })
    .max(255, { message: "L'email ne peut pas dépasser 255 caractères" }),
  phone: z
    .string()
    .regex(/^[\d\s\-\+\(\)]+$/, { message: "Numéro de téléphone invalide" })
    .min(10, { message: "Le numéro doit contenir au moins 10 chiffres" })
    .optional()
    .or(z.literal("")),
  projectType: z.string().min(1, { message: "Veuillez sélectionner un type de projet" }),
  message: z
    .string()
    .min(10, { message: "Le message doit contenir au moins 10 caractères" })
    .max(1000, { message: "Le message ne peut pas dépasser 1000 caractères" }),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    setValue,
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    // Simulation d'envoi (à remplacer par vraie logique)
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("Form data:", data);

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset après 3 secondes
    setTimeout(() => {
      setIsSuccess(false);
      reset();
    }, 3000);
  };

  return (
    <AnimatePresence mode="wait">
      {isSuccess ? (
        <motion.div
          key="success"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          className="p-12 rounded-2xl iluma-glass border border-iluma-primary/30 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
          >
            <CheckCircle2 className="w-16 h-16 text-iluma-primary mx-auto mb-6" />
          </motion.div>
          <h3 className="text-2xl font-semibold text-iluma-white mb-3 iluma-headline">
            Message Envoyé !
          </h3>
          <p className="text-iluma-muted iluma-body">
            Nous vous contacterons sous peu pour discuter de votre projet.
          </p>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          {/* Nom */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-iluma-white">
              Nom complet *
            </Label>
            <Input
              id="name"
              {...register("name")}
              className={`iluma-glass border-iluma-white/10 text-iluma-white placeholder:text-iluma-muted/50 focus:border-iluma-primary/50 transition-all duration-300 ${
                errors.name ? "border-red-500/50" : ""
              } ${touchedFields.name && !errors.name ? "border-iluma-primary/50" : ""}`}
              placeholder="Jean Tremblay"
            />
            <AnimatePresence>
              {errors.name && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-red-400 iluma-caption"
                >
                  {errors.name.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-iluma-white">
              Adresse email *
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              className={`iluma-glass border-iluma-white/10 text-iluma-white placeholder:text-iluma-muted/50 focus:border-iluma-primary/50 transition-all duration-300 ${
                errors.email ? "border-red-500/50" : ""
              } ${touchedFields.email && !errors.email ? "border-iluma-primary/50" : ""}`}
              placeholder="jean@example.com"
            />
            <AnimatePresence>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-red-400 iluma-caption"
                >
                  {errors.email.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Téléphone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-iluma-white">
              Téléphone (optionnel)
            </Label>
            <Input
              id="phone"
              type="tel"
              {...register("phone")}
              className={`iluma-glass border-iluma-white/10 text-iluma-white placeholder:text-iluma-muted/50 focus:border-iluma-primary/50 transition-all duration-300 ${
                errors.phone ? "border-red-500/50" : ""
              } ${touchedFields.phone && !errors.phone ? "border-iluma-primary/50" : ""}`}
              placeholder="(514) 555-0123"
            />
            <AnimatePresence>
              {errors.phone && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-red-400 iluma-caption"
                >
                  {errors.phone.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Type de projet */}
          <div className="space-y-2">
            <Label htmlFor="projectType" className="text-iluma-white">
              Type de projet *
            </Label>
            <Select onValueChange={(value) => setValue("projectType", value)}>
              <SelectTrigger
                className={`iluma-glass border-iluma-white/10 text-iluma-white focus:border-iluma-primary/50 transition-all duration-300 ${
                  errors.projectType ? "border-red-500/50" : ""
                }`}
              >
                <SelectValue placeholder="Sélectionnez un type" />
              </SelectTrigger>
              <SelectContent className="bg-iluma-dark border-iluma-white/10">
                <SelectItem value="residentiel">Résidentiel</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
                <SelectItem value="industriel">Industriel</SelectItem>
                <SelectItem value="autre">Autre</SelectItem>
              </SelectContent>
            </Select>
            <AnimatePresence>
              {errors.projectType && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-red-400 iluma-caption"
                >
                  {errors.projectType.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-iluma-white">
              Message *
            </Label>
            <Textarea
              id="message"
              {...register("message")}
              rows={6}
              className={`iluma-glass border-iluma-white/10 text-iluma-white placeholder:text-iluma-muted/50 focus:border-iluma-primary/50 transition-all duration-300 resize-none ${
                errors.message ? "border-red-500/50" : ""
              } ${touchedFields.message && !errors.message ? "border-iluma-primary/50" : ""}`}
              placeholder="Décrivez-nous votre projet d'éclairage..."
            />
            <AnimatePresence>
              {errors.message && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-sm text-red-400 iluma-caption"
                >
                  {errors.message.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Submit button */}
          <Button
            type="submit"
            variant="premium"
            size="lg"
            disabled={isSubmitting}
            className="w-full relative"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Envoi en cours...
              </>
            ) : (
              "Envoyer le message"
            )}
          </Button>
        </motion.form>
      )}
    </AnimatePresence>
  );
};
