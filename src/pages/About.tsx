import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";

export default function About() {
  return (
    <>
      <Helmet>
        <title>আমাদের গল্প | Mahi Treats</title>
        <meta name="description" content="Mahi Treats এর শুরু থেকে বর্তমান পর্যন্ত আমাদের যাত্রার গল্প।" />
      </Helmet>

      <div className="pt-24 pb-16 bg-rose-50/30">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-serif text-foreground mb-4"
          >
            আমাদের <span className="text-primary italic">গল্প</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            ভালোবাসা আর যত্নে গড়ে ওঠা Mahi Treats এর পেছনের গল্প।
          </motion.p>
        </div>
      </div>

      <div className="py-16 bg-white min-h-[50vh]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-rose-50/50 p-8 md:p-12 rounded-3xl border border-rose-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative z-10 space-y-6 text-foreground/80 leading-relaxed text-lg"
            >
              <p>
                Mahi Treats শুরু হয়েছিল একদম ছোট্ট একটি শখ থেকে। নিজের পরিবারের জন্য তৈরি করা কেকগুলো যখন আত্মীয়স্বজন আর বন্ধু-বান্ধবদের প্রশংসা পেতে শুরু করলো, তখন মনে হলো—কেন এই স্বাদ সবার মাঝে ছড়িয়ে দিচ্ছি না?
              </p>
              <p>
                আমাদের মূল লক্ষ্য ছিল এমন কিছু তৈরি করা, যা হবে শতভাগ বিশুদ্ধ। বাজারের কেনা কেকে থাকে প্রচুর কৃত্রিম রং আর প্রিজারভেটিভ। আমরা চেয়েছি এমন কেক বানাতে, যা হবে স্বাস্থ্যকর, যেখানে থাকবে না কোনো ক্ষতিকর উপাদান।
              </p>
              <p>
                প্রতিটি কেক আমরা তৈরি করি এমন যত্ন নিয়ে, যেন তা আমাদের নিজেদের পরিবারের কোনো বিশেষ দিনের জন্যই বানানো হচ্ছে। আপনাদের জীবনের সুন্দর মুহূর্তগুলোর অংশ হতে পেরে আমরা আনন্দিত।
              </p>
              
              <div className="pt-8 border-t border-rose-200 mt-8 text-center">
                <h3 className="font-serif text-2xl font-bold text-primary mb-2">ভালোবাসা নিরন্তর</h3>
                <p className="text-muted-foreground">- মাহি ট্রিটস পরিবার</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}
