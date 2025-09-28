"use client";

interface ClientsCarouselProps {
  clients?: string[];
}

export function ClientsCarousel({
  clients = [
    "Civil Aviation Authority",
    "Bujagali Energy Limited",
    "Tembo Steels (U) Ltd",
    "Iganga Municipal Council",
    "Arua District Local Government",
    "Bugweri District Local Government",
    "Quantum Construction Company Ltd",
  ],
}: ClientsCarouselProps) {
  return (
    <section id="clients-carousel" className="py-16 bg-red-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <p className="text-red-600 font-semibold mb-3 uppercase tracking-wide">
            Our Clients
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-snug">
            Trusted by Leading Organizations
          </h2>
        </div>

        {/* Auto-scrolling carousel */}
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-marquee gap-8 whitespace-nowrap">
            {clients.concat(clients).map((client, index) => (
              <div
                key={index}
                className="flex-shrink-0 bg-white px-8 py-6 rounded-xl shadow-md text-center font-bold text-gray-900"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind animation for marquee */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          gap: 2rem;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
