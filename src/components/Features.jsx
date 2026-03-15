import { motion } from 'framer-motion';
import {
  Wifi,
  UtensilsCrossed,
  Waves,
  Dumbbell,
  Car,
  Clock,
  Droplets,
  Plane,
} from 'lucide-react';

const bentoFeatures = [
  {
    icon: Wifi,
    title: 'Digital Sanctuaries',
    desc: 'Ultra-fast gigabit networking that travels with you, seamlessly.',
    size: 'large',
    num: '01'
  },
  {
    icon: UtensilsCrossed,
    title: 'Michelin Lineage',
    desc: 'Culinary mastery inspired by the stars.',
    size: 'large',
    num: '02',
    dark: true
  },
  {
    icon: Waves,
    title: 'Holistic Spa',
    desc: 'Thermal baths and ancestral healing.',
    num: '03'
  },
  {
    icon: Dumbbell,
    title: 'Kinetic Lab',
    desc: '24/7 high-performance training.',
    num: '04'
  },
  {
    icon: Car,
    title: 'Valet Butler',
    desc: 'Secure, invisible parking.',
    num: '05'
  },
  {
    icon: Clock,
    title: 'Prime Concierge',
    desc: 'Whatever, whenever.',
    num: '06'
  },
  {
    icon: Droplets,
    title: 'Infinity Sky',
    desc: 'Swim above the clouds.',
    num: '07',
    accent: true
  },
  {
    icon: Plane,
    title: 'Private Transfer',
    desc: 'Door-to-door luxury sky-link.',
    num: '08'
  },
];

function FeatureCard({ feature, index }) {
  const isLarge = feature.size === 'large';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ 
        rotateX: 5, 
        rotateY: -5,
        y: -10,
        transition: { duration: 0.3 }
      }}
      className={`relative p-8 rounded-[2rem] overflow-hidden group perspective-1000 ${
        isLarge ? 'md:col-span-2 md:row-span-1' : 'col-span-1'
      } ${
        feature.dark ? 'bg-charcoal text-sand' : 
        feature.accent ? 'bg-copper text-charcoal' : 'bg-sand shadow-xl shadow-charcoal/5'
      }`}
    >
      {/* Background Number */}
      <span className={`absolute -bottom-10 -right-4 text-[10rem] font-bold opacity-[0.03] select-none pointer-events-none transition-all duration-700 group-hover:scale-110 group-hover:-translate-x-4 ${
        (feature.dark || feature.accent) ? 'text-white' : 'text-charcoal'
      }`}>
        {feature.num}
      </span>

      <div className="relative z-10 h-full flex flex-col">
        <div className={`w-12 h-12 mb-6 flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${
          (feature.dark || feature.accent) ? 'text-copper' : 'text-charcoal'
        }`}>
          <feature.icon size={32} strokeWidth={1} />
        </div>

        <h3 className="font-heading text-2xl font-bold mb-3 tracking-tight">
          {feature.title}
        </h3>
        
        <p className={`text-sm leading-relaxed max-w-[200px] ${
          (feature.dark || feature.accent) ? 'text-sand/60' : 'text-charcoal/60'
        }`}>
          {feature.desc}
        </p>
      </div>

      {/* Decorative Corner */}
      <div className={`absolute top-0 right-0 w-24 h-24 transition-all duration-500 opacity-0 group-hover:opacity-100 ${
        (feature.dark || feature.accent) ? 'bg-white/5' : 'bg-charcoal/5'
      } translate-x-12 -translate-y-12 rotate-45`} />
    </motion.div>
  );
}

export default function Features() {
  return (
    <section id="amenities" className="sand-section py-32 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-copper uppercase tracking-[0.3em] text-[10px] font-black mb-4 block">
              The Collection
            </span>
            <h2 className="font-heading text-charcoal text-5xl md:text-6xl font-black leading-tight">
              Beyond Ordinary<span className="text-copper">.</span><br />
              <span className="font-light italic">By Design.</span>
            </h2>
          </div>
          <p className="text-charcoal/40 text-lg max-w-xs leading-relaxed font-light">
            Curated experiences for those who value the unseen details.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-fr">
          {bentoFeatures.map((feature, i) => (
            <FeatureCard key={feature.num} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

