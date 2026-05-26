import Navbar from "@/components/Navbar";

import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Projects from "@/sections/Project";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <About />

      <Projects />
    </main>
  );
}