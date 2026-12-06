"use client";

import { useContent } from "@/lib/i18n";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { MailIcon, Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { useState } from "react";

type ContactForm = {
  name: string;
  email: string;
  message: string;
  /** trap: hidden from people, filled in by robots */
  website: string;
};

export function ContactSection() {
  const { hero, ui } = useContent();
  const t = ui.contact;
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ContactForm>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);

  const onSubmit = async (data: ContactForm) => {
    // a robot gets the usual confirmation, and nothing is sent
    if (data.website) {
      setSubmitStatus("success");
      reset();
      setTimeout(() => setSubmitStatus(null), 5000);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

      if (process.env.NODE_ENV === "development") {
        console.log("EmailJS Config Check:", {
          hasServiceId: !!serviceId,
          hasTemplateId: !!templateId,
          hasPublicKey: !!publicKey,
          serviceId: serviceId ? `${serviceId.substring(0, 10)}...` : "missing",
        });
      }

      if (!serviceId || !templateId || !publicKey) {
        const missing = [];
        if (!serviceId) missing.push("NEXT_PUBLIC_EMAILJS_SERVICE_ID");
        if (!templateId) missing.push("NEXT_PUBLIC_EMAILJS_TEMPLATE_ID");
        if (!publicKey) missing.push("NEXT_PUBLIC_EMAILJS_PUBLIC_KEY");

        throw new Error(
          `EmailJS configuration missing: ${missing.join(", ")}. ` +
          `Please create a .env.local file (for development) or .env.production (for production) ` +
          `with your EmailJS credentials. See EMAILJS_SETUP.md for instructions.`
        );
      }

      const emailjs = (await import("@emailjs/browser")).default;
      emailjs.init(publicKey);

      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        message: data.message,
        to_name: hero.name,
        to_email: hero.contact.email ,
        reply_to: data.email,
        email: data.email,
      };

      if (process.env.NODE_ENV === "development") {
        console.log("Sending with params:", templateParams);
      }

      const result = await emailjs.send(serviceId, templateId, templateParams);

      if (process.env.NODE_ENV === "development") {
        console.log("Email sent successfully:", result);
      }

      setSubmitStatus("success");
      reset();
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error: any) {
      console.error("Email sending failed:", error);

      let errorMessage = "Failed to send message. ";
      if (error?.text) {
        errorMessage += `EmailJS error: ${error.text}`;
      } else if (error?.message) {
        errorMessage += error.message;
      } else {
        errorMessage += "Please try again or email me directly.";
      }

      setSubmitStatus("error");
      console.error("Full error details:", error);
      setTimeout(() => setSubmitStatus(null), 8000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto my-24 w-full max-w-3xl px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="surface-card p-6 md:p-8"
      >
        <header className="flex flex-col gap-2 text-center">
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
            <MailIcon className="h-5 w-5 text-primary-dark dark:text-primary" />
          </div>
          <h2 className="font-heading text-2xl heading-text md:text-3xl">{t.title}</h2>
          <p className="text-sm muted-text">{t.subtitle}</p>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
            <label>
              Website
              <input {...register("website")} type="text" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <label className="flex flex-col gap-1.5">
            <span className="code-text text-[0.65rem] uppercase tracking-[0.15em] muted-text">{t.name}</span>
            <input
              {...register("name", { required: t.nameRequired })}
              placeholder={t.namePlaceholder}
              className="contact-field"
            />
            {errors.name && (
              <span className="text-[0.65rem] text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.name.message}
              </span>
            )}
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="code-text text-[0.65rem] uppercase tracking-[0.15em] muted-text">{t.email}</span>
            <input
              {...register("email", {
                required: t.emailRequired,
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: t.emailInvalid
                }
              })}
              type="email"
              placeholder={t.emailPlaceholder}
              className="contact-field"
            />
            {errors.email && (
              <span className="text-[0.65rem] text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.email.message}
              </span>
            )}
          </label>
          <label className="flex flex-col gap-1.5 md:col-span-2">
            <span className="code-text text-[0.65rem] uppercase tracking-[0.15em] muted-text">{t.message}</span>
            <textarea
              {...register("message", { required: t.messageRequired, minLength: { value: 10, message: t.messageMin } })}
              placeholder={t.messagePlaceholder}
              rows={4}
              className="contact-field resize-none"
            />
            {errors.message && (
              <span className="text-[0.65rem] text-red-500 flex items-center gap-1">
                <AlertCircle className="h-3 w-3" />
                {errors.message.message}
              </span>
            )}
          </label>

          <div className="md:col-span-2 flex flex-col gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 hover:shadow-lg dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary-light disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t.sending}
                </>
              ) : (
                <>
                  {t.send}
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>

            {submitStatus === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs text-emerald-700 dark:bg-emerald-950/40 dark:border-emerald-900/60 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t.success}
              </motion.div>
            )}

            {submitStatus === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-xs text-red-700 dark:bg-red-950/40 dark:border-red-900/60 dark:text-red-300"
              >
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>{t.errorTitle}</span>
                </div>
                <p className="text-[0.6rem] text-red-500 pl-5">
                  {t.errorHint}{" "}
                  <a href={`mailto:${hero.contact.email}`} className="underline hover:text-red-800">
                    {hero.contact.email}
                  </a>
                </p>
              </motion.div>
            )}
          </div>
        </form>

        <p className="mt-5 text-center text-[0.65rem] muted-text">
          {t.footer}
        </p>
      </motion.div>
    </section>
  );
}
