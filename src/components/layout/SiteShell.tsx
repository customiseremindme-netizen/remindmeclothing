import Navigation from "@/components/navigation/Navigation";
import Preloader from "@/components/motion/Preloader";
import MotionProvider from "@/components/motion/MotionProvider";
import CursorFollower from "@/components/motion/CursorFollower";
import Footer from "@/components/sections/Footer";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import StructuredData from "@/components/StructuredData";

/**
 * The frame every page shares: skip link, header, footer, floating WhatsApp
 * and the motion system. MotionProvider comes last so it sees the page's
 * sections when it sets up scroll animations.
 */
export default function SiteShell({ children, preloader = false }: { children: React.ReactNode; preloader?: boolean }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[200] rounded-full bg-fg px-5 py-3 text-sm text-canvas focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      {preloader && <Preloader />}
      <Navigation />
      <main id="main">{children}</main>
      <Footer />
      <StructuredData />
      <WhatsAppFloat />
      <CursorFollower />
      <MotionProvider />
    </>
  );
}
