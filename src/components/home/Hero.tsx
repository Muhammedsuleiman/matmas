import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStoreSettingsCtx } from '../../contexts/StoreSettingsContext';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const WHATSAPP_SVG = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const WHATSAPP_SVG_SM = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const SLIDES = [
  { url: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80', alt: 'Baby lying on inflatable ring' },
  { url: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&q=80', alt: 'Boy sitting surrounded by toys' },
  { url: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80', alt: 'Baby in cozy outfit' },
  { url: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?w=800&q=80', alt: 'Colorful children toys' },
  { url: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800&q=80', alt: 'Baby sitting on white textile' },
  { url: 'https://images.unsplash.com/photo-1510154221590-ff63e90a136f?w=800&q=80', alt: 'Person holding baby feet' },
  { url: 'https://images.unsplash.com/photo-1501686637-b7aa9c48a882?w=800&q=80', alt: 'Boy playing with cube toy' },
  { url: 'https://images.unsplash.com/photo-1470116945706-e6bf5d5a53ca?w=800&q=80', alt: 'Person holding baby index finger' },
  { url: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80', alt: 'Child in colorful outfit' },
  { url: 'https://images.unsplash.com/photo-1504484656217-38f8ffc617f9?w=800&q=80', alt: 'Baby playing with xylophone toy' },
  { url: 'https://images.unsplash.com/photo-1476703993599-0035a21b17a9?w=800&q=80', alt: 'Toddler playing with blocks' },
  { url: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800&q=80', alt: 'Baby under white blanket' },
  { url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80', alt: 'Toddler exploring outdoors' },
  { url: 'https://images.unsplash.com/photo-1576020799627-aeac74d58064?w=800&q=80', alt: 'Baby with teddy bear' },
  { url: 'https://images.unsplash.com/photo-1608365151231-7dbed3034787?w=800&q=80', alt: 'Baby in pink shirt' },
  { url: 'https://images.unsplash.com/photo-1604917621956-10dfa7cce2e7?w=800&q=80', alt: 'Baby in white knit cap' },
];

function Slideshow({ className = '' }: { className?: string }) {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % SLIDES.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={SLIDES[current].url}
          alt={SLIDES[current].alt}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.6 }}
        />
      </AnimatePresence>

      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bark-800/50 to-transparent" />

      <div className="absolute bottom-4 left-4 right-4 text-white">
        <p className="font-heading text-lg font-semibold drop-shadow-lg">Little Ones Deserve the Best</p>
      </div>

      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/70 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-sm"
        aria-label="Previous slide"
      >
        <ChevronLeft size={18} className="text-bark-700" />
      </button>

      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/70 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors shadow-sm"
        aria-label="Next slide"
      >
        <ChevronRight size={18} className="text-bark-700" />
      </button>

      <div className="absolute bottom-4 right-4 flex gap-1.5">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-white w-4' : 'bg-white/50 w-1.5'}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const { whatsapp } = useStoreSettingsCtx();
  const waLink = `https://wa.me/${whatsapp.replace('+', '')}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-cream-100 via-warm-100 to-peach-50">

      {/* ===== MOBILE LAYOUT ===== */}
      <div className="lg:hidden">
        <Slideshow className="w-full aspect-[4/3]" />

        <div className="px-4 sm:px-6 py-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-peach-100 text-peach-500 text-sm font-medium mb-4">
            Premium Children&apos;s Store
          </span>
          <h1 className="font-heading text-3xl font-bold text-bark-800 leading-tight mb-4">
            Everything they need.
            <span className="block text-bark-500 mt-1 text-2xl">From their first days to their growing years.</span>
          </h1>
          <p className="text-bark-600 mb-6 leading-relaxed">
            Beautiful and useful products for babies and children from newborn through age 12.
          </p>
          <div className="flex flex-wrap gap-3 mb-5">
            <Link to="/shop" className="inline-flex items-center px-6 py-3 bg-bark-800 text-white font-medium rounded-full hover:bg-bark-900 transition-colors text-sm">
              Shop Collection
            </Link>
            <Link to="/shop/category" className="inline-flex items-center px-6 py-3 border-2 border-bark-300 text-bark-700 font-medium rounded-full hover:bg-warm-100 transition-colors text-sm">
              Explore Essentials
            </Link>
          </div>
          <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium text-sm">
            {WHATSAPP_SVG_SM}
            Chat with us on WhatsApp
          </a>
        </div>
      </div>

      {/* ===== DESKTOP LAYOUT ===== */}
      <div className="hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-peach-100 text-peach-500 text-sm font-medium mb-6">
                Premium Children&apos;s Store
              </span>
              <h1 className="font-heading text-5xl lg:text-6xl font-bold text-bark-800 leading-tight mb-6">
                Everything they need.
                <span className="block text-bark-500 mt-1">From their first days to their growing years.</span>
              </h1>
              <p className="text-bark-600 text-lg mb-8 max-w-lg leading-relaxed">
                Beautiful and useful products for babies and children from newborn through age 12.
                Discover clothing, shoes, toys, and essentials curated with care.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/shop" className="inline-flex items-center px-8 py-3.5 bg-bark-800 text-white font-medium rounded-full hover:bg-bark-900 transition-colors shadow-lg shadow-bark-800/20">
                  Shop Collection
                </Link>
                <Link to="/shop/category" className="inline-flex items-center px-8 py-3.5 border-2 border-bark-300 text-bark-700 font-medium rounded-full hover:bg-warm-100 transition-colors">
                  Explore Essentials
                </Link>
              </div>
              <div className="mt-8">
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium transition-colors text-sm">
                  {WHATSAPP_SVG}
                  Chat with us on WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }} className="relative">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-peach-200 to-warm-300 rounded-[3rem] rotate-3" />
                <div className="absolute inset-4 rounded-[2.5rem] overflow-hidden">
                  <Slideshow className="w-full h-full" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
