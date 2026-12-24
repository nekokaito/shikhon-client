import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import HomeCourseSections from "@/components/home/HomeCourseSections";
import Mission from "@/components/home/Mission";
import FrequentlyAskedQuestions from "@/components/home/FrequentlyAskedQuestions";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <HomeCourseSections />
      <Mission />
      <FrequentlyAskedQuestions />
    </>
  );
}
