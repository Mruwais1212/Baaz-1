import { Button } from "./ui/button";
import { ArrowRight, Calendar, MapPin } from "lucide-react";

const Hackathon = () => {
  return (
    <section className="bg-[#282C4B] text-white py-20 md:py-28">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-work max-w-4xl mx-auto leading-tight">
          The Infinite Startup Challenge: Crafting Multiple Ventures 2025
        </h2>
        <p className="text-white/80 mt-4 mb-12 max-w-3xl mx-auto">
          Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus
        </p>
        
        <div className="bg-white/10 rounded-lg p-8 max-w-4xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <div className="text-center">
              <p className="text-brand-gold text-lg">Total Prize Money Worth</p>
              <p className="text-5xl font-bold">$1200</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-left mb-12">
          <div className="flex items-center gap-4">
            <Calendar className="h-10 w-10 text-brand-gold" />
            <div>
              <p className="font-semibold">On 20th Dec.2025 | 9am</p>
              <p>To 26th Dec.2025 | 6pm</p>
            </div>
          </div>
          <div className="border-l border-white/30 h-12 hidden md:block"></div>
          <div className="flex items-center gap-4">
            <MapPin className="h-10 w-10 text-brand-gold" />
            <div>
              <p className="font-semibold">The Leela ambience,Gurugram</p>
              <p>Lelavati club 897, harnaka.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue">
            View All <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" className="bg-white text-brand-blue hover:bg-gray-200">
            Registration Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hackathon;