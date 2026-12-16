import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";

import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Loader } from "@/components/Loader";
import { ProjectModalProvider } from "@/components/ProjectModal";
import { Projects } from "@/components/Projects";
import { Quote } from "@/components/Quote";
import { ReadyContext } from "@/components/ReadyContext";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeProvider } from "@/components/Theme";
import { Timeline } from "@/components/Timeline";
import { Toolkit } from "@/components/Toolkit";
import { Values } from "@/components/Values";
import { hero, site } from "@/lib/content";

// No og:image here: hosting supplies the share preview image.
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: site.title },
      { name: "description", content: site.description },
      { property: "og:title", content: site.title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: site.title },
      { name: "twitter:description", content: site.description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: site.name,
          description: site.description,
          email: `mailto:${site.email}`,
          jobTitle: "B.Tech CSDS student",
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: "Netaji Subhas University of Technology (NSUT)",
          },
          address: { "@type": "PostalAddress", addressLocality: "Delhi", addressCountry: "IN" },
          sameAs: [site.githubProfile],
        }),
      },
    ],
  }),
});

function Index() {
  const [ready, setReady] = useState(false);

  // Keep the page still while the loader is up.
  useEffect(() => {
    document.documentElement.style.overflow = ready ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <ReadyContext.Provider value={ready}>
        <noscript>
          <style>{"#loader,.door-leaf{display:none}"}</style>
        </noscript>
        <Loader onDone={() => setReady(true)} />
        <SmoothScroll enabled={ready} />
        <ThemeProvider>
        <ProjectModalProvider>
          <a
            href="#main"
            className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-surface focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {hero.skipLink}
          </a>
          <Header />
          <main id="main" tabIndex={-1} className="outline-hidden">
            <Hero />
            <About />
            <Projects />
            <Timeline />
            <Values />
            <Toolkit />
            <Gallery />
            <Quote />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </ProjectModalProvider>
        </ThemeProvider>
      </ReadyContext.Provider>
    </MotionConfig>
  );
}
