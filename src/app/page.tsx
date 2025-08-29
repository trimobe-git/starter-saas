import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { ProblemsSolutions } from "@/components/problems-solutions";
import { PricingSection } from "@/components/pricing-section";
import { FAQSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProblemsSolutions />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
