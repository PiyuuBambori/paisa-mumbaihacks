"use client";

export default function Footer() {
  return (
    <footer className="w-full py-6 border-t border-white/10 mt-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* LEFT SIDE */}
        <div className="flex-1 flex justify-center md:justify-start">
          <h1 className="wallet-heading-font text-3xl tracking-wide text-white">
            PAISA
          </h1>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 flex flex-col md:items-end items-center text-sm wallet-body-font text-white/80 gap-1">
          <a href="/about" className="hover:text-white transition">About</a>
          <a href="mailto:contact@paisa.com" className="hover:text-white transition">contact@paisa.com</a>

          <div className="flex gap-3 mt-2">
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">Twitter</a>
            <a href="#" className="hover:text-white transition">LinkedIn</a>
          </div>

          <p className="text-white/50 mt-2 tracking-wide">
            © 2025 ROKO
          </p>
        </div>

      </div>
    </footer>
  );
}
