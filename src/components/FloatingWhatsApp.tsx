import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/5521964617650"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg pulse-glow hover:scale-110 transition-transform duration-300"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
      aria-label="Falar pelo WhatsApp"
    >
      <Phone className="w-6 h-6 text-white" fill="white" />
    </motion.a>
  );
};

export default FloatingWhatsApp;
