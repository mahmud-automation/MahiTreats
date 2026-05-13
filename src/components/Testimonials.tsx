import { motion } from "framer-motion";

const TESTIMONIALS = [
  {
    id: 1,
    name: "আফরার আম্মু",
    review: "আমার মেয়ের জন্মদিনের কেকটি ছিল অসাধারণ! সবাই খুব পছন্দ করেছে। সবচেয়ে ভালো লেগেছে কেকের ফিনিশিং আর টেস্ট। একদম ফ্রেশ মনে হয়েছে।",
    rating: 5
  },
  {
    id: 2,
    name: "খাদিজার আম্মু",
    review: "বাসার সবার জন্য ভ্যানিলা কেক নিয়েছিলাম। এত সফট আর মজার ছিল যে বলার বাইরে। মনেই হয়নি বাইরের কেনা কেক খাচ্ছি।",
    rating: 5
  },
  {
    id: 3,
    name: "নূরের আম্মু",
    review: "উনাদের ব্যবহার আর সার্ভিস দুটোই খুব ভালো। কেকের ডিজাইন ঠিক যেমন চেয়েছিলাম তেমনই পেয়েছি। অসংখ্য ধন্যবাদ!",
    rating: 5
  },
  {
    id: 4,
    name: "জান্নাতের আম্মু",
    review: "এত চমৎকার ডেকোরেশন আর স্বাদ, আমি সত্যিই মুগ্ধ! আমার মেয়ের প্রথম জন্মদিনে এই কেকটা স্পেশাল ছিল।",
    rating: 5
  }
];

export function Testimonials() {
  const loopedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-2xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4"
          >
            গ্রাহকদের <span className="text-primary italic">মতামত</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground"
          >
            যাঁরা আমাদের কেক খেয়েছেন, তাঁদের কিছু মূল্যবান মন্তব্য।
          </motion.p>
        </div>
      </div>

      <div className="relative w-full overflow-hidden flex py-4">
        {/* Fading Edges */}
        <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-8 px-4 w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {loopedTestimonials.map((item, i) => (
            <div
              key={`${item.id}-${i}`}
              className="w-[320px] md:w-[380px] shrink-0 bg-rose-50/50 p-8 rounded-3xl border border-rose-100 relative hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="text-4xl text-primary/20 absolute top-6 right-6 font-serif">"</div>
              <div className="flex gap-1 mb-6">
                {[...Array(item.rating)].map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-foreground/80 leading-relaxed mb-8 italic flex-1">"{item.review}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold font-serif shrink-0">
                  {item.name.charAt(0)}
                </div>
                <h4 className="font-bold text-foreground font-serif line-clamp-1">{item.name}</h4>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
