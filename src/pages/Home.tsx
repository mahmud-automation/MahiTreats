import { Helmet } from "react-helmet-async";
import { TinyOfferBanner } from "../components/TinyOfferBanner";
import { Hero } from "../components/Hero";
import { FeaturedCakes } from "../components/FeaturedCakes";
import { StorySection } from "../components/StorySection";
import { Testimonials } from "../components/Testimonials";
import { BlogPreview } from "../components/BlogPreview";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Mahi Treats | Premium Homemade Cakes</title>
        <meta name="description" content="ঘরোয়া যত্নে তৈরি প্রিমিয়াম কেক। ভালোবাসা দিয়ে তৈরি প্রতিটি কেক, যা আপনার বিশেষ দিনগুলোকে করবে আরও সুন্দর।" />
      </Helmet>
      
      <TinyOfferBanner />
      <Hero />
      <FeaturedCakes />
      <StorySection />
      <Testimonials />
      <BlogPreview />
    </>
  );
}
