import { Button } from "./ui/button";
import { CheckCircle } from "lucide-react";

const webinarPoints = [
  "Risus sem sollicitudin lacus, ut interdum tellus",
  "Gorem ipsum dolor sit amet, consectetur adipiscing",
  "consectetur adipiscing elit. Etiam eu turpis molestie,",
];

const Webinar = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold font-work text-brand-blue mb-8 leading-tight">
              Entrepreneurial Synergy: Creating a Network of Profitable Business Platforms
            </h2>
            <ul className="space-y-4">
              {webinarPoints.map((point, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-brand-blue mr-4 mt-1 flex-shrink-0" />
                  <span className="text-lg text-gray-700">{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-2xl">
            <img src="/placeholder.svg" alt="Webinar" className="rounded-lg mb-6 w-full h-auto" />
            <h3 className="text-2xl font-bold text-center mb-2">START Your Webinar TODAY!</h3>
            <div className="flex justify-between items-center mb-6">
              <p className="text-3xl font-bold text-brand-blue">$299</p>
              <p className="text-gray-500">1 Hour 30 min</p>
            </div>
            <Button size="lg" className="w-full bg-brand-blue text-white hover:bg-brand-blue/90">
              Join Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Webinar;