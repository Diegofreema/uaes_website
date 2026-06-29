import { ContactPageContent } from '@/features/contact/components/contact-page-content';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | University of Agriculture and Environmental Sciences',
  description:
    'Get in touch with the University of Agriculture and Environmental Sciences (UAES), Umuagwo.',
};

export default function ContactPage() {
  return <ContactPageContent />;
}
