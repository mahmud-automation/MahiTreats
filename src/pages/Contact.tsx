import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, Send } from "lucide-react";

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>যোগাযোগ | Mahi Treats</title>
        <meta name="description" content="আমাদের সাথে যোগাযোগ করতে বা কেক অর্ডার করতে বিস্তারিত তথ্য।" />
      </Helmet>

      <div className="pt-24 pb-16 bg-rose-50/30">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-serif text-foreground mb-4"
          >
            আমাদের সাথে <span className="text-primary italic">যোগাযোগ</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            যেকোনো জিজ্ঞাসা বা কেক অর্ডারের জন্য আমাদের সোস্যাল মিডিয়া বা ফোন নাম্বারে যোগাযোগ করতে পারেন।
          </motion.p>
        </div>
      </div>

      <div className="py-16 bg-white min-h-[50vh]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-3 gap-8">
            <motion.a
              href="#"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center p-8 bg-rose-50/50 rounded-3xl border border-rose-100 hover:shadow-md hover:border-primary/30 transition-all text-center group"
            >
              <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif text-foreground mb-2">হোয়াটসঅ্যাপ</h3>
              <p className="text-muted-foreground mb-4">যেকোনো দ্রুত তথ্যের জন্য</p>
              <span className="text-primary font-medium">+880 1234 567890</span>
            </motion.a>

            <motion.a
              href="#"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center p-8 bg-rose-50/50 rounded-3xl border border-rose-100 hover:shadow-md hover:border-primary/30 transition-all text-center group"
            >
              <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <Send className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif text-foreground mb-2">টেলিগ্রাম</h3>
              <p className="text-muted-foreground mb-4">মেসেজ করুন যেকোনো সময়</p>
              <span className="text-primary font-medium">@MahiTreats</span>
            </motion.a>

            <motion.a
              href="#"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center p-8 bg-rose-50/50 rounded-3xl border border-rose-100 hover:shadow-md hover:border-primary/30 transition-all text-center group"
            >
              <div className="h-16 w-16 rounded-full bg-white flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                <MessageCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif text-foreground mb-2">ফেসবুক পেজ</h3>
              <p className="text-muted-foreground mb-4">আমাদের কালেকশন দেখতে</p>
              <span className="text-primary font-medium">Mahi Treats Facebook</span>
            </motion.a>
          </div>
        </div>
      </div>
    </>
  );
}
