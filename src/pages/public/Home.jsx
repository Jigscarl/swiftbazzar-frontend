import Categories from "../../components/marketplace/Categories";
import FeaturedProducts from "../../components/marketplace/FeaturedProducts";
import heroImage from "../../assets/hero.png";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="bg-[var(--bg-card)] border-b border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-sm font-semibold tracking-wider text-emerald-600 dark:text-emerald-400">
              SHOP LOCAL. SHOP SMART.
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-[var(--text-main)]">
              Everything you need, one marketplace.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-[var(--text-muted)]">
              Discover products from trusted vendors and get them delivered with SwiftBazaar.
            </p>
            <Link
              to="/search"
              className="mt-7 inline-flex items-center px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold"
            >
              Start shopping
            </Link>
          </div>
          <img src={heroImage} alt="Shopping marketplace" className="w-full max-h-[420px] object-contain" />
        </div>
      </section>
      <Categories />
      <FeaturedProducts />
    </>
  );
}
