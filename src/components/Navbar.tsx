import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { name: "হোম", path: "/" },
  { name: "কেকসমূহ", path: "/cakes" },
  { name: "রেসিপি", path: "/recipes" },
  { name: "আমাদের গল্প", path: "/about" },
  { name: "যোগাযোগ", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/80 border-b border-rose-100/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 z-50 group">
            <div className="relative w-10 h-10 flex items-center justify-center bg-rose-50 rounded-full border border-rose-100 group-hover:bg-primary group-hover:text-white transition-all text-primary shadow-sm group-hover:shadow">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C12 2 10.5 4 10.5 5.5C10.5 7 12 8 12 8C12 8 13.5 7 13.5 5.5C13.5 4 12 2 12 2Z" fill="currentColor"/>
                <path d="M4 14C4 11.5 6.5 9.5 12 9.5C17.5 9.5 20 11.5 20 14V16H4V14Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M3 16H21V19C21 20.6569 19.6569 22 18 22H6C4.34315 22 3 20.6569 3 19V16Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-serif text-foreground leading-none tracking-wider uppercase group-hover:text-primary transition-colors">MAHI</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-medium mt-0.5">Treats</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 items-center">
            {links.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className="text-foreground/80 hover:text-primary transition-colors font-medium text-[15px]"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/cakes"
              className="px-6 py-2.5 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-sm hover:shadow-md active:scale-95"
            >
              কেক দেখুন
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-foreground/80"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-white border-b border-rose-100/50"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-foreground/80 hover:text-primary text-lg font-medium p-2"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/cakes"
                onClick={() => setIsOpen(false)}
                className="mt-2 text-center px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-sm"
              >
                কেক দেখুন
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
