import React from "react";
import { Hero } from "@/modules/Hero/Hero";
import { OccasionsSection } from "@/modules/Occasions/OccasionsSection";
import { SpecialBoxesSection } from "@/modules/SpecialBoxes/SpecialBoxesSection";
import { BudgetSection } from "@/modules/Budget/BudgetSection";
import { WhyBrandSection } from "@/modules/WhyBrand/WhyBrandSection";
import { HowToOrderSection } from "@/modules/HowToOrder/HowToOrderSection";
import { CustomMessageSection } from "@/modules/CustomMessage/CustomMessageSection";
import { TestimonialsSection } from "@/modules/Testmonials/TestimonialsSection";
import { InstagramSection } from "@/modules/Instagram/InstagramSection";
import { FAQSection } from "@/modules/FAQ/FAQSection";

export function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Shopping for your Occasions */}
      <OccasionsSection />

      {/* 3. Special Chosen Boxes */}
      <SpecialBoxesSection />

      {/* 4. Choose Based on your Budget */}
      <BudgetSection />

      {/* 5. Why Our Brand? (ليه دفا؟) */}
      <WhyBrandSection />

      {/* 6. How to Order? (إزاي بتطلبي؟) */}
      <HowToOrderSection />

      {/* 7. Write Your Own Message! (اكتبي رسالتك بنفسك!) */}
      <CustomMessageSection />

      {/* 8. Testimonials (آراء العميلات) */}
      <TestimonialsSection />

      {/* 9. From Our Instagram (من إنستجرام) */}
      <InstagramSection />

      {/* 10. FAQ (أسئلة شائعة) */}
      <FAQSection />
    </div>
  );
}

export default Home;
