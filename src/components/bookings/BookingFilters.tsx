import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useEffect, useState } from "react";
import { defaultFilters, type BookingFiltersState } from "./bookingFiltersConfig";

interface BookingFiltersProps {
  filters: BookingFiltersState;
  onApplyFilters: (filters: BookingFiltersState) => void;
  onResetFilters: () => void;
}

const BookingFilters = ({ filters, onApplyFilters, onResetFilters }: BookingFiltersProps) => {
  const [localFilters, setLocalFilters] = useState<BookingFiltersState>(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleApply = () => {
    onApplyFilters(localFilters);
  };

  const handleReset = () => {
    setLocalFilters(defaultFilters);
    onResetFilters();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="search">Search by name</Label>
          <Input
            id="search"
            placeholder="e.g. Antonia Deane"
            value={localFilters.search}
            onChange={(event) => setLocalFilters((prev) => ({ ...prev, search: event.target.value }))}
          />
        </div>
        <div className="space-y-2">
          <Label>Category</Label>
          <Select
            value={localFilters.category}
            onValueChange={(value) => setLocalFilters((prev) => ({ ...prev, category: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Categories</SelectItem>
              <SelectItem value="tech">Tech</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="finance">Finance</SelectItem>
              <SelectItem value="legal">Legal</SelectItem>
              <SelectItem value="operations">Operations</SelectItem>
              <SelectItem value="product">Product</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Price Range ($/hr)</Label>
          <Slider
            value={localFilters.priceRange}
            min={0}
            max={500}
            step={10}
            onValueChange={(value) =>
              setLocalFilters((prev) => ({ ...prev, priceRange: [value[0], value[1]] as [number, number] }))
            }
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>${localFilters.priceRange[0]}</span>
            <span>${localFilters.priceRange[1]}</span>
          </div>
        </div>
        <div className="space-y-2">
          <Label>Rating</Label>
          <Select
            value={localFilters.rating ? localFilters.rating.toString() : ""}
            onValueChange={(value) =>
              setLocalFilters((prev) => ({ ...prev, rating: value ? Number(value) : 0 }))
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Any rating" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">Any rating</SelectItem>
              <SelectItem value="4">4 stars & up</SelectItem>
              <SelectItem value="3">3 stars & up</SelectItem>
              <SelectItem value="2">2 stars & up</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button className="w-full" onClick={handleApply}>
            Apply Filters
          </Button>
          <Button variant="outline" className="w-full" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default BookingFilters;