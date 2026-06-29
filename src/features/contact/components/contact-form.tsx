'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset success message after 5 seconds
    setTimeout(() => setIsSuccess(false), 5000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-3xl border border-brand-text/10 bg-white/60 p-8 shadow-2xl backdrop-blur-xl dark:bg-black/60 sm:p-10"
    >
      <div className="absolute -left-20 -top-20 h-40 w-40 rounded-full bg-brand-text/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-brand-text/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold tracking-tight text-brand-text">
            Get in Touch
          </h2>
          <p className="text-sm text-brand-text/70">
            Have a question or want to learn more? Send us a message and
            we&apos;ll get back to you.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-sm font-medium text-brand-text/90"
            >
              Full Name
            </label>
            <input
              id="name"
              required
              className="w-full rounded-xl border border-brand-text/10 bg-transparent px-4 py-3 text-sm text-brand-text outline-none transition-all placeholder:text-brand-text/40 focus:border-brand-text/30 focus:ring-2 focus:ring-brand-text/10"
              placeholder="John Doe"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-medium text-brand-text/90"
            >
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full rounded-xl border border-brand-text/10 bg-transparent px-4 py-3 text-sm text-brand-text outline-none transition-all placeholder:text-brand-text/40 focus:border-brand-text/30 focus:ring-2 focus:ring-brand-text/10"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="subject"
            className="text-sm font-medium text-brand-text/90"
          >
            Subject
          </label>
          <input
            id="subject"
            required
            className="w-full rounded-xl border border-brand-text/10 bg-transparent px-4 py-3 text-sm text-brand-text outline-none transition-all placeholder:text-brand-text/40 focus:border-brand-text/30 focus:ring-2 focus:ring-brand-text/10"
            placeholder="How can we help?"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="message"
            className="text-sm font-medium text-brand-text/90"
          >
            Message
          </label>
          <textarea
            id="message"
            required
            rows={5}
            className="w-full resize-none rounded-xl border border-brand-text/10 bg-transparent px-4 py-3 text-sm text-brand-text outline-none transition-all placeholder:text-brand-text/40 focus:border-brand-text/30 focus:ring-2 focus:ring-brand-text/10"
            placeholder="Your message here..."
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="group w-full overflow-hidden rounded-xl bg-brand-text px-8 py-6 text-brand-bg transition-all hover:bg-brand-text/90"
        >
          <span className="relative z-10 flex items-center gap-2 text-base font-semibold">
            {isSubmitting ? (
              'Sending...'
            ) : isSuccess ? (
              'Message Sent!'
            ) : (
              <>
                Send Message
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </>
            )}
          </span>
        </Button>
      </div>
    </motion.form>
  );
}
