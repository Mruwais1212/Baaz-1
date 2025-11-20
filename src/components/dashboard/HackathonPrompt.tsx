import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy } from "lucide-react";

const HackathonPrompt = () => {
  return (
    <Card className="bg-blue-50 border-brand-blue border-dashed">
      <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center md:text-left">
          <Trophy className="h-12 w-12 text-brand-blue flex-shrink-0" />
          <div>
            <h3 className="font-bold text-lg">You haven't joined any hackathons yet</h3>
            <p className="text-gray-600">Gorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        <Button className="mt-4 md:mt-0 flex-shrink-0">View All</Button>
      </CardContent>
    </Card>
  );
};

export default HackathonPrompt;