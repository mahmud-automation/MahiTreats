import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";

const LATEST_POSTS = [
  {
    id: 1,
    title: "কীভাবে কেক ফ্রিজে সংরক্ষণ করবেন?",
    excerpt: "কেকের স্বাদ অটুট রাখতে সঠিক উপায়ে সংরক্ষণ করা খুবই জরুরি। জেনে নিন কিছু সহজ উপায়...",
    date: "১২ মে, ২০২৬",
    image: "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "পারফেক্ট ভ্যানিলা স্পঞ্জ তৈরির টিপস",
    excerpt: "অনেকেরই অভিযোগ থাকে যে কেক ফুলে না বা শক্ত হয়ে যায়। জেনে নিন পারফেক্ট স্পঞ্জ তৈরির গোপন টিপস...",
    date: "১০ মে, ২০২৬",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1000&auto=format&fit=crop"
  }
];

export function BlogPreview() {
  return (
    <section className="py-24 bg-rose-50/30 border-t border-rose-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold font-serif text-foreground mb-4"
            >
              আমাদের <span className="text-primary italic">ব্লগ ও রেসিপি</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground"
            >
              বেকিং টিপস, রেসিপি ও আরও অনেক কিছু।
            </motion.p>
          </div>
          <Link 
            to="/recipes"
            className="hidden md:inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
          >
            সবগুলো পড়ুন <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LATEST_POSTS.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col sm:flex-row gap-6 bg-white p-4 rounded-3xl border border-rose-100 hover:shadow-md transition-shadow"
            >
              <div className="sm:w-2/5 aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden shrink-0">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center py-2 sm:w-3/5 pr-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground mb-3">
                  <Calendar className="h-3 w-3" />
                  <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold font-serif text-foreground group-hover:text-primary transition-colors mb-3 line-clamp-2">
                  <Link to={`/recipes/${post.id}`}>{post.title}</Link>
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <Link 
                  to={`/recipes/${post.id}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary mt-auto"
                >
                  আরও পড়ুন <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Link 
            to="/recipes"
            className="inline-flex items-center gap-2 text-primary font-medium hover:text-primary/80 transition-colors"
          >
            সবগুলো পড়ুন <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
