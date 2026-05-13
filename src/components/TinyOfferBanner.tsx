import { motion } from "framer-motion";

export function TinyOfferBanner() {
  return (
    <div className="w-full bg-primary text-white py-2 overflow-hidden relative border-b border-primary/20">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
      <div className="container mx-auto px-4 flex items-center justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-medium tracking-wide flex items-center gap-2"
        >
          <span className="animate-pulse">✨</span>
          ঈদ স্পেশাল! সকল কেক অর্ডারে ১৫% ছাড়। আজই অর্ডার করুন!
          <span className="animate-pulse">✨</span>
        </motion.div>
      </div>
    </div>
  );
}
