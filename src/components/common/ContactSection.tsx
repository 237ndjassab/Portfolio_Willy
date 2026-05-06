import { Mail, MapPin, Phone, Send, Loader2 } from "lucide-react";
import { useMemo } from "react";
import { cn } from "../../lib/Utils.ts";
import * as Yup from "yup";
import { useFormik } from "formik";
import { motion, AnimatePresence } from "motion/react";

/**
 * Schéma de validation Yup
 * Définit les règles métier pour chaque champ
 */
const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Le nom est trop court")
    .max(50, "Le nom est trop long")
    .required("Votre nom est requis"),
  email: Yup.string()
    .email("Format d'email invalide")
    .required("L'email est requis"),
  message: Yup.string()
    .min(10, "Dites-m'en un peu plus (10 caractères min.)")
    .required("Le message ne peut pas être vide"),
});

// On recrée les icônes manquantes avec le style Lucide (strokeWidth={2})
const Github = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Twitter = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export const ContactSection = () => {
  // Liste des icônes sociale avec Lucide directement
  const socialLinks = useMemo(
    () => [
      { icon: Github, href: "https://github.com/237ndjassab", title: "GitHub" },
      {
        icon: Linkedin,
        href: "https://www.linkedin.com/in/willy-mcbrown-ndjassab-noumtchue-79203b322/",
        title: "LinkedIn",
      },
      {
        icon: Twitter,
        href: "https://twitter.com/ton-profil",
        title: "Twitter",
      },
      { icon: Mail, href: "mailto:ndjassabwilly@gmail.com", title: "Email" },
    ],
    [],
  );

  // Configuration de Formik
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validationSchema: ContactSchema,
    onSubmit: async (values, { resetForm }) => {
      // Simulation d'un appel API
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Form Data:", values);

      // Ici tu pourrais ajouter ton toast
      alert("Message envoyé avec succès !");
      resetForm();
    },
  });

  return (
    <section
      id="contact"
      className="py-24 px-4 relative bg-secondary/10 overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-72 h-72 bg-primary rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Contactez <span className="text-primary">Moi</span>
          </motion.h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Besoin d'une solution numérique ou d'une collaboration ? Je suis à
            votre écoute.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Infos de Contact (Col 5) */}
          <div className="lg:col-span-5 space-y-10">
            <h3 className="text-2xl font-semibold">Informations de contact</h3>

            <div className="space-y-6">
              <ContactInfoItem
                icon={<Mail className="h-5 w-5 text-primary" />}
                title="Email"
                content="ndjassabwilly@gmail.com"
                link="mailto:ndjassabwilly@gmail.com"
              />
              <ContactInfoItem
                icon={<Phone className="h-5 w-5 text-primary" />}
                title="Téléphone"
                content="(+237) 681 530 047"
                link="tel:+237681530047"
              />
              <ContactInfoItem
                icon={<MapPin className="h-5 w-5 text-primary" />}
                title="Localisation"
                content="Cameroun, Douala, Akwa"
              />
            </div>

            <div className="pt-6">
              <h4 className="font-medium mb-6">Me suivre sur :</h4>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    whileHover={{ y: -3, scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-4 rounded-2xl bg-card border border-border/40 shadow-sm hover:border-primary/50 hover:text-primary transition-colors"
                  >
                    <item.icon size={22} />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          {/* Formulaire Premium (Col 7) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 bg-card p-8 md:p-10 rounded-3xl border border-border/50 shadow-xl"
          >
            <form onSubmit={formik.handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Champ Nom */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium ml-1">
                    Nom complet
                  </label>
                  <input
                    {...formik.getFieldProps("name")}
                    type="text"
                    id="name"
                    placeholder="ex: Jean Dupont"
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border bg-background transition-all focus:ring-2 focus:ring-primary/20 focus:outline-none",
                      formik.touched.name && formik.errors.name
                        ? "ring-red-500/70 border-0 ring-2"
                        : "border-input focus:border-primary",
                    )}
                  />
                  <ErrorMessage
                    message={formik.touched.name && formik.errors.name}
                  />
                </div>

                {/* Champ Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium ml-1">
                    Email
                  </label>
                  <input
                    {...formik.getFieldProps("email")}
                    type="email"
                    id="email"
                    placeholder="jean@example.com"
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border bg-background transition-all focus:ring-2 focus:ring-primary/20 focus:outline-none",
                      formik.touched.email && formik.errors.email
                        ? "ring-red-500/70 border-0 ring-2"
                        : "border-input focus:border-primary",
                    )}
                  />
                  <ErrorMessage
                    message={formik.touched.email && formik.errors.email}
                  />
                </div>
              </div>

              {/* Champ Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium ml-1">
                  Votre Message
                </label>
                <textarea
                  {...formik.getFieldProps("message")}
                  id="message"
                  rows={5}
                  placeholder="Comment puis-je vous aider ?"
                  className={cn(
                    "w-full px-4 py-3 rounded-xl border bg-background transition-all focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none",
                    formik.touched.message && formik.errors.message
                      ? "ring-red-500/70 border-0 ring-2"
                      : "border-input focus:border-primary",
                  )}
                />
                <ErrorMessage
                  message={formik.touched.message && formik.errors.message}
                />
              </div>

              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
              >
                {formik.isSubmitting ? (
                  <Loader2 className="animate-spin" size={20} />
                ) : (
                  <>
                    Envoyer le message
                    <Send
                      size={18}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Sous-composants pour la propreté du code ---

const ContactInfoItem = ({
  icon,
  title,
  content,
  link,
}: {
  icon: any;
  title: string;
  content: string;
  link?: string;
}) => (
  <div className="flex items-start gap-5 group">
    <div className="p-4 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
      {icon}
    </div>
    <div className="space-y-1">
      <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">
        {title}
      </h4>
      {link ? (
        <a
          href={link}
          className="text-lg font-medium hover:text-primary transition-colors"
        >
          {content}
        </a>
      ) : (
        <p className="text-lg font-medium">{content}</p>
      )}
    </div>
  </div>
);

const ErrorMessage = ({ message }: { message: string | false | undefined }) => (
  <div className="h-5">
    {" "}
    {/* Hauteur fixe pour éviter le "jump" du layout */}
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="text-xs text-red-300 text-destructive font-medium ml-1"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);
