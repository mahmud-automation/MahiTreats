import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";

const BLOG_POSTS = [
  {
    id: 1,
    title: "কীভাবে কেক ফ্রিজে সংরক্ষণ করবেন?",
    excerpt: "কেকের স্বাদ অটুট রাখতে সঠিক উপায়ে সংরক্ষণ করা খুবই জরুরি। অনেকেই ভুল পদ্ধতিতে কেক সংরক্ষণ করে থাকেন। জেনে নিন কিছু সহজ ও কার্যকরী উপায়...",
    date: "১২ মে, ২০২৬",
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "পারফেক্ট ভ্যানিলা স্পঞ্জ তৈরির টিপস",
    excerpt: "অনেকেরই অভিযোগ থাকে যে কেক ফুলে না বা শক্ত হয়ে যায়। বেকিং পাউডারের সঠিক মাপ এবং ডিম বিট করার সঠিক নিয়ম জানলেই তৈরি হবে পারফেক্ট স্পঞ্জ...",
    date: "১০ মে, ২০২৬",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "স্বাস্থ্যকর বেকিং: চিনির বিকল্প কী হতে পারে?",
    excerpt: "মিষ্টি খাবারে চিনির ব্যবহার কমানো এখন সময়ের দাবি। বেকিং এ চিনির বদলে কী ব্যবহার করলে স্বাদ এবং স্বাস্থ্য দুটোই ভালো থাকবে? বিস্তারিত জানুন...",
    date: "৫ মে, ২০২৬",
    image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Recipes() {
  return (
    <>
      <Helmet>
        <title>ব্লগ ও রেসিপি | Mahi Treats</title>
        <meta name="description" content="বেকিং টিপস, কেকের রেসিপি এবং আরও অনেক কিছু জানতে পড়ুন Mahi Treats এর ব্লগ।" />
      </Helmet>

      <div className="pt-24 pb-16 bg-rose-50/30 border-b border-rose-100">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold font-serif text-foreground mb-4"
          >
            ব্লগ ও <span className="text-primary italic">রেসিপি</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            আমাদের বেকিং এক্সপেরিয়েন্স থেকে কিছু প্রয়োজনীয় টিপস এবং রেসিপি।
          </motion.p>
        </div>
      </div>

      <div className="py-16 bg-white min-h-[50vh]">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex flex-col gap-12">
            {BLOG_POSTS.map((post, i) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group grid md:grid-cols-2 gap-8 items-center"
              >
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-sm">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground mb-4">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{post.date}</span>
                  </div>
                  <h2 className="text-2xl font-bold font-serif text-foreground group-hover:text-primary transition-colors mb-4">
                    <Link to={`/recipes/${post.id}`}>{post.title}</Link>
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                  <Link 
                    to={`/recipes/${post.id}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-rose-200 text-foreground font-medium hover:bg-rose-50 hover:text-primary hover:border-primary/30 transition-all"
                  >
                    সম্পূর্ণ পড়ুন <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
