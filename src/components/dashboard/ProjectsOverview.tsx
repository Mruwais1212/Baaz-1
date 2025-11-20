import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const ProjectsOverview = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">All Projects</CardTitle>
        <Button variant="link" className="text-brand-blue">View all</Button>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg p-4">
          <h3 className="font-bold text-lg">A digital hub where businesses connect, collaborate, and grow</h3>
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 my-2">
            <span>Category: <span className="font-semibold text-black">Tech Category</span></span>
            <span>Budget: <span className="font-semibold text-black">$50</span></span>
          </div>
          <p className="text-sm text-gray-600 mb-4">
            Gorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <span className="text-sm font-semibold">Total Milestone 3 | Total Task 8</span>
            <div className="flex items-center gap-2 w-full sm:w-1/3">
              <Progress value={66} />
              <span className="text-sm font-semibold">66%</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProjectsOverview;