import { useParams } from "react-router-dom";
import { useGetLisitngQuery } from "../Store/api";
import BookingForm from "../components/BookingForm";

export default function ListingDetails() {
  const { id } = useParams();
  const { data: listing, error, isLoading } = useGetLisitngQuery(id);

  if (isLoading) return <h1 className="p-6 text-2xl">Loading...</h1>;

  if (error) return <h1 className="p-6 text-2xl">Error loading listing.</h1>;

  if (!listing) return <h1 className="p-6 text-2xl">Listing not found</h1>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <img
        src={listing.image}
        alt={listing.title}
        className="w-full h-96 object-cover rounded-xl mb-6"
      />
      <h1 className="text-3xl font-bold">{listing.title}</h1>
      <p className="text-white/70">{listing.location}</p>
      <p className="mt-2 font-semibold">${listing.price} / night</p>
      <div className="mt-4 flex gap-4 text-white/80">
        <p>{listing.guests} Guests</p>
        <p>{listing.bedrooms} Bedrooms</p>
        <p>{listing.bathrooms} Bathrooms</p>
      </div>
      <BookingForm listingId={id} />
    </div>
  );
}
