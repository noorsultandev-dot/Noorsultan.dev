import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageHeader from "@/components/PageHeader";
import About from "@/components/About";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "About — Noor Sultan",
  description:
    "About Noor Sultan, a Lahore-based full-stack developer and graphic / UI designer who builds WordPress, Shopify, GoHighLevel and HubSpot websites and recovers hacked ones.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main id="top">
        <PageHeader
          label="About"
          intro="Full-stack developer and graphic / UI designer in Lahore. I design and build sites on WordPress, Shopify, GoHighLevel and HubSpot — and I fix the ones that get hacked."
        >
          I build websites, and I keep them <span className="neon-text font-serif font-normal italic">standing</span>.
        </PageHeader>
        <About />
        <CtaBand>
          Want to work <span className="neon-text font-serif font-normal italic">together</span>?
        </CtaBand>
      </main>
      <Footer />
    </>
  );
}
