import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/home/whatsappButton";
import ChatBot from "@/components/home/chatBot";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MANTECH - Innovative Trenchless Solutions",
  description: "Horizontal Directional Drilling & Trenchless Infrastructure Company in Oman",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} h-full antialiased font-sans`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
        <WhatsAppButton />
        <ChatBot />
      </body>
    </html>
  );
}
