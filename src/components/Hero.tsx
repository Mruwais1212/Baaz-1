import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <div className="relative bg-brand-gray text-white">
      <div
        className="absolute inset-0 bg-cover bg-right"
        style={{ backgroundImage: "url(/placeholder.svg)" }}
      ></div>
      <div className="absolute inset-0 bg-black/80"></div>
      <div className="relative container mx-auto px-4 py-32 md:py-48 text-center">
        <div className="max-w-4xl mx-auto">
          <p className="text-brand-gold font-semibold mb-4">AI Powerd Bussiness Platform</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-work leading-tight">
            Where Vision Meets Opportunity
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button size="lg" className="bg-brand-gold hover:bg-brand-gold/90 text-brand-blue font-bold">
              Find Funding <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-white font-bold">
              Book a Mentor <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;