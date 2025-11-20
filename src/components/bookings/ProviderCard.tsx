import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

export interface Provider {
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  price: number;
  image: string;
  initials: string;
  category: string;
}

interface ProviderCardProps {
  provider: Provider;
}

const ProviderCard = ({ provider }: ProviderCardProps) => {
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={provider.image} alt={provider.name} />
            <AvatarFallback>{provider.initials}</AvatarFallback>
          </Avatar>
          <div className="flex-grow">
            <h3 className="font-bold text-lg">{provider.name}</h3>
            <p className="text-sm text-brand-blue">{provider.specialty}</p>
            <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span>{provider.rating.toFixed(1)}</span>
              <span>({provider.reviews} reviews)</span>
            </div>
            <div className="mt-2 inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
              {provider.category.charAt(0).toUpperCase() + provider.category.slice(1)}
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-500">Starts from</p>
            <p className="font-bold text-xl text-brand-blue">${provider.price}/hr</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">View Profile</Button>
            <Button>Book Now</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProviderCard;