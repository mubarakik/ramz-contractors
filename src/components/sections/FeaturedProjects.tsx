"use client";

import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  client: string;
  description: string;
  imageUrl: string;
}

export function FeaturedProjects() {
  const projects: Project[] = [
    {
      title: "Jinja Road Expansion",
      client: "Iganga Municipal Council",
      description: "Upgraded and expanded the main arterial road to improve traffic flow.",
      imageUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Bujagali Solar Installation",
      client: "Bujagali Energy Limited",
      description: "Installed solar panels and energy-efficient solutions for the plant.",
      imageUrl: "https://images.unsplash.com/photo-1709715739218-35edb83eed14?q=80&w=890&auto=format&fit=crop",
    },
    {
      title: "Tembo Steels Facility Construction",
      client: "Tembo Steels (U) Ltd",
      description: "Constructed a modern steel fabrication facility from the ground up.",
      imageUrl: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <p className="text-red-600 font-semibold mb-3 uppercase tracking-wide">
            Featured Projects
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-snug">
            Showcasing Our Expertise
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl">
            A selection of our notable projects demonstrating our quality, efficiency, and commitment to clients.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white rounded-xl shadow hover:shadow-lg transition-shadow overflow-hidden">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{project.title}</h3>
                <p className="text-sm text-red-600 font-medium mb-2">{project.client}</p>
                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                <Button size="sm" variant="outline">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
