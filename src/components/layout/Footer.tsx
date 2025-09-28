import Image from "next/image";
import { Facebook, Linkedin, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const services = [
    "Aluminium Partitioning & Installation",
    "Building & Road Construction",
    "Rehabilitation Works",
    "Solar Installations",
    "Procurement & Asset Evaluation",
  ];

  return (
    <footer className="bg-gray-800 text-white pt-16 pb-8 relative">
      {/* Softer red accent line */}
      {/* <div className="absolute top-0 left-0 w-full h-1 bg-red-400" /> */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Image
                src="/images/ramz-logo-white.png"
                alt="RAMZ Contractors Logo"
                width={160}
                height={40}
                priority
              />
            </div>
            <p className="text-gray-400 text-sm">
              Integrity • Impartiality • Efficiency — delivering excellence in
              construction, engineering, and general supplies across Uganda.
            </p>

            {/* Socials */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-red-500 hover:bg-red-400 transition"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-red-500 hover:bg-red-400 transition"
              >
                <Linkedin className="w-5 h-5 text-white" />
              </a>
              <a
                href="https://wa.me/256779852211"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-red-500 hover:bg-red-400 transition"
              >
                <Phone className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-red-100">Services</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              {services.map((service, idx) => (
                <li key={idx}>{service}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-red-100">Contact</h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-400" />
                +256 759 357323 / +256 779 852211
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-red-400" />
                ramzcontractors@gmail.com
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-red-400 mt-0.5" />
                <span>
                  Main Street, P.O. Box 20014
                  <br />
                  Jinja, Uganda
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} RAMZ Contractors (U) Limited. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
