import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="w-9 h-9 rounded-lg bg-emerald-700 flex items-center justify-center text-white">
            <ShoppingBag size={20} />
          </span>
          <span className="font-bold text-emerald-700">
            Swift<span className="text-yellow-500">Bazaar</span>
          </span>
        </Link>
        <p className="text-sm text-[var(--text-muted)]">
          &copy; {new Date().getFullYear()} SwiftBazaar. Commerce made easy.
        </p>
      </div>
    </footer>
  );
}
