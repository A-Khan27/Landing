import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import DemoSection from '../components/DemoSection';
import PricingSection from '../components/PricingSection';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-900 text-gray-200 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Features />
      <DemoSection />
      <PricingSection />
      <Testimonials />
      <FAQ />
      <Footer />
    </div>
  );
}
