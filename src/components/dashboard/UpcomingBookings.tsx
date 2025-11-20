import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Link } from "react-router-dom";

const bookings = [
  {
    name: "Antonia Deane",
    date: "28 June 2024, 9:00",
    price: 800,
    image: "/placeholder.svg",
    initials: "AD",
  },
];

const UpcomingBookings = () => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg">Upcoming Bookings</CardTitle>
        <Button asChild variant="link" className="text-brand-blue">
          <Link to="/bookings">View all</Link>
        </Button>
      </CardHeader>
      <CardContent>
        {bookings.map((booking, index) => (
          <div key={index} className="border p-4 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src={booking.image} alt={booking.name} />
                <AvatarFallback>{booking.initials}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold">{booking.name}</p>
                <p className="text-sm text-gray-500">{booking.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-lg">${booking.price}</p>
              <Button variant="outline" size="sm" className="mt-1">
                Edition
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default UpcomingBookings;