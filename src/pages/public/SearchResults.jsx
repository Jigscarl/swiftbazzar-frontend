import { useEffect, useState } from "react";
import {Link, useSearchParams} from "react-router-dom";
import { ArrowLeft, Search, RefreshCcw } from "lucide-react";
import Navbar from "../../components/common/Navbar";
import ProductCard from "../../components/marketplace/ProductCard";
import productService from "../../services/productService";

export default function SearchResults(){
    const [searchParams] = useSearchParams();
    const query = searchParams.get("q")?.trim() || "";
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchProducts = async () => {
        if(!query){
            setProducts([]);
            return;
        }

        try {
            setLoading(true);
            setError("");
            const data = await productService.getProducts({searchTerms: query});
            const results = Array.isArray(data) ? data : data.items ?? [];
            setProducts(results);
        } catch  (err){
            setError(err.response?.data?.message || "Failed to search products.");
        } finally {
            setLoading(false);
        }
    };

    useEffect (() => {
        searchProducts();
    }, [query]);

    return (
        <>
        <Navbar/>
        <main className="min-h-screen  bg-[var(--bg-main)] text-[var(--text-main)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-emerald-600 mb-6">
                <ArrowLeft size={16}/>
                Back to marketplace
                </Link>
                <div className="mb-8">
                    <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Marketplace search</p>
                    <h1 className="text-2xl sm:text-3xl font-bold mt-1">Search results</h1>
                    
                    {query && (
                        <p className="text-[var(--tex--muted)] mt-2">
                            Resulits for {" "}
                            <span className="font-semibold text-[var(--text-main)]">
                                "{query}"
                            </span>
                        </p>
                    )}
                </div>
                {loading && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                            <div key={item} className="h-80 rounded-2xl  bg-gray-200 dark:bg-gray-800 animate-pulse"/>

                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="p-8 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] text-center">
                        <p className="text-red-500 mb-4">{error}</p>
                        <button onClick={searchProducts} className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-4 py-2 rounded-xl">
                            <RefreshCcw size={16}/>
                            Retry search
                        </button>
                    </div>
                )}

                {!loading && !error && !query && (
                    <div className="p-10 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] text-center">
                        <Search size={40} className="mx-auto text-[var(--text-muted)] mb-4"/>
                        <h2 className="text-lg font-semibold">Enter a search term</h2>
                        <p className="text-[var(--text-muted)] mt-2">Use the search bar to find products in the marketplace</p>
                    </div>
                )}
                {!loading && !error && query && products.length === 0 && (
                    <div className="p-10 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] text-center">
                        <Search size={40} className="mx-auto text-[var(--text-muted)] mb-4"/>
                        <h2 className="text-lg font-semibold">No products found</h2>
                        <p className="text-[var(--text-muted)] mt-2">
                            Try a different search term or check your spelling
                        </p>
                    </div>
                )}
                {!loading && !error && products.length > 0 && (
                    <>
                    <p className="text-sm text-[var(--text-muted)] mb-4">
                        {products.length} {products.length === 1 ? "product" : "product"} found
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product}/>
                        ))}
                    </div>
                    </>
                )}
            </div>
        </main>
        </>
    );
}