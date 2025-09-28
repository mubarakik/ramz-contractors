import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects"; // <-- import FeaturedProjects
import { Clients } from "@/components/sections/Clients"; 
import { ClientsCarousel } from "@/components/sections/ClientsCarousel"; 
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <FeaturedProjects /> {/* <-- added here */}
      <Clients />
      {/* <ClientsCarousel /> */}
      <Contact />
      <Footer />
    </div>
  );
}
