import React from "react";
import Nave from "@/components/home/nave";
import Hero from "@/components/home/hero";
import Status from "@/components/home/status";
import Projects from "@/components/home/projects";
import About from "@/components/home/about";
import Assets from "@/components/home/assets";
import Testimonials from "@/components/home/testimonials";
import Faq from "@/components/home/faq";
import DirectInquiry from "@/components/home/directInquiry";
import Footer from "@/components/home/footer";
import WhatsAppButton from "@/components/home/whatsappButton";
import ChatBot from "@/components/home/chatBot";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAF3DF] text-[#083C2F] antialiased font-sans selection:bg-[#083C2F] selection:text-[#FAF3DF]">
      {/* 1. Top Navigation */}
      <Nave />

      {/* 2. Hero Section (Home) */}
      <div id="home" className="relative w-full scroll-mt-0">
        <Hero />
      </div>

      {/* 3. Status Stats Banner */}
      <Status />

      {/* 4. Recent Projects Section (Projects & Major Projects) */}
      <div id="major-projects" className="relative w-full">
        <Projects />
      </div>

      {/* 5. About Us Section (About & Mantech Oman) */}
      <div id="oman" className="relative w-full">
        <About />
      </div>

      {/* 6. Major Assets Section (3D Coverflow Carousel) */}
      <Assets />

      {/* 7. Frequently Asked Questions & Contact Form */}
      <Faq />

      {/* 8. Testimonials Section (Statements / Brands That Trust Us) */}
      <div id="statements" className="relative w-full">
        <Testimonials />
      </div>

      {/* 9. Direct Inquiry Section (Contact & Quote) */}
      <div id="contact" className="relative w-full">
        <DirectInquiry />
      </div>

      {/* 10. Footer Section */}
      <Footer />

      {/* 11. Floating WhatsApp Chat Button */}
      <WhatsAppButton />

      {/* 12. Floating MANTECH AI Assistant Chatbot */}
      <ChatBot />
    </main>
  );
}
