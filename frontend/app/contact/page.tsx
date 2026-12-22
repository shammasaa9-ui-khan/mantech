import Nave from "@/components/home/nave";
import Contact from "@/components/contact/contact";
import Footer from "@/components/home/footer";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FAF3DF] text-[#083C2F] flex flex-col">
      <Nave />
      <div className="flex-1">
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
