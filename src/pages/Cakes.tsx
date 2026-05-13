import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";

const CATEGORIES = ["All", "Birthday", "Wedding", "Bento", "Cupcakes"];

const CAKES = [
  { id: 1, title: "ভ্যানিলা বেরি কেক", category: "Birthday", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop", tags: ["ফল", "ভ্যানিলা"] },
  { id: 2, title: "চকলেট ট্রাফল", category: "Wedding", image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=600&auto=format&fit=crop", tags: ["চকলেট", "প্রিমিয়াম"] },
  { id: 3, title: "স্ট্রবেরি চিজকেক", category: "Birthday", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=600&auto=format&fit=crop", tags: ["চিজ", "স্ট্রবেরি"] },
  { id: 4, title: "মিনি বেন্টো কেক", category: "Bento", image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=600&auto=format&fit=crop", tags: ["কিউট", "উপহার"] },
  { id: 5, title: "রেড ভেলভেট কাপকেক", category: "Cupcakes", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop", tags: ["রেড ভেলভেট", "পার্টি"] },
  { id: 6, title: "ফ্লোরাল ওয়েডিং কেক", category: "Wedding", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=600&auto=format&fit=crop", tags: ["বিয়ে", "ফ্লোরাল"] },
];

export default function Cakes() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredCakes = CAKES.filter(cake => 
    activeCategory === "All" || cake.category === activeCategory
  );

  return (
    <>
      <Helmet>
        <title>আমাদের কেকসমূহ | Mahi Treats</title>
        <meta name="description" content="Mahi Treats এর দারুণ সব কেকের কালেকশন। জন্মদিন, বিয়ে বা যেকোনো অনুষ্ঠানের জন্য প্রিমিয়াম কেক।" />
      </Helmet>
      
      <div className="pt-24 pb-16 bg-rose-50/30">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-serif text-foreground mb-4"
          >
            আমাদের <span className="text-primary italic">কেক কালেকশন</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            আপনার পছন্দের কেকটি বেছে নিন আমাদের বিশাল কালেকশন থেকে। প্রতিটি কেক আপনার চাহিদা অনুযায়ী কাস্টমাইজ করা সম্ভব।
          </motion.p>
        </div>
      </div>

      <div className="py-12 bg-white min-h-[50vh]">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category 
                    ? "bg-primary text-white shadow-md" 
                    : "bg-rose-50 text-foreground hover:bg-rose-100"
                }`}
              >
                {category === "All" ? "সবগুলো" : category}
              </button>
            ))}
          </div>

          {/* Pinterest Style Masonry/Grid Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredCakes.map((cake) => (
                <motion.div
                  layout
                  key={cake.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-2xl mb-3 shadow-sm bg-rose-50">
                    <img 
                      src={cake.image} 
                      alt={cake.title} 
                      className="w-full h-auto aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button className="px-6 py-2 bg-white text-foreground rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-all">
                        বিস্তারিত
                      </button>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold font-serif text-foreground">{cake.title}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {cake.tags.map(tag => (
                      <span key={tag} className="text-xs text-muted-foreground bg-rose-50 px-2 py-1 rounded-md">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          
          {filteredCakes.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              এই ক্যাটাগরিতে কোনো কেক পাওয়া যায়নি।
            </div>
          )}
        </div>
      </div>
    </>
  );
}
