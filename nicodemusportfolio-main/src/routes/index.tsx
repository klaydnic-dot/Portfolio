import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jervin Clyde Nicodemus — Frontend Developer Portfolio" },
      {
        name: "description",
        content:
          "Portfolio of Jervin Clyde D. Nicodemus — Aspiring Frontend Developer, Junior Technical Writer, and Cisco-certified Digital Safety advocate based in Valenzuela City, PH.",
      },
      { property: "og:title", content: "Jervin Clyde Nicodemus — Frontend Developer Portfolio" },
      {
        property: "og:description",
        content:
          "Frontend projects, certifications, and downloadable CV from an aspiring developer applying for OJT/internships at IBM, Concentrix, and Teleperformance.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}
