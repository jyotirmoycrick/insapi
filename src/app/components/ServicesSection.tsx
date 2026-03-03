import React from "react";

interface ServicesSectionProps {
  onNavigate?: (page: string) => void;
}

const services = [
  { id: "social-media", page: "social-media" },
  { id: "seo", page: null },
  { id: "google-ads", page: "google-ads" },
  { id: "meta-ads", page: "meta-ads" },
  { id: "website", page: null },
  { id: "shopify", page: "shopify" },
  { id: "content", page: "content-marketing" },
  { id: "branding", page: "build-a-brand" }
];

const serviceImages = import.meta.glob(
  "../../assets/home/services/*.webp",
  { eager: true }
) as Record<string, { default: string }>;

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  return (
    <section className="bg-[#E8E8E8] py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Section Title */}
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12 md:mb-16">
          Our Services
        </h2>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10">

          {services.map((service) => {

            const imagePath =
              serviceImages[
                `../../assets/home/services/${service.id}.webp`
              ]?.default;

            if (!imagePath) return null;

            return (
              <div
                key={service.id}
                onClick={() => {
                  if (service.page && onNavigate) {
                    onNavigate(service.page);
                  }
                }}
                className="cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              >
                <img
                  src={imagePath}
                  alt={service.id}
                  className="w-full h-auto object-contain"
                  loading="lazy"
                />
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}