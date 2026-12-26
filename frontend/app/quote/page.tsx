import Nave from "@/components/home/nave";
import DirectInquiry from "@/components/home/directInquiry";
import Footer from "@/components/home/footer";

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-[#FAF3DF] flex flex-col">
      <Nave />
      <div className="flex-1 pt-16 sm:pt-20">
        <DirectInquiry />
      </div>
      <Footer />
    </main>
  );
}
