import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const FEATURED_CAKES = [
  {
    id: "1",
    title: "ভ্যানিলা বেরি কেক",
    category: "Birthday Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop",
    price: "৳১২০০",
  },
  {
    id: "2",
    title: "চকলেট ট্রাফল",
    category: "Wedding Cake",
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1000&auto=format&fit=crop",
    price: "৳১৫০০",
  },
  {
    id: "3",
    title: "স্ট্রবেরি চিজকেক",
    category: "Special",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1000&auto=format&fit=crop",
    price: "৳১৪০০",
  }
];

export function FeaturedCakes() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4"
          >
            আমাদের জনপ্রিয় <span className="text-primary italic">কেকসমূহ</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground"
          >
            গ্রাহকদের পছন্দের শীর্ষে থাকা কিছু বিশেষ কেক, যা তৈরি হয় একদম ফ্রেশ উপাদান দিয়ে।
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_CAKES.map((cake, i) => (
            <motion.div
              key={cake.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-4 bg-rose-50 shadow-sm">
                <img 
                  src={cake.image} 
                  alt={cake.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium rounded-full text-foreground shadow-sm">
                    {cake.category}
                  </span>
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold font-serif text-foreground group-hover:text-primary transition-colors">
                    {cake.title}
                  </h3>
                  <p className="text-primary font-medium mt-1">{cake.price}</p>
                </div>
                <div className="h-10 w-10 rounded-full bg-rose-50 flex items-center justify-center text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/cakes"
            className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
          >
            সবগুলো কেক দেখুন <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
