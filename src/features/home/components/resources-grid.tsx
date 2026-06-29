'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SectionContainer } from '@/features/shared/components/section-container';

const resources = [
  { title: 'Transportation', desc: 'Safe and reliable transit routes.' },
  { title: 'Library', desc: 'Extensive collections and study spaces.' },
  { title: 'Writing Tools', desc: 'Support for academic excellence.' },
  { title: 'Career Planning', desc: 'Guidance for future success.' },
];

export const ResourcesGrid = () => {
  return (
    <SectionContainer>
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-brand-text mb-4">
          Essential Resources
        </h2>
        <p className="text-lg text-brand-text/70">
          Everything you need to succeed at UAES
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {resources.map((resource, idx) => (
          <motion.div
            key={resource.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <Card className="rounded-none border-brand-text/10 hover:border-brand-text transition-colors h-full">
              <CardHeader>
                <div className="w-12 h-12 bg-brand-text/5 rounded-full mb-4 flex items-center justify-center">
                  {/* Icon Placeholder */}
                  <span className="text-brand-text opacity-50 text-xl">R</span>
                </div>
                <CardTitle className="font-serif text-xl text-brand-text">
                  {resource.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-brand-text/70">{resource.desc}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  );
};
