import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingFilters from "../components/bookings/BookingFilters";
import ProviderCard, { Provider } from "../components/bookings/ProviderCard";
import { defaultFilters, type BookingFiltersState } from "../components/bookings/bookingFiltersConfig";

// Mock data for providers
const mockProviders: Provider[] = [
  {
    name: "Antonia Deane",
    specialty: "Financial Consulting",
    rating: 4.9,
    reviews: 120,
    price: 250,
    image: "/placeholder.svg",
    initials: "AD",
    category: "finance",
  },
  {
    name: "John Smith",
    specialty: "Marketing Strategy",
    rating: 4.8,
    reviews: 95,
    price: 180,
    image: "/placeholder.svg",
    initials: "JS",
    category: "marketing",
  },
  {
    name: "Maria Garcia",
    specialty: "Legal Advice",
    rating: 4.9,
    reviews: 210,
    price: 300,
    image: "/placeholder.svg",
    initials: "MG",
    category: "legal",
  },
  {
    name: "Chen Wei",
    specialty: "Software Development",
    rating: 4.7,
    reviews: 88,
    price: 220,
    image: "/placeholder.svg",
    initials: "CW",
    category: "tech",
  },
  {
    name: "Fatima Al-Fahim",
    specialty: "Human Resources",
    rating: 4.8,
    reviews: 150,
    price: 160,
    image: "/placeholder.svg",
    initials: "FA",
    category: "operations",
  },
  {
    name: "David Miller",
    specialty: "Product Management",
    rating: 4.6,
    reviews: 75,
    price: 200,
    image: "/placeholder.svg",
    initials: "DM",
    category: "product",
  },
];


const BookingsPage = () => {
  const [filters, setFilters] = useState<BookingFiltersState>(defaultFilters);

  const applyFilters = (updatedFilters: BookingFiltersState) => {
    setFilters(updatedFilters);
  };

  const resetFilters = () => {
    setFilters(defaultFilters);
  };

  const filteredProviders = useMemo(() => {
    return mockProviders.filter((provider) => {
      const matchesSearch =
        provider.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        provider.specialty.toLowerCase().includes(filters.search.toLowerCase());

      const matchesCategory = !filters.category || provider.category === filters.category;
      const matchesRating = filters.rating === 0 || provider.rating >= filters.rating;
      const matchesPrice =
        provider.price >= filters.priceRange[0] && provider.price <= filters.priceRange[1];

      return matchesSearch && matchesCategory && matchesRating && matchesPrice;
    });
  }, [filters]);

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
            <BookingFilters filters={filters} onApplyFilters={applyFilters} onResetFilters={resetFilters} />
          </div>
          <div className="lg:col-span-3 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-200 bg-white px-4 py-3 shadow-sm">
              <div className="space-y-1">
                <p className="text-sm font-semibold text-brand-blue">{filteredProviders.length} providers found</p>
                <p className="text-sm text-gray-600">Adjust filters to refine your search.</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {filters.search && (
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
                    Search: {filters.search}
                  </span>
                )}
                {filters.category && (
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
                    Category: {filters.category.charAt(0).toUpperCase() + filters.category.slice(1)}
                  </span>
                )}
                {filters.rating > 0 && (
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
                    Rating: {filters.rating}+
                  </span>
                )}
                {(filters.priceRange[0] !== defaultFilters.priceRange[0] ||
                  filters.priceRange[1] !== defaultFilters.priceRange[1]) && (
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-brand-blue">
                    ${filters.priceRange[0]} - ${filters.priceRange[1]}
                  </span>
                )}
                {(filters.search || filters.category || filters.rating ||
                  filters.priceRange[0] !== defaultFilters.priceRange[0] ||
                  filters.priceRange[1] !== defaultFilters.priceRange[1]) && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="rounded-full border border-brand-blue px-3 py-1 text-xs font-semibold text-brand-blue transition hover:bg-brand-blue hover:text-white"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>
            {filteredProviders.length === 0 ? (
              <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center">
                <p className="text-lg font-semibold text-brand-blue">No providers match your filters yet.</p>
                <p className="text-gray-600 mt-2">Try adjusting your search or expanding the price range.</p>
              </div>
            ) : (
              filteredProviders.map((provider) => (
                <ProviderCard key={provider.name} provider={provider} />
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingsPage;