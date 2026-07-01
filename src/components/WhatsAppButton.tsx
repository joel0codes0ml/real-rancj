import React from 'react';
import { MessageSquareDot } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/254727136839?text=Hello%20Real%20Ranch%20Properties%2C%20I%20am%20interested%20in%20your%20properties.";

  return (
    <motion.a
      id="whatsapp-floating-button"
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-[#25D366] hover:bg-[#20BA56] text-white p-4 rounded-full shadow-2xl transition-colors duration-300"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [1, 1.08, 1], opacity: 1 }}
      transition={{
        scale: {
          repeat: Infinity,
          duration: 3,
          ease: "easeInOut",
        },
        opacity: { duration: 0.5 }
      }}
    >
      <div className="relative">
        <MessageSquareDot className="w-6 h-6 md:w-7 md:h-7" />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
      </div>
    </motion.a>
  );
}
