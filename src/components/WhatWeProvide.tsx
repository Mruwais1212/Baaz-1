import { Button } from "./ui/button";

const services = [
  { image: "/placeholder.svg", title: "Service# 1" },
  { image: "/placeholder.svg", title: "Service# 2" },
  { image: "/placeholder.svg", title: "Service# 3" },
  { image: "/placeholder.svg", title: "Service# 4" },
];

const WhatWeProvide = () => {
  return (
    <section className="bg-brand-cream py-20 md:py-28">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-work text-brand-blue mb-4">
          What We Provide
        </h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="relative group rounded-lg overflow-hidden shadow-lg h-[450px]">
              <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center">
                <div className="bg-brand-blue h-24 w-24 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-4">
                  {/* Placeholder for icon */}
                </div>
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <Button size="lg" className="bg-brand-blue text-white hover:bg-brand-blue/90">View More Services</Button>
        </div>
      </div>
    </section>
  );
};

export default WhatWeProvide;