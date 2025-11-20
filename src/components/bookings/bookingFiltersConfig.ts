export type BookingFiltersState = {
  search: string;
  category: string;
  rating: number;
  priceRange: [number, number];
};

export const defaultFilters: BookingFiltersState = {
  search: "",
  category: "",
  rating: 0,
  priceRange: [0, 500],
};
