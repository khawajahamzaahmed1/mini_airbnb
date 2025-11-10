export default function Footer() {
  return (
    <footer className="border-t border-white/20 py-4 text-center bg-white/10 backdrop-blur-md">
      <p className="text-white/70">
        © {new Date().getFullYear()} miniAirbnb — All Rights Reserved
      </p>
    </footer>
  );
}
