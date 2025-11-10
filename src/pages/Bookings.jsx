import { useSelector } from "react-redux";

export default function Bookings() {
  const bookings = useSelector((state) => state.bookings.bookings);

  if (bookings.length === 0)
    return <h1 className="p-6 text-2xl">No bookings yet</h1>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Bookings</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {bookings.map((listing) => (
          <div key={listing.id} className="bg-white/10 backdrop-blur-md rounded-xl p-4">
            <img
              src={listing.image}
              alt={listing.title}
              className="w-full h-48 object-cover rounded-lg mb-2"
            />
            <h2 className="text-xl font-bold">{listing.title}</h2>
            <p className="text-white/70">{listing.location}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
