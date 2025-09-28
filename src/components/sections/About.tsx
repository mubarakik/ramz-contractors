"use client";

import Image from "next/image";
import Accordion from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function About() {
  const accordionItems = [
    {
      title: "Our Mission",
      content:
        "Deliver high-quality construction, aluminium works, solar installations, and engineering supplies with professionalism and integrity.",
    },
    {
      title: "Our Vision",
      content:
        "To be Uganda’s trusted leader in construction and engineering solutions, recognized for innovation and reliability.",
    },
    {
      title: "Our Values",
      content:
        "Integrity, teamwork, and commitment guide every project, ensuring safety, quality, and client satisfaction.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column */}
          <div className="flex flex-col justify-between h-full">
            <div>
              <p className="text-red-600 font-semibold mb-3 uppercase tracking-wide">
                About Us
              </p>
              <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-snug">
                Building Uganda’s Future <br className="hidden sm:block" /> with Expertise
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                RAMZ Contractors delivers reliable and professional construction, aluminium works, solar installations, and engineering supplies — always prioritizing quality, safety, and client satisfaction.
              </p>
            </div>
            <Button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg mt-auto self-start w-full lg:w-auto">
              Learn More
            </Button>
          </div>

          {/* Center Image */}
          <div className="relative w-full h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1694522362256-6c907336af43?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Construction workers on a roof"
              fill
              className="object-cover"
            />
          </div>

          {/* Right Accordion */}
          <div className="h-full flex flex-col">
            <Accordion items={accordionItems} />
          </div>
        </div>
      </div>
    </section>
  );
}
