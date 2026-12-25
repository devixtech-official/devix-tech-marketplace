
import { Mail, Phone, MapPin, Clock3 } from 'lucide-react';
import PageHero from '@/components/PageHero';
import ContactClient from '@/components/ContactClient';

export const metadata = {
  title: 'Contact Us',
  description: 'Contact Devix Tech Marketplace for order support, returns, product questions and wholesale enquiries.',
  alternates: { canonical: '/contact/' },
};

const cards = [
  { Icon: Mail, title: 'Email', value: 'hello@devixtech.example', href: 'mailto:hello@devixtech.example' },
  { Icon: Phone, title: 'Phone / WhatsApp', value: '+00 000 0000000' },
  { Icon: MapPin, title: 'Location', value: 'Your city, Your country' },
  { Icon: Clock3, title: 'Support hours', value: 'Mon–Sat, 9:00 AM – 7:00 PM' },
];

export default function ContactPage() {
  return (<>
    <PageHero title="Contact Us" text="Order help, returns, product advice or wholesale — we reply within one business day." crumbs={[{ label: 'Contact' }]} />
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.5fr]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {cards.map(({ Icon, title, value, href }) => (
            <div key={title} className="rounded-3xl bg-mist p-6">
              <span className="grid size-11 place-items-center rounded-xl bg-white text-navy shadow-sm"><Icon className="size-5" aria-hidden="true" /></span>
              <h2 className="mt-4 font-bold text-navy-dark">{title}</h2>
              {href ? <a href={href} className="mt-1 block break-words text-navy hover:underline">{value}</a> : <p className="mt-1">{value}</p>}
            </div>
          ))}
        </div>
        <ContactClient />
      </div>
    </section>
  </>);
}
