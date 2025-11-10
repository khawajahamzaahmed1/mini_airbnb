import { Link } from "react-router-dom";

export default function ListingCard({ listing }) {
  return (
    <Link to={`/listing/${listing.id}`}>
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 cursor-pointer hover:scale-105 transform transition duration-300">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-48 object-cover rounded-lg mb-2"
        />
        <h2 className="text-xl font-bold">{listing.title}</h2>
        <p className="text-white/70">{listing.location}</p>
        <p className="mt-2 font-semibold">${listing.price} / night</p>
      </div>
    </Link>
  );
}
