import { HeroSection } from "@/components/advertise/HeroSection";
import { WhyAdvertiseSection } from "@/components/advertise/WhyAdvertiseSection";
import { EditorialCalendar } from "@/components/advertise/EditorialCalendar";
import { TestimonialsSection } from "@/components/advertise/TestimonialsSection";
import { FinalCTASection } from "@/components/advertise/FinalCTASection";

export default function AdvertisePage() {
  return (
    <>
      <main>
        <HeroSection />
        <WhyAdvertiseSection />
        <EditorialCalendar />
        <TestimonialsSection />
        <FinalCTASection />
      </main>
    </>
  );
}
