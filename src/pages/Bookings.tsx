import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingFilters from "../components/bookings/BookingFilters";
import ProviderCard, { Provider } from "../components/bookings/ProviderCard";

// Mock data for providers
const mockProviders: Provider[] = [
  { name: "Antonia Deane", specialty: "Financial Consulting", rating: 4.9, reviews: 120, price: 250, image: "/placeholder.svg", initials: "AD" },
  { name: "John Smith", specialty: "Marketing Strategy", rating: 4.8, reviews: 95, price: 180, image: "/placeholder.svg", initials: "JS" },
  { name: "Maria Garcia", specialty: "Legal Advice", rating: 4.9, reviews: 210, price: 300, image: "/placeholder.svg", initials: "MG" },
  { name: "Chen Wei", specialty: "Software Development", rating: 4.7, reviews: 88, price: 220, image: "/placeholder.svg", initials: "CW" },
  { name: "Fatima Al-Fahim", specialty: "Human Resources", rating: 4.8, reviews: 150, price: 160, image: "/placeholder.svg", initials: "FA" },
  { name: "David Miller", specialty: "Product Management", rating: 4.6, reviews: 75, price: 200, image: "/placeholder.svg", initials: "DM" },
];

const BookingsPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold font-work text-brand-blue">Find Your Expert</h1>
          <p className="text-lg text-gray-600 mt-2">Connect with top-tier consultants and service providers.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <BookingFilters />
          </div>
          <div className="lg:col-span-3 space-y-6">
            {mockProviders.map(provider => (
              <ProviderCard key={provider.name} provider={provider} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingsPage;