import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, MessageCircle, Mail } from 'lucide-react';
import { useStoreSettings } from '../../hooks/useStoreSettings';
import { useStoreSettingsCtx } from '../../contexts/StoreSettingsContext';

export default function Contact() {
  const { settings } = useStoreSettings();
  const { whatsapp } = useStoreSettingsCtx();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 lg:py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-bark-800 mb-4">Contact Us</h1>
        <p className="text-bark-500 mb-10 text-lg">
          We would love to hear from you. Reach out for product inquiries, orders, or delivery details.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <a
            href={`https://wa.me/${whatsapp.replace('+', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-4 p-6 bg-green-50 border border-green-200 rounded-2xl hover:bg-green-100 transition-colors group"
          >
            <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0">
              <MessageCircle size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-bark-800 mb-1 group-hover:text-green-700 transition-colors">WhatsApp</h3>
              <p className="text-bark-600">{settings.whatsapp || whatsapp}</p>
              <p className="text-sm text-green-600 mt-1">Tap to chat instantly</p>
            </div>
          </a>

          <div className="flex items-start gap-4 p-6 bg-white border border-bark-200 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-bark-100 flex items-center justify-center flex-shrink-0">
              <Phone size={20} className="text-bark-600" />
            </div>
            <div>
              <h3 className="font-semibold text-bark-800 mb-1">Phone</h3>
              <p className="text-bark-600">{settings.phone || '09138740412'}</p>
            </div>
          </div>

          {settings.email && (
            <div className="flex items-start gap-4 p-6 bg-white border border-bark-200 rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-bark-100 flex items-center justify-center flex-shrink-0">
                <Mail size={20} className="text-bark-600" />
              </div>
              <div>
                <h3 className="font-semibold text-bark-800 mb-1">Email</h3>
                <p className="text-bark-600">{settings.email}</p>
              </div>
            </div>
          )}

          <div className="flex items-start gap-4 p-6 bg-white border border-bark-200 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-bark-100 flex items-center justify-center flex-shrink-0">
              <MapPin size={20} className="text-bark-600" />
            </div>
            <div>
              <h3 className="font-semibold text-bark-800 mb-1">Location</h3>
              <p className="text-bark-600">{settings.location || 'Ilorin, Kwara State, Nigeria'}</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 bg-white border border-bark-200 rounded-2xl md:col-span-2">
            <div className="w-12 h-12 rounded-xl bg-bark-100 flex items-center justify-center flex-shrink-0">
              <Clock size={20} className="text-bark-600" />
            </div>
            <div>
              <h3 className="font-semibold text-bark-800 mb-1">Opening Hours</h3>
              <p className="text-bark-600">{settings.opening_hours || 'Monday – Saturday, 9:00 AM – 5:00 PM'}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 p-8 bg-bark-800 rounded-2xl text-center text-white">
          <h2 className="font-heading text-xl font-semibold mb-2">Need Delivery?</h2>
          <p className="text-warm-300 mb-4">Contact us through WhatsApp to confirm availability, delivery details, and final pricing.</p>
          <a
            href={`https://wa.me/${whatsapp.replace('+', '')}?text=${encodeURIComponent('Hello, I would like to inquire about delivery from Matmas Kiddies Store.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white font-medium rounded-full hover:bg-green-600 transition-colors"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </motion.div>
    </div>
  );
}
