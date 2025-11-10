import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-gray-900 text-white">
      <div className="relative">
        <img
          src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1600&q=80"
          alt="Hero Image"
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
          <h1 className="text-5xl font-bold">Find Your Perfect Getaway</h1>
          <p className="mt-4 text-xl">Discover and book unique accommodations around the world.</p>
          <Link to="/listings" className="mt-8 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Explore Listings
          </Link>
        </div>
      </div>

      <div className="py-12 px-6">
        <h2 className="text-3xl font-bold text-center">Featured Destinations</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img
              src="https://media.istockphoto.com/id/1665716741/photo/aerial-view-of-paris-france-overlooking-the-famous-eiffel-tower-sunrise-in-the-background.jpg?b=1&s=612x612&w=0&k=20&c=SBFCqUTDOJcRnF793b6PX1KmvfWwLTwO3BRhCjjM8m4="
              alt="Paris"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold">Paris</h3>
              <p className="mt-2 text-gray-400">The city of love and lights.</p>
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=800&q=80"
              alt="Bali"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold">Bali</h3>
              <p className="mt-2 text-gray-400">A tropical paradise.</p>
            </div>
          </div>
          <div className="bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80"
              alt="Tokyo"
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold">Tokyo</h3>
              <p className="mt-2 text-gray-400">A vibrant and bustling metropolis.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 py-12 px-6">
        <h2 className="text-3xl font-bold text-center">How It Works</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-2xl font-bold">1. Search</h3>
            <p className="mt-2 text-gray-400">Find the perfect place to stay by searching our extensive list of properties.</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">2. Book</h3>
            <p className="mt-2 text-gray-400">Book your stay with just a few clicks and receive an instant confirmation.</p>
          </div>
          <div>
            <h3 className="text-2xl font-bold">3. Enjoy</h3>
            <p className="mt-2 text-gray-400">Enjoy your stay and create lasting memories.</p>
          </div>
        </div>
      </div>

      <div className="py-12 px-6">
        <h2 className="text-3xl font-bold text-center">What Our Guests Say</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800 rounded-lg shadow-lg p-6">
            <p className="text-gray-400">"A fantastic experience from start to finish. The apartment was beautiful and in a great location. I would highly recommend Mini Airbnb to anyone looking for a unique and memorable stay."</p>
            <p className="mt-4 font-bold">-the ceo</p>
          </div>
          <div className="bg-gray-800 rounded-lg shadow-lg p-6">
            <p className="text-gray-400">"I had a wonderful time staying in a cozy cabin in the mountains. The views were breathtaking and the cabin was equipped with everything I needed. I can't wait to book my next trip with Mini Airbnb."</p>
            <p className="mt-4 font-bold">- hoo</p>
          </div>
        </div>
      </div>
    </div>
  );
}