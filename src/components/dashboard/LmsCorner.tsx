import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const courses = [
  {
    title: "Online Course",
    price: 32,
    image: "/placeholder.svg",
  },
  {
    title: "English Classes",
    price: 0, // Free
    image: "/placeholder.svg",
  },
  {
    title: "Forex Trading",
    price: 96,
    image: "/placeholder.svg",
  },
];

const LmsCorner = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-lg">LMS Corner</CardTitle>
        <Button variant="link" className="text-brand-blue">View all</Button>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {courses.map((course, index) => (
          <Card key={index} className="overflow-hidden">
            <img src={course.image} alt={course.title} className="w-full h-32 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold truncate">{course.title}</h3>
              <div className="flex justify-between items-center mt-2">
                <p className="text-lg font-bold text-brand-blue">
                  {course.price > 0 ? `$${course.price}` : "Free"}
                </p>
                <Button size="sm">View</Button>
              </div>
            </div>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
};

export default LmsCorner;