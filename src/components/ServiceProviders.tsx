import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

const providers = [
  {
    name: "Dr. Aisha Al-Farsi",
    expertise: "AI & Machine Learning",
    rating: 5,
    image: "/placeholder.svg",
  },
  {
    name: "Omar Hassan",
    expertise: "Fintech & Blockchain",
    rating: 4,
    image: "/placeholder.svg",
  },
  {
    name: "Fatima Al-Jamil",
    expertise: "E-commerce & Retail Tech",
    rating: 5,
    image: "/placeholder.svg",
  },
  {
    name: "Yusuf Ahmed",
    expertise: "Cybersecurity",
    rating: 5,
    image: "/placeholder.svg",
  },
  {
    name: "Layla Ibrahim",
    expertise: "Digital Marketing",
    rating: 4,
    image: "/placeholder.svg",
  },
  {
    name: "Khalid Al-Mansoori",
    expertise: "Cloud Computing",
    rating: 5,
    image: "/placeholder.svg",
  },
];

const ServiceProviders = () => {
  return (
    <section className="bg-gray-50 py-20 md:py-28">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold font-work text-center mb-12 text-brand-blue">
          Meet Our Service Providers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {providers.map((provider) => (
            <Card key={provider.name} className="overflow-hidden transition-shadow hover:shadow-xl">
              <img src={provider.image} alt={provider.name} className="w-full h-56 object-cover" />
              <CardContent className="p-6 bg-white">
                <h3 className="text-xl font-bold">{provider.name}</h3>
                <p className="text-brand-blue font-semibold mt-1">{provider.expertise}</p>
                <div className="flex items-center mt-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < provider.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" className="bg-brand-blue hover:bg-brand-blue/90 text-white">View All</Button>
        </div>
      </div>
    </section>
  );
};

export default ServiceProviders;