import { AboutSection } from './components/AboutSection';
import { BrandMarquee } from './components/BrandMarquee';
import { DrinksShowcase } from './components/DrinksShowcase';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';

export default function App() {
  return (
    <div className="min-h-screen bg-[#161D20] text-[#FBF8F1]">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#7EE86A] focus:text-[#101618] focus:font-semibold focus:text-sm"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <BrandMarquee />
        <AboutSection />
        <DrinksShowcase />
        <GallerySection />
        <LocationSection />
      </main>

      <Footer />
    </div>
  );
}
