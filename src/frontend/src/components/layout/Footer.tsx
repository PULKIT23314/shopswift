export default function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  )}`;

  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="border-t border-gray-700 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-white">ShopSwift</span>
          <span>
            © {year} ShopSwift. Built with love using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              caffeine.ai
            </a>
          </span>
          <nav className="flex gap-4">
            <button
              type="button"
              onClick={() => console.warn("Privacy page not yet implemented")}
              className="hover:text-white transition-smooth"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => console.warn("Terms page not yet implemented")}
              className="hover:text-white transition-smooth"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => console.warn("Help page not yet implemented")}
              className="hover:text-white transition-smooth"
            >
              Help
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
