"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig, whatsappLink } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { Check, Whatsapp } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const services = [
  "Website",
  "Online store",
  "Booking system",
  "Management platform",
  "Not sure yet",
];

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
}

const initial: FormState = {
  name: "",
  email: "",
  service: "",
  message: "",
};

/**
 * Static-friendly contact form. With no backend, submitting opens WhatsApp
 * with a pre-filled message, then shows a success state. Swap `handleSubmit`
 * for a fetch() if you ever add an API.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [sent, setSent] = useState(false);

  function validate() {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email";
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = "Tell me a little more (10+ characters)";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const message = `Hi ${siteConfig.brand}! 👋\n\nName: ${form.name}\nEmail: ${form.email}\nService: ${form.service || "—"}\n\n${form.message}`;
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  return (
    <div className="relative rounded-3xl border border-border bg-surface p-6 sm:p-8">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-16 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
              <Whatsapp width={32} height={32} />
            </div>
            <h3 className="mt-6 text-2xl font-semibold">Opening WhatsApp…</h3>
            <p className="mt-2 max-w-sm text-muted">
              Your message is pre-filled and ready to send. If WhatsApp
              didn&apos;t open,{" "}
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline-offset-4 hover:underline"
              >
                tap here to chat
              </a>{" "}
              ({siteConfig.whatsappDisplay}).
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setForm(initial);
              }}
              className="mt-6 text-sm font-medium text-muted hover:text-foreground"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name} htmlFor="name">
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Jane Founder"
                  className={inputClass(!!errors.name)}
                />
              </Field>
              <Field label="Email" error={errors.email} htmlFor="email">
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="jane@company.com"
                  className={inputClass(!!errors.email)}
                />
              </Field>
            </div>

            <Field label="What do you need?" htmlFor="service">
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <Chip
                    key={s}
                    active={form.service === s}
                    onClick={() => update("service", s)}
                  >
                    {s}
                  </Chip>
                ))}
              </div>
            </Field>

            <Field
              label="Tell me about your project"
              error={errors.message}
              htmlFor="message"
            >
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="What are you building, and what does success look like?"
                className={cn(inputClass(!!errors.message), "resize-none")}
              />
            </Field>

            <Button type="submit" size="lg" className="w-full">
              Send via WhatsApp
              <Whatsapp width={18} height={18} />
            </Button>
            <p className="text-center text-xs text-faint">
              I typically reply within a few hours.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-xl border bg-background-subtle px-4 py-3 text-foreground placeholder:text-faint transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ring)]",
    hasError ? "border-red-500/60" : "border-border focus:border-accent/40",
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-sm font-medium text-foreground/90"
      >
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-all",
        active
          ? "border-accent bg-accent/10 text-accent"
          : "border-border bg-background-subtle text-muted hover:border-border-strong hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
