import { Header } from "@/components/Header";
import { Navigation } from "@/components/Navigation";
import { HomeSection } from "@/components/HomeSection";
import { LaiciteSection } from "@/components/LaiciteSection";
import { ReligionsSection } from "@/components/ReligionsSection";
import { FreedomSection } from "@/components/FreedomSection";
import { LearningOutcomesSection } from "@/components/LearningOutcomesSection";
import { DidYouKnowBox } from "@/components/DidYouKnowBox";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <Navigation />
      
      <main className="flex-1">
        <HomeSection />
        
        <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
          <DidYouKnowBox />
        </div>
        
        <LaiciteSection />
        <ReligionsSection />
        <FreedomSection />
        <LearningOutcomesSection />
      </main>
      
      <Footer />
    </div>
  );
}
