"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ClientsProps {
  clients?: string[];
}

export function Clients({
  clients = [
    "Civil Aviation Authority",
    "Bujagali Energy Limited",
    "Tembo Steels (U) Ltd",
    "Iganga Municipal Council",
    "Arua District Local Government",
    "Bugweri District Local Government",
    "Quantum Construction Company Ltd",
  ],
}: ClientsProps) {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="clients" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Header + CTA */}
          <div className="flex flex-col justify-start space-y-6">
            <div>
              <p className="text-red-600 font-semibold mb-3 uppercase tracking-wide">
                Our Clients
              </p>
              <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-snug">
                Trusted by Leading Organizations
              </h2>
              <p className="text-lg text-gray-600">
                We are proud to have delivered services to a wide range of reputable clients across Uganda.
              </p>
            </div>

            {/* Call to Action */}
            <Button
              size="lg"
              className="bg-red-600 hover:bg-red-700 text-white w-full lg:w-auto lg:self-start"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              onClick={scrollToContact}
            >
              Work With Us
            </Button>
          </div>

          {/* Clients List */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {clients.map((client, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow flex items-center justify-center text-center"
              >
                <p className="text-gray-900 font-medium">{client}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
