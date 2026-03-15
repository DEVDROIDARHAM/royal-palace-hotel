import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Camera, Feather, Share2
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const journals = [
  {
    id: 1,
    author: 'Julian Thorne',
    location: 'Suite 402',
    date: 'Autumn, 2024',
    title: 'The Geometry of Silence',
    excerpt: 'I came here to write, but found myself simply staring at the way the light hits the limestone. There is a rhythm in the silence here that I haven’t found anywhere else.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
    tags: ['Architecture', 'Writing']
  },
  {
    id: 2,
    author: 'Elara Moon',
    location: 'Garden Villa',
    date: 'Spring, 2024',
    title: 'Waking to the Mist',
    excerpt: 'The lake was a sheet of silver. No birds, no wind, just the slow breath of the valley. It felt like the world hadn’t quite decided to wake up yet.',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
    tags: ['Nature', 'Poetry']
  },
  {
    id: 3,
    author: 'Marcus Vane',
    location: 'The Penthouse',
    date: 'Summer, 2024',
    title: 'The Sky Above',
    excerpt: 'At 20 stories up, the city looks like a circuit board. But inside the glass, it’s nothing but warm cedar and cold champagne. A perfect disconnect.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80',
    tags: ['Luxury', 'Views']
  },
  {
    id: 4,
    author: 'Sofia Rossi',
    location: 'Heritage Wing',
    date: 'Winter, 2023',
    title: 'Ghosts of Gold',
    excerpt: 'Walking through the archives, you can feel the 1920s breathing. They haven’t just preserved the walls; they’ve preserved the spirit of a different time.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
    tags: ['History', 'Design']
  }
];

const StoryCard = ({ story, index }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group bg-sand p-6 rounded-asymmetric shadow-xl hover:shadow-2xl transition-all duration-700 border border-charcoal/5"
  >
    <div className="relative aspect-[4/5] overflow-hidden mb-8 rounded-lg">
       <img 
         src={story.image} 
         alt={story.title} 
         className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2s]" 
       />
       <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-transparent transition-colors" />
       
       <div className="absolute top-4 left-4 bg-sand/90 backdrop-blur-sm px-4 py-2 text-[8px] uppercase font-black tracking-widest text-charcoal">
          {story.date}
       </div>
    </div>

    <div className="flex items-center gap-4 mb-6">
       <div className="w-8 h-px bg-charcoal/10" />
       <span className="text-[10px] uppercase font-black tracking-widest text-charcoal/40 italic">{story.author}</span>
    </div>

    <h3 className="font-heading text-charcoal text-2xl md:text-3xl font-black mb-4 group-hover:text-copper transition-colors">
       {story.title}
    </h3>
    
    <p className="text-charcoal/60 text-lg font-light italic leading-relaxed mb-8">
       "{story.excerpt}"
    </p>

    <div className="flex items-center justify-between pt-8 border-t border-charcoal/5">
       <div className="flex gap-2">
          {story.tags.map(tag => (
             <span key={tag} className="text-[8px] border border-charcoal/10 px-2 py-1 rounded-full text-charcoal/40 uppercase font-black tracking-widest">{tag}</span>
          ))}
       </div>
       <button className="text-charcoal/20 hover:text-copper transition-colors">
          <Share2 size={16} />
       </button>
    </div>
  </motion.div>
);

export default function Stories() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen sand-section selection:bg-charcoal selection:text-sand">
      <Navbar />

      {/* ── MINIMALIST HERO ── */}
      <section className="pt-48 pb-24 px-6 md:px-12 sand-section">
        <div className="max-w-[1400px] mx-auto text-center">
           <motion.span 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             className="text-charcoal/40 font-light italic text-xl mb-12 block"
           >
              From the Guests of Royal Palace
           </motion.span>
           
           <motion.h1 
             initial={{ y: 30, opacity: 0 }}
             animate={{ y: 0, opacity: 1 }}
             transition={{ duration: 1 }}
             className="font-heading text-charcoal text-7xl md:text-[16rem] font-black leading-[0.6] tracking-tighter"
           >
              The <br />
              <span className="italic font-light text-charcoal/20">Stories.</span>
           </motion.h1>

           <div className="mt-24 flex flex-col md:flex-row items-center justify-center gap-12 border-t border-charcoal/5 pt-12">
              <div className="flex items-center gap-4">
                 <Feather size={20} className="text-charcoal/20" />
                 <span className="text-charcoal text-[10px] uppercase font-black tracking-widest">424 Chronicles Written</span>
              </div>
              <div className="flex items-center gap-4">
                 <Camera size={20} className="text-charcoal/20" />
                 <span className="text-charcoal text-[10px] uppercase font-black tracking-widest">12k Portfolios Captured</span>
              </div>
           </div>
        </div>
      </section>

      {/* ── MASONRY JOURNAL ── */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {journals.map((story, i) => (
                <div key={story.id} className={i % 4 === 0 ? 'lg:col-span-2' : ''}>
                   <StoryCard story={story} index={i} />
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* ── SUBMISSION CTA ── */}
      <section className="py-40 bg-charcoal text-sand relative overflow-hidden">
         <div className="absolute top-0 right-0 w-96 h-96 bg-sand/5 rounded-full blur-[100px] -translate-y-1/2" />
         <div className="max-w-[800px] mx-auto text-center px-6">
            <h2 className="font-heading text-5xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.8]">
               Your Story <br />
               <span className="italic font-light text-sand/40">Awaits.</span>
            </h2>
            <p className="text-sand/40 text-xl font-light italic mb-16 leading-relaxed">
               We invite you to contribute your journey to the Royal Archives. Exceptional narratives are featured in our physical quarterly journal.
            </p>
            <button className="bg-sand text-charcoal px-12 py-5 rounded-full text-[10px] uppercase font-black tracking-[0.4em] hover:bg-copper hover:text-charcoal transition-all duration-500 shadow-2xl">
               Begin Writing
            </button>
         </div>
      </section>

      <Footer />
    </div>
  );
}
