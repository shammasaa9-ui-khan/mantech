import Nave from "@/components/home/nave";
import DirectInquiry from "@/components/home/directInquiry";
import Footer from "@/components/home/footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FAF3DF] text-[#083C2F] flex flex-col">
      <Nave />
      <div className="pt-20 sm:pt-24 flex-1">
        <DirectInquiry />
      </div>
      <Footer />
    </main>
  );
}
