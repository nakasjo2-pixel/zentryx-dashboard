import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { Navbar } from "@/components/landing/navbar";
import { HeroSection } from "@/components/landing/hero-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { RoadmapSection } from "@/components/landing/roadmap-section";
import { FAQSection } from "@/components/landing/faq-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { Footer } from "@/components/landing/footer";

interface HomePageProps {
  searchParams?: {
    error?: string;
  };
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main>
        <HeroSection authError={searchParams?.error} />

        <div id="features">
          <FeaturesSection />
        </div>

        <TestimonialsSection />

        <div id="how-it-works">
          <HowItWorksSection />
        </div>

        <div id="pricing">
          <PricingSection />
        </div>

        <div id="roadmap">
          <RoadmapSection />
        </div>

        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
