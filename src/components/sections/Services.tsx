"use client";

import { JSX } from "react";
import { Building, Hammer, Sun, Box, MessageCircle } from "lucide-react";

interface Service {
  title: string;
  description: string;
  icon: JSX.Element;
}

export function Services() {
  const services: Service[] = [
    {
      title: "Construction",
      description:
        "Roads, highways, residential, and commercial buildings built with precision and efficiency.",
      icon: <Building className="w-6 h-6 text-white" />,
    },
    {
      title: "Aluminium Works",
      description:
        "Quality aluminium fabrication for windows, doors, and custom designs.",
      icon: <Hammer className="w-6 h-6 text-white" />,
    },
    {
      title: "Solar Installations",
      description:
        "Renewable energy solutions, including solar system design, supply, and installation.",
      icon: <Sun className="w-6 h-6 text-white" />,
    },
    {
      title: "Engineering Supplies",
      description:
        "Supply of engineering materials, equipment, and general goods for projects of all sizes.",
      icon: <Box className="w-6 h-6 text-white" />,
    },
    {
      title: "Consultancy",
      description:
        "Expert advice in civil works, construction management, and project planning.",
      icon: <MessageCircle className="w-6 h-6 text-white" />,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Left: Header */}
          <div className="flex flex-col justify-start">
            <p className="text-red-600 font-semibold mb-3 uppercase tracking-wide">
              Our Services
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-snug">
              Professional Solutions <br className="hidden sm:block" /> for Every Project
            </h2>
            <p className="text-lg text-gray-600 max-w-md">
              RAMZ Contractors provides a wide range of services — from construction to consultancy — all delivered with quality, safety, and client satisfaction in mind.
            </p>
          </div>

          {/* Right: Services Cards */}
          <div className="lg:col-span-2 grid md:grid-cols-2 lg:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="flex items-start p-6 bg-white rounded-xl border border-red-100 shadow-[0_4px_15px_rgba(0,0,0,0.05)] transition-colors hover:bg-red-50"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center bg-red-600">
                  {service.icon}
                </div>
                <div className="ml-4">
                  <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
