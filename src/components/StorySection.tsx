import { motion } from "framer-motion";

export function StorySection() {
  return (
    <section className="py-24 bg-rose-50/50 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4 pt-12"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1000&auto=format&fit=crop" 
                  alt="Baking process" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-lg border-4 border-white">
                <img 
                  src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1000&auto=format&fit=crop" 
                  alt="Ingredients" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-rose-100 relative">
                <div className="text-4xl absolute -top-4 -left-2 opacity-20">"</div>
                <p className="text-sm font-medium text-muted-foreground text-center relative z-10 italic">
                  মায়ের হাতের মায়া, প্রতিটি কেকের স্বাদে।
                </p>
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold font-serif text-foreground mb-6 leading-tight">
                ঘরোয়া যত্নে তৈরি <br />
                <span className="text-primary italic">প্রিমিয়াম কোয়ালিটি</span>
              </h2>
              
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  Mahi Treats শুধু একটি বেকারি নয়, এটি একটি ভালোবাসার নাম। আমাদের প্রতিটি কেক তৈরি হয় ঘরোয়া পরিবেশে, সর্বোচ্চ পরিচ্ছন্নতা বজায় রেখে।
                </p>
                <p>
                  আমরা বিশ্বাস করি, একটি ভালো কেক শুধু দেখতে সুন্দর হলেই হয় না, তার স্বাদও হতে হয় মায়ের হাতের রান্নার মতো। তাই আমরা ব্যবহার করি সবচেয়ে সেরা মানের উপকরণ এবং কোনো প্রকার কৃত্রিম রং এড়িয়ে চলি।
                </p>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="h-12 w-12 rounded-full bg-rose-100 flex items-center justify-center text-2xl mb-4">
                    🥚
                  </div>
                  <h4 className="font-bold text-foreground font-serif">ফ্রেশ উপাদান</h4>
                  <p className="text-sm text-muted-foreground">সবচেয়ে সেরা ও সতেজ উপকরণ দিয়ে তৈরি</p>
                </div>
                <div className="space-y-2">
                  <div className="h-12 w-12 rounded-full bg-rose-100 flex items-center justify-center text-2xl mb-4">
                    🎨
                  </div>
                  <h4 className="font-bold text-foreground font-serif">কোনো কৃত্রিম রং নয়</h4>
                  <p className="text-sm text-muted-foreground">স্বাস্থ্যকর এবং প্রাকৃতিক উপাদান ব্যবহৃত</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
