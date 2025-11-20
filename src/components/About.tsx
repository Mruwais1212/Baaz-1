import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const aboutItems = [
  {
    title: "Search for consultants",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum es Gorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "Apply For Service",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum es Gorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    title: "AI- Powered Solutions",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum es Gorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
];

const About = () => {
  return (
    <section className="bg-brand-cream py-20 md:py-28">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-work text-brand-blue mb-4">
          Welcome to Baaz Platform
        </h2>
        <p className="text-lg text-gray-700 mb-12">AI empowered startup support</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {aboutItems.map((item, index) => (
            <Card key={index} className="bg-white p-6 rounded-lg shadow-lg text-left">
              <CardContent className="p-0">
                <div className="bg-blue-100 h-20 w-20 rounded-full flex items-center justify-center mb-6">
                  {/* Placeholder for icon */}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{item.description}</p>
                <a href="#" className="text-brand-blue font-semibold flex items-center">
                  View More <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;