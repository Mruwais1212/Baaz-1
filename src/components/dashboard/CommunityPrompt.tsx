import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const CommunityPrompt = () => {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="font-bold text-lg">Your Community</h3>
          <Button variant="link" className="text-brand-blue">View all</Button>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <img src="/placeholder.svg" alt="Community" className="w-24 h-24 rounded-lg object-cover flex-shrink-0" />
          <div className="text-center sm:text-left">
            <h4 className="font-semibold">Join India's first Professional Communities</h4>
            <p className="text-sm text-gray-500 mt-1">28 Member</p>
            <Button size="sm" className="mt-2">Join</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CommunityPrompt;