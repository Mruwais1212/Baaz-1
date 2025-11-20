import { Card, CardContent } from "./ui/card";

const advancedFeatures = [
  {
    image: "/placeholder.svg",
    title: "Learning & Courses",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum es.",
  },
  {
    image: "/placeholder.svg",
    title: "Hackathon & Problem Challenge",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum es.",
  },
  {
    image: "/placeholder.svg",
    title: "Webinar",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum es.",
  },
];

const AdvancedFeatures = () => {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold font-work text-center mb-4 text-brand-blue">
          Discover Our Advanced features
        </h2>
        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
          Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {advancedFeatures.map((feature, index) => (
            <Card key={index} className="relative rounded-lg overflow-hidden shadow-lg h-[550px] border-0">
              <img src={feature.image} alt={feature.title} className="w-full h-full object-cover" />
              <CardContent className="absolute bottom-0 left-0 right-0 bg-white/90 p-6 m-4 rounded-lg backdrop-blur-sm">
                <div className="flex items-center">
                  <div className="bg-green-200 p-4 rounded-full mr-4">
                    {/* Placeholder for icon */}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdvancedFeatures;