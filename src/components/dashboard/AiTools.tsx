import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Bot } from "lucide-react";

const tools = [
  {
    title: "AI-Driven Matching and Recommendations",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.",
    bgColor: "bg-blue-50",
  },
  {
    title: "AI Business Template Maker",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.",
    bgColor: "bg-yellow-50",
  },
  {
    title: "Feedback on Pitch Decks and Presentation",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus.",
    bgColor: "bg-blue-50",
  },
  {
    title: "Predictive Analytics and Reporting",
    description: "Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis.",
    bgColor: "bg-yellow-50",
  },
];

const AiTools = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">AI Tools</CardTitle>
        <Button variant="link" className="text-brand-blue">View all</Button>
      </CardHeader>
      <CardContent>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {tools.map((tool, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <div className={`p-6 rounded-lg h-full ${tool.bgColor}`}>
                    <div className="flex items-center gap-4 mb-3">
                      <div className="bg-white p-2 rounded-full">
                        <Bot className="h-6 w-6 text-brand-blue" />
                      </div>
                      <h3 className="font-semibold text-base">{tool.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600">{tool.description}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </CardContent>
    </Card>
  );
};

export default AiTools;