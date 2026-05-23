"use client";

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] flex items-center justify-center font-bold text-white text-lg">
                Q
              </div>
              <div>
                <div className="font-bold text-white">QAS International</div>
                <div className="text-[10px] text-gray-500 tracking-wider">
                  VETERINARY PHARMA
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Empowering Livestock & Poultry Health Through Science,
              Partnership, and Precision since 2008.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-gray-500">
              <p>Phone: +92 55 4284177-88</p>
              <p>Email: info@qasint.com</p>
              <p>Web: www.qasint.com</p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">
              Quick Links
            </h4>
            <div className="space-y-2">
              {["Products", "Categories", "About Us", "Admin Panel"].map(
                (link) => (
                  <a
                    key={link}
                    href={link === "Admin Panel" ? "/admin" : "#products"}
                    className="block text-sm text-gray-500 hover:text-[var(--neon-blue)] transition-colors"
                  >
                    {link}
                  </a>
                )
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 text-center">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} QAS International. All rights
            reserved. Powered by AI.
          </p>
        </div>
      </div>
    </footer>
  );
}
