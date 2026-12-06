import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NodeGraphBackground from "@/components/layout/NodeGraphBackground";

/** The original portfolio shell. Route groups do not change public URLs. */
export default function ClassicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NodeGraphBackground page />
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
