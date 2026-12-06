"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { Toast } from "@/components/ui/Toast";

type Status = "idle" | "submitting" | "success" | "error";

// Strips disallowed characters as they're typed or pasted. The inputs are
// uncontrolled, so the value is rewritten in place; the API re-checks both.
function stripOnInput(disallowed: RegExp) {
  return (event: FormEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const cleaned = input.value.replace(disallowed, "");
    if (cleaned !== input.value) input.value = cleaned;
  };
}

const stripDigits = stripOnInput(/\d/g);
const stripNonPhone = stripOnInput(/[^\d+\s()-]/g);

const inputClasses =
  "w-full rounded-xl border border-line bg-black/[0.02] px-4 py-3 text-sm text-foreground placeholder:text-subtle outline-none transition-colors duration-200 hover:border-line-strong focus:border-black/40 focus:bg-black/[0.04]";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [toastMessage, setToastMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      firstName: String(data.get("firstName") ?? ""),
      lastName: String(data.get("lastName") ?? ""),
      phone: String(data.get("phone") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result: { error?: string } = await res.json();

      if (!res.ok) {
        setStatus("error");
        setToastMessage(result.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setToastMessage(
        `Thanks, ${payload.firstName}! Your message is on its way — I'll get back to you soon.`
      );
      form.reset();
    } catch {
      setStatus("error");
      setToastMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-5 text-left"
      // Rendered visible from the start: a form that is still fading in
      // when someone scrolls to it reads as broken, not polished.
      initial="visible"
      animate="visible"
      variants={staggerChildren}
    >
      <motion.div variants={fadeUp} className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">First name</span>
          <input
            name="firstName"
            type="text"
            required
            placeholder="Name"
            onInput={stripDigits}
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-foreground">Last name</span>
          <input
            name="lastName"
            type="text"
            placeholder="Surname"
            onInput={stripDigits}
            className={inputClasses}
          />
        </label>
      </motion.div>

      <motion.label variants={fadeUp} className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">Email</span>
        <input
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className={inputClasses}
        />
      </motion.label>

      <motion.label variants={fadeUp} className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">
          Phone <span className="text-subtle">(optional)</span>
        </span>
        <input
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={20}
          placeholder="+91 98765 43210"
          onInput={stripNonPhone}
          className={inputClasses}
        />
      </motion.label>

      <motion.label variants={fadeUp} className="block">
        <span className="mb-2 block text-sm font-medium text-foreground">Message</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Your message"
          className={`${inputClasses} resize-none`}
        />
      </motion.label>

      <motion.div variants={fadeUp} className="flex">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-premium btn-primary inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium disabled:pointer-events-none disabled:opacity-50"
        >
          <span className="relative z-[2]">
            {status === "submitting" ? "Sending…" : "Send message"}
          </span>
        </button>
      </motion.div>

      <AnimatePresence>
        {(status === "success" || status === "error") && (
          <Toast
            key={status}
            message={toastMessage}
            variant={status === "success" ? "success" : "error"}
            onDismiss={() => setStatus("idle")}
          />
        )}
      </AnimatePresence>
    </motion.form>
  );
}
