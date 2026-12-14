import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { getContact, getFooterSegments } from "@/lib/server/queries";

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Crawlable links to every segment that has stores (empty ones are noindex).
  const [contact, footerSegments] = await Promise.all([getContact(), getFooterSegments()]);

  return (
    // Ilha cliente: carrega as features do motion sob demanda para os `m.*`.
    <MotionProvider>
      <Navbar />
      <main>{children}</main>
      <Footer contact={contact} segments={footerSegments} />
      <FloatingWhatsApp whatsapp={contact.whatsapp} />
    </MotionProvider>
  );
}
