import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import DonorCard from "@/components/DonorCard";
import { mockDonors, bloodGroups } from "@/data/mockData";

const SearchDonors = () => {
  const [searchCity, setSearchCity] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("all");

  const filtered = useMemo(() => {
    return mockDonors.filter((d) => {
      const cityMatch = !searchCity || d.city.toLowerCase().includes(searchCity.toLowerCase());
      const groupMatch = selectedGroup === "all" || d.bloodGroup === selectedGroup;
      return cityMatch && groupMatch;
    });
  }, [searchCity, selectedGroup]);

  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-foreground">Find Blood Donors</h1>
        <p className="mt-2 text-muted-foreground">Search donors by blood group and location.</p>
      </div>

      <div className="mb-8 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by city..."
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedGroup} onValueChange={setSelectedGroup}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Blood Group" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Groups</SelectItem>
            {bloodGroups.map((bg) => (
              <SelectItem key={bg} value={bg}>{bg}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="mb-4 text-sm text-muted-foreground">{filtered.length} donor{filtered.length !== 1 ? "s" : ""} found</p>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((donor) => (
          <DonorCard key={donor.id} donor={donor} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-lg font-medium text-muted-foreground">No donors found matching your criteria.</p>
          <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search filters.</p>
        </div>
      )}
    </div>
  );
};

export default SearchDonors;
