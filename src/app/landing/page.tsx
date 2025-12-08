import Header from "src/unimind-landing/components/Header";
import Hero from "src/unimind-landing/components/Hero";
import HowItWorks from "src/unimind-landing/components/HowItWorks";
import WhyStudents from "src/unimind-landing/components/WhyStudentsUseIt";
import Testimonials from "src/unimind-landing/components/Testimonials";

export default function LandingPage() {
  return (
    <>
      <Header />
      <div className="page">
        <Hero />
        <HowItWorks />
        <WhyStudents />
        <Testimonials />
      </div>
    </>
  );
}
