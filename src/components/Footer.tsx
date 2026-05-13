import { Link } from "react-router-dom";
import { Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-rose-50/50 border-t border-rose-100 pt-16 pb-8 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand Info */}
          <div className="flex flex-col items-start">
            <Link to="/" className="flex items-center gap-2.5 z-50 group mb-6">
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
            <p className="text-muted-foreground leading-relaxed max-w-sm mb-6">
              ঘরোয়া যত্নে তৈরি প্রিমিয়াম কেক। ভালোবাসা দিয়ে তৈরি প্রতিটি কেক, যা আপনার বিশেষ দিনগুলোকে করবে আরও সুন্দর।
            </p>
            <div className="flex items-center gap-4 text-foreground/70">
              <a href="#" className="p-2.5 rounded-full bg-white shadow-sm hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] hover:shadow-md transition-all flex items-center justify-center border border-transparent group">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-white shadow-sm hover:text-white hover:bg-[#E4405F] hover:border-[#E4405F] hover:shadow-md transition-all flex items-center justify-center border border-transparent group">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-white shadow-sm hover:text-white hover:bg-[#25D366] hover:border-[#25D366] hover:shadow-md transition-all flex items-center justify-center border border-transparent group">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </a>
              <a href="#" className="p-2.5 rounded-full bg-white shadow-sm hover:text-white hover:bg-[#229ED9] hover:border-[#229ED9] hover:shadow-md transition-all flex items-center justify-center border border-transparent group">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-18 8a2.25 2.25 0 0 0 .126 4.168l4.7 1.656 12.622-9.422-9.458 10.428v3.522a2.25 2.25 0 0 0 3.856 1.574l2.94-2.822 5.064 3.75a2.25 2.25 0 0 0 3.568-1.502l3-18a2.25 2.25 0 0 0-2.4-2.568h-.006z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:px-8">
            <h3 className="text-lg font-bold text-foreground mb-6 font-serif">গুরুত্বপূর্ণ লিংক</h3>
            <ul className="flex flex-col gap-4 text-muted-foreground">
              <li><Link to="/cakes" className="hover:text-primary transition-colors">কেকসমূহ</Link></li>
              <li><Link to="/recipes" className="hover:text-primary transition-colors">রেসিপি</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">আমাদের গল্প</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">যোগাযোগ</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-6 font-serif">যোগাযোগ</h3>
            <ul className="flex flex-col gap-4 text-muted-foreground">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary" />
                <span>+880 1234 567890</span>
              </li>
              <li>
                <p className="leading-relaxed">
                  আপনার যেকোনো প্রয়োজনে<br />
                  আমাদের সাথে যোগাযোগ করুন।
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-rose-200/50 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground gap-4">
          <p>Develop with ❤️ by Mahmud</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
