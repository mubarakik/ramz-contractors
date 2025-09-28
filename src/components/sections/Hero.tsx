"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, HardHat } from "lucide-react";

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="pt-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center py-20">
          {/* Text Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-red-100 text-red-700 hover:bg-red-100">
                <Calendar className="w-3 h-3 mr-1" />
                Incorporated in Uganda • Trusted Nationwide
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Building With <span className="text-red-600">Integrity</span>, Efficiency & Excellence
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                RAMZ Contractors delivers professional construction and engineering solutions—from aluminium works to roads, buildings, and solar installations.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white"
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                onClick={() => scrollToSection("contact")}
              >
                Start Your Project
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-red-600 text-red-600 hover:bg-red-50"
                onClick={() => scrollToSection("services")}
              >
                Explore Services
              </Button>
            </div>
          </div>

          {/* Image Side */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=2076&q=80"
              alt="Construction site"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <HardHat className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Trusted Nationwide</div>
                  <div className="text-sm text-gray-500">Delivering excellence across Uganda</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
