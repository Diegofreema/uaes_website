'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const contactItems = [
  {
    id: 1,
    icon: MapPin,
    label: 'Location',
    values: ['Off Owerri-Port Harcourt Road, Umuagwo-Ohaji, Imo State Nigeria'],
    href: (v: string) => `https://maps.google.com/?q=${encodeURIComponent(v)}`,
    isExternal: true,
    accentColor: 'from-brand-green/30 to-brand-green/5',
    iconBg: 'bg-brand-green/15',
    iconColor: 'text-green-600',
    hoverGlow: 'group-hover:shadow-[0_0_40px_rgba(183,228,199,0.25)]',
    borderHover: 'group-hover:border-brand-green/40',
  },
  {
    id: 2,
    icon: Phone,
    label: 'Make a Call',
    values: ['08173273467', '08085586781', '08033864024', '08038367600'],
    href: (v: string) => `tel:+234${v.slice(1)}`,
    isExternal: false,
    accentColor: 'from-brand-blue/30 to-brand-blue/5',
    iconBg: 'bg-brand-blue/15',
    iconColor: 'text-blue-600',
    hoverGlow: 'group-hover:shadow-[0_0_40px_rgba(173,198,229,0.25)]',
    borderHover: 'group-hover:border-brand-blue/40',
  },
  {
    id: 3,
    icon: Mail,
    label: 'Send a Mail',
    values: [
      'vc1@uaes.edu.ng',
      'registrar@uaes.edu.ng',
      'info@uaes.edu.ng',
      'admission@uaes.edu.ng',
      'ict@uaes.edu.ng',
    ],
    href: (v: string) => `mailto:${v}`,
    isExternal: false,
    accentColor: 'from-brand-yellow/30 to-brand-yellow/5',
    iconBg: 'bg-brand-yellow/20',
    iconColor: 'text-amber-600',
    hoverGlow: 'group-hover:shadow-[0_0_40px_rgba(241,216,138,0.25)]',
    borderHover: 'group-hover:border-brand-yellow/40',
  },
];

export const ContactSection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-brand-bg">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-brand-blue/5 blur-[130px]" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-16 md:mb-20 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-text/5 border border-brand-text/10 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-text opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-text" />
            </span>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-text">
              Get In Touch
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-brand-text">
            Need More{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-text to-brand-text/50">
              Information?
            </span>
          </h2>
          <p className="text-xl text-brand-text/60 font-medium">
            Kindly Reach Us
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {contactItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  ease: 'easeOut',
                  delay: index * 0.12,
                }}
                className="group"
              >
                <div
                  className={`relative h-full flex flex-col p-8 md:p-10 rounded-3xl bg-white/60 border border-brand-text/8 backdrop-blur-sm shadow-md transition-all duration-500 ${item.borderHover} ${item.hoverGlow} overflow-hidden`}
                >
                  {/* Gradient accent top-right */}
                  <div
                    className={`absolute top-0 right-0 w-48 h-48 rounded-full bg-linear-to-bl ${item.accentColor} -translate-y-1/2 translate-x-1/2 blur-2xl pointer-events-none transition-opacity duration-500 opacity-60 group-hover:opacity-100`}
                  />

                  {/* Icon */}
                  <div
                    className={`relative h-14 w-14 rounded-2xl ${item.iconBg} flex items-center justify-center mb-8 shrink-0 group-hover:scale-110 transition-transform duration-500`}
                  >
                    <Icon className={`h-6 w-6 ${item.iconColor}`} />
                  </div>

                  {/* Label */}
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-text/40 mb-3">
                    {item.label}
                  </p>

                  {/* Values */}
                  <div className="relative z-10 space-y-2.5 flex-1">
                    {item.values.map((value) => (
                      <a
                        key={value}
                        href={item.href(value)}
                        target={item.isExternal ? '_blank' : undefined}
                        rel={
                          item.isExternal ? 'noopener noreferrer' : undefined
                        }
                        className="block text-base font-medium text-brand-text/80 hover:text-brand-text transition-colors duration-200 leading-snug wrap-break-word"
                      >
                        {value}
                      </a>
                    ))}
                  </div>

                  {/* Bottom separator line animation */}
                  <div className="mt-8 relative h-px bg-brand-text/8 overflow-hidden rounded-full">
                    <div className="absolute inset-y-0 left-0 w-0 bg-brand-text/30 group-hover:w-full transition-all duration-700 ease-out rounded-full" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          className="mt-10 md:mt-14 relative rounded-3xl overflow-hidden shadow-2xl border border-brand-text/10 group"
        >
          {/* Glow ring on hover */}
          <div className="absolute inset-0 rounded-3xl pointer-events-none border-2 border-transparent group-hover:border-brand-green/30 transition-colors duration-500 z-10" />

          {/* Label badge */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-brand-text/10 shadow-md">
            <MapPin className="h-3.5 w-3.5 text-green-600" />
            <span className="text-xs font-bold text-brand-text uppercase tracking-wider">
              UAES Campus
            </span>
          </div>

          <iframe
            src="https://maps.google.com/maps?ll=5.332163,6.955234&z=17&t=m&hl=en&gl=NG&mapclient=embed&cid=16956485746558692264&output=embed"
            width="100%"
            height="480"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="UAES Campus Location"
          />
        </motion.div>
      </div>
    </section>
  );
};
