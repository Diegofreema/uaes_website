'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

const contactDetails = [
  {
    icon: MapPin,
    title: 'Location',
    details: ['Off Owerri-Port Harcourt Road,', 'Umuagwo-Ohaji, Imo State.'],
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
  },
  {
    icon: Phone,
    title: 'Make a Call',
    details: ['08173273467, 08085586781', '08033864024, 08038367600'],
    color: 'text-green-500',
    bg: 'bg-green-500/10',
  },
  {
    icon: Mail,
    title: 'Send a Mail',
    details: [
      'vc@uaes.edu.ng, registrar@uaes.edu.ng',
      'info@uaes.edu.ng, admission@uaes.edu.ng',
      'ict@uaes.edu.ng',
    ],
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
  },
];

export function ContactInfo() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-1">
      {contactDetails.map((item, index) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
            className="group relative overflow-hidden rounded-2xl border border-brand-text/10 bg-white/50 p-6 backdrop-blur-xl transition-all hover:shadow-2xl hover:shadow-brand-text/5 dark:bg-black/50"
          >
            <div className="absolute inset-0 bg-linear-to-br from-brand-text/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

            <div className="relative z-10 flex items-start gap-4">
              <div
                className={cn(
                  'flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12',
                  item.bg,
                  item.color,
                )}
              >
                <Icon className="h-6 w-6" />
              </div>

              <div>
                <h3 className="mb-2 text-lg font-bold text-brand-text">
                  {item.title}
                </h3>
                <div className="space-y-1 text-sm text-brand-text/70">
                  {item.details.map((detail, idx) => (
                    <p key={idx}>{detail}</p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
