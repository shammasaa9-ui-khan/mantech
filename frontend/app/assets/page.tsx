import Nave from "@/components/home/nave";
import AssetsPageSection from "@/components/assets/assets";
import Footer from "@/components/home/footer";

export default function AssetsPage() {
  return (
    <main className="min-h-screen bg-[#FAF3DF] text-[#083C2F] flex flex-col">
      <Nave />
      <div className="flex-1">
        <AssetsPageSection />
      </div>
      <Footer />
    </main>
  );
}
