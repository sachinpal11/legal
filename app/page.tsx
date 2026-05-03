import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import TickerStrip from "@/components/TickerStrip";
import PracticeAreas from "@/components/PracticeAreas";
import AchievementSection from "@/components/AchievementSection";
import ExpertSection from "@/components/ExpertSection";
import BlogSection from "@/components/BlogSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <AboutSection />
      <TickerStrip />
      <PracticeAreas />
      <AchievementSection />
      <ExpertSection />
      <BlogSection />
      <Footer />
    </main>
  );
}






