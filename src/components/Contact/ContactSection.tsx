"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { personalData } from "@/data/personal";
import { contactEndpoints, socialLinks } from "@/data/socialLinks";
import { EditorialLabel } from "@/components/ui/EditorialLabel";
import { SplitTextReveal } from "@/components/animations/SplitTextReveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { EDITORIAL_EASE, viewportReveal } from "@/lib/motion";
import { useReducedMotionSafe } from "@/hooks/useReducedMotionSafe";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const reducedMotion = useReducedMotionSafe();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [unconfiguredNotice, setUnconfiguredNotice] = useState<string>("");

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject || "Portfolio Inquiry — Gauri Gotmare"
    );
    const body = encodeURIComponent(
      `Name: ${form.name || "-"}\nEmail: ${form.email || "-"}\n\n${form.message}`
    );
    return `mailto:${personalData.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const targetEndpoint = contactEndpoints.formEndpoint || "/api/contact";
      const res = await fetch(targetEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Unable to send message right now.");
      }

      setStatus("success");
      setFeedback(
        "Thank you — your message has been received. You can also reach out directly via email."
      );
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus("error");
      setFeedback(
        err instanceof Error
          ? `${err.message} Opening mailto fallback is available below.`
          : "Submission failed. Please use the direct email option below."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative z-20 mx-auto max-w-[1380px] border-t border-[#8f9bc0]/15 px-6 py-28 sm:px-10 md:py-36 lg:px-14"
    >
      <div className="mb-14 space-y-5">
        <EditorialLabel index="06" label="Dialogue & Collaboration" />
        <SplitTextReveal
          as="h2"
          text={personalData.contact.heading}
          mode="words"
          stagger={0.045}
          className="font-serif-editorial max-w-4xl text-4xl font-light leading-[1.04] text-[#f2f5ff] sm:text-6xl lg:text-7xl"
        />
      </div>

      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Direct Details & Configurable Links */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportReveal}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          className="flex flex-col justify-between space-y-10 lg:col-span-5"
        >
          <p className="text-base leading-relaxed text-[#9aa6c8] sm:text-lg">
            {personalData.contact.supportingText}
          </p>

          <div className="space-y-5 border-y border-[#8f9bc0]/15 py-8">
            <a
              href={`mailto:${personalData.contact.email}`}
              className="group flex items-center gap-4 text-sm text-[#eef2ff] transition-colors hover:text-[#22d3ee]"
            >
              <span className="flex h-10 w-10 items-center justify-center border border-[#8f9bc0]/25 transition-colors group-hover:border-[#22d3ee]">
                <Mail className="h-4 w-4 text-[#22d3ee]" />
              </span>
              <div>
                <p className="font-mono-micro text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
                  Email
                </p>
                <p className="mt-0.5">{personalData.contact.email}</p>
              </div>
            </a>

            <a
              href={`tel:${personalData.contact.phone}`}
              className="group flex items-center gap-4 text-sm text-[#eef2ff] transition-colors hover:text-[#22d3ee]"
            >
              <span className="flex h-10 w-10 items-center justify-center border border-[#8f9bc0]/25 transition-colors group-hover:border-[#22d3ee]">
                <Phone className="h-4 w-4 text-[#e84393]" />
              </span>
              <div>
                <p className="font-mono-micro text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
                  Phone
                </p>
                <p className="mt-0.5">{personalData.contact.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 text-sm text-[#eef2ff]">
              <span className="flex h-10 w-10 items-center justify-center border border-[#8f9bc0]/25">
                <MapPin className="h-4 w-4 text-[#d4af37]" />
              </span>
              <div>
                <p className="font-mono-micro text-[10px] uppercase tracking-[0.24em] text-[#8f9bc0]">
                  Location
                </p>
                <p className="mt-0.5">{personalData.contact.location}</p>
              </div>
            </div>
          </div>

          {/* Configurable Social & Resume Actions */}
          <div className="space-y-3">
            <p className="font-mono-micro text-[10px] uppercase tracking-[0.26em] text-[#8f9bc0]">
              Profiles &amp; Dossier
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => {
                if (link.id === "resume") {
                  return (
                    <MagneticButton
                      key={link.id}
                      href={link.href}
                      download={link.downloadName}
                      className="inline-flex items-center gap-2 border border-[#d4af37]/60 bg-[#070d22] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#f2f5ff] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                    >
                      <Download className="h-3.5 w-3.5 text-[#d4af37]" />
                      <span>{link.label}</span>
                    </MagneticButton>
                  );
                }

                if (link.configured && link.href) {
                  return (
                    <MagneticButton
                      key={link.id}
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 border border-[#8f9bc0]/25 bg-[#050a18] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#eef2ff] transition-colors hover:border-[#22d3ee] hover:text-[#22d3ee]"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </MagneticButton>
                  );
                }

                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => setUnconfiguredNotice(link.hint)}
                    title={link.hint}
                    className="inline-flex items-center gap-2 border border-[#8f9bc0]/20 bg-[#050a18]/60 px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#8f9bc0] transition-colors hover:border-[#d4af37]/50 hover:text-[#f2f5ff]"
                  >
                    <span>{link.label}</span>
                    <span className="font-mono-micro text-[9px] text-[#d4af37]">
                      Config
                    </span>
                  </button>
                );
              })}
            </div>
            {unconfiguredNotice && (
              <p className="font-mono-micro text-[11px] text-[#d4af37]">
                {unconfiguredNotice}
              </p>
            )}
          </div>
        </motion.div>

        {/* Right Column: Editorial Contact Form */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportReveal}
          transition={{ duration: 0.75, delay: 0.1, ease: EDITORIAL_EASE }}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            className="iridescent-border space-y-6 bg-[#070d22]/80 p-7 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="contact-name"
                  className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#8f9bc0]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full border border-[#8f9bc0]/25 bg-[#040814]/85 px-4 py-3 text-sm text-[#f2f5ff] placeholder:text-[#5f6c94] focus:border-[#22d3ee] focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-email"
                  className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#8f9bc0]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full border border-[#8f9bc0]/25 bg-[#040814]/85 px-4 py-3 text-sm text-[#f2f5ff] placeholder:text-[#5f6c94] focus:border-[#22d3ee] focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-subject"
                className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#8f9bc0]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Opportunity, collaboration, or project idea"
                className="w-full border border-[#8f9bc0]/25 bg-[#040814]/85 px-4 py-3 text-sm text-[#f2f5ff] placeholder:text-[#5f6c94] focus:border-[#22d3ee] focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="contact-message"
                className="block text-[10px] font-medium uppercase tracking-[0.24em] text-[#8f9bc0]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about what you're building or looking to collaborate on..."
                className="w-full resize-none border border-[#8f9bc0]/25 bg-[#040814]/85 px-4 py-3 text-sm text-[#f2f5ff] placeholder:text-[#5f6c94] focus:border-[#22d3ee] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`flex items-start gap-2.5 border p-3.5 text-xs ${
                  status === "success"
                    ? "border-[#22d3ee]/40 bg-[#22d3ee]/10 text-[#eef2ff]"
                    : "border-[#ff6b6b]/40 bg-[#ff6b6b]/10 text-[#ffd2d2]"
                }`}
              >
                {status === "success" && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22d3ee]" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <MagneticButton
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-3 border border-[#22d3ee]/70 bg-[#0b1432] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#f2f5ff] transition-colors hover:bg-[#13214f] disabled:opacity-60"
              >
                <span>
                  {status === "submitting" ? "Sending..." : "Send Message"}
                </span>
                <Send className="h-3.5 w-3.5 text-[#22d3ee]" />
              </MagneticButton>

              <a
                href={buildMailtoHref()}
                className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#8f9bc0] underline decoration-[#8f9bc0]/35 underline-offset-4 transition-colors hover:text-[#d4af37]"
              >
                <span>Or open in Email client</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
