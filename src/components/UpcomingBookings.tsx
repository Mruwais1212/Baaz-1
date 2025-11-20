import { Button } from "./ui/button";
import { CalendarX2 } from "lucide-react";

const UpcomingBookings = () => {
  return (
    <section className="bg-brand-blue text-white py-20 md:py-28">
      <div className="container mx-auto px-4 text-center">
        <CalendarX2 className="h-24 w-24 mx-auto mb-6" />
        <h2 className="text-3xl md:text-4xl font-bold font-work mb-4">
          No Upcoming Bookings
        </h2>
        <p className="text-white/80 mb-8">
          Plan your next Service provider Book
        </p>
        <Button variant="secondary" size="lg" className="bg-white text-brand-blue hover:bg-gray-200 font-bold">
          Book Now
        </Button>
      </div>
    </section>
  );
};

export default UpcomingBookings;