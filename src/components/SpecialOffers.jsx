import { Clock, Percent, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const offers = [
  {
    tag: 'Limited Window',
    title: 'The Early Residency',
    desc: 'Secure your sanctuary 30 days in advance. A silent city morning, a complimentary harvest breakfast, and a car waiting at the terminal.',
    discount: '25% OFF',
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800&q=80',
    cta: 'Claim Early Access',
    accent: 'bg-copper'
  },
  {
    tag: 'Curated Weekend',
    title: 'Solitude for Two',
    desc: 'Two nights in the Heritage Suite. A candlelit menu by Chef Rostova, silk linens, and the vintage spa ritual. Pure tranquility.',
    discount: 'PKR 42k',
    image: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?w=800&q=80',
    cta: 'Reserve The Ritual',
    accent: 'bg-charcoal'
  },
];

export default function SpecialOffers() {
  return (
    <section className="sand-section py-40 px-6 md:px-12 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <div className="max-w-2xl">
            <span className="text-copper uppercase tracking-[0.4em] text-[10px] font-black mb-6 block">
              The Invitations
            </span>
            <h2 className="font-heading text-charcoal text-5xl md:text-8xl font-black leading-[0.85] tracking-tighter">
              Moments of <br />
              <span className="font-light italic text-copper/80">Indulgence.</span>
            </h2>
          </div>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group relative bg-sand rounded-asymmetric overflow-hidden flex flex-col border border-charcoal/5"
            >
              {/* Image Header */}
              <div className="relative h-96 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-[2s] ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/0 transition-colors duration-700" />
                
                {/* Huge Floating Discount */}
                <div className="absolute -bottom-6 -right-6 flex flex-col items-end">
                   <span className="text-sand text-7xl md:text-9xl font-black leading-none drop-shadow-2xl opacity-80 select-none">
                      {offer.discount.split(' ')[0]}
                   </span>
                   <span className="text-copper text-2xl font-black uppercase tracking-widest mr-8 mb-4">
                      {offer.discount.split(' ' )[1] || ''}
                   </span>
                </div>

                <div className={`absolute top-8 left-8 ${offer.accent} ${offer.accent === 'bg-copper' ? 'text-charcoal' : 'text-sand'} px-4 py-2 rounded-full text-[10px] uppercase font-black tracking-widest flex items-center gap-2 shadow-xl`}>
                  <Clock size={12} strokeWidth={3} />
                  {offer.tag}
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-10 md:p-14 flex flex-col flex-1">
                <h3 className="font-heading text-charcoal text-3xl md:text-5xl font-black mb-6 tracking-tight group-hover:text-copper transition-colors duration-300">
                  {offer.title}
                </h3>
                <p className="text-charcoal/50 text-xl font-light leading-relaxed mb-10 italic">
                  "{offer.desc}"
                </p>
                
                <div className="mt-auto pt-10 border-t border-charcoal/10">
                   <a
                    href="#booking"
                    className="group/cta inline-flex items-center gap-8 text-charcoal"
                  >
                    <span className="text-xs uppercase tracking-[0.4em] font-black group-hover/cta:text-copper transition-colors duration-300">
                      {offer.cta}
                    </span>
                    <div className="w-14 h-14 rounded-full border border-charcoal/10 flex items-center justify-center group-hover/cta:border-copper transition-all duration-500 group-hover/cta:bg-copper group-hover/cta:text-charcoal">
                      <ArrowUpRight size={20} />
                    </div>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

