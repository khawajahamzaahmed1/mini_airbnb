
import { useState, useEffect } from "react";
import { useGetLisitngsQuery } from "../Store/api";
import ListingCard from "../components/ListingCard";
import Search from "../components/Search";

export default function Listings() {
  const { data: listings, error, isLoading } = useGetLisitngsQuery();
  const [filteredListings, setFilteredListings] = useState([]);

  useEffect(() => {
    if (listings) {
      setFilteredListings(listings);
    }
  }, [listings]);

  const handleSearch = (searchTerm) => {
    if (!listings) return;
    const filtered = listings.filter((listing) =>
      listing.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredListings(filtered);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error fetching listings.</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">Listings</h1>
      <div className="mb-6">
        <Search onSearch={handleSearch} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
