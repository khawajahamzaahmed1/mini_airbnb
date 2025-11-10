export default function About() {
  return (
    <div className="bg-gray-900 text-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center">About Mini Airbnb</h1>
        <p className="mt-4 text-lg text-center text-gray-400">
          Your go-to platform for finding unique and memorable stays.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold">Our Mission</h2>
            <p className="mt-4 text-gray-400">
              To connect travelers with a world of unique accommodations, from cozy apartments to luxurious villas. We believe that travel is about creating lasting memories, and we're here to help you find the perfect place to do just that.
            </p>
          </div>
          <div className="bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold">Our Story</h2>
            <p className="mt-4 text-gray-400">
              Founded in 2023, Mini Airbnb started as a small project by a group of passionate travelers. Today, we've grown into a global platform that helps thousands of people find their home away from home.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-3xl font-bold">Meet the Team</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <img
                src=""
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto"
              />
              <h3 className="mt-4 text-xl font-bold">M rahhab</h3>
              <p className="text-gray-400">CEO & Founder</p>
            </div>
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <img
                src=""
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto"
              />
              <h3 className="mt-4 text-xl font-bold">Hamza ahmed</h3>
              <p className="text-gray-400">Head of Operations</p>
            </div>
            <div className="bg-gray-800 rounded-lg shadow-lg p-6">
              <img
                src=""
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto"
              />
              <h3 className="mt-4 text-xl font-bold">Mukarram</h3>
              <p className="text-gray-400">Lead Developer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}