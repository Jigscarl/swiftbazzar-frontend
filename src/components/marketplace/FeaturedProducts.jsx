import { useEffect, useState } from "react";
import { ArrowRight, PackageSearch, RefreshCcw } from "lucide-react";
import productService from "../../services/productService";
import ProductCard from "./ProductCard";

export default function FeaturedProducts(){
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadProducts = async () => {
        try{
            setLoading(true);
            setError("");

            const data = await productService.getFeaturedProducts();
            setProducts(Array.isArray(data) ? data : Array.isArray(data?.items) ? data.items : []);
        } catch (err){
            setError(err.message || "Unable to load featured products.");
        } finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    return (
        <section className="py-16 bg-gray-50 dark:bg-gray-950 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <p className="text-sm font-semibold tracking-wider text-emerald-600 dark:text-emerald-400">DISCOVER</p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2">Featured products</h2>
                    <p className="mt-2 text-gray-500 dark:text-gray-400">Discover products available form SwiftBazaar vendors</p>
                </div>
                {loading && (
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="animate-pulse rounded-2xl border border-gray-200 dark:border-gray-800 p-4">
                                <div className="aspect-square rounded-xl bg-gray-200 dark:bg-gray-800"/>
                                <div className="h-4 w-3/4 rounded bg-gray-200 dark:bg-gray-800 mt-4"/>
                                <div className="h-4 w-1/2 rounded bg-gray-200 dark:bg-gray-800 mt-3"/>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="rounded-2xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 p-6 text-center">
                        <p className="text-red-600 dark:text-red-400 font-medium">{error}</p>
                        <button onClick={loadProducts} className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800">
                            <RefreshCcw size={16}/>
                            Retry
                        </button>
                    </div>
                )}

                {!loading && !error && products.length === 0 && (
                    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-12 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-emerald-950 flex items-center justify-center mx-auto">
                            <PackageSearch size={30} className="text-emerald-700 dark:text-emerald-400"/>
                        </div>

                        <h3 className="mt-5 text-lg font-semibold text-gray-900 dark:text-white">No featured products yet</h3>
                        <p className="mt-2 text-gray-500 dark:text-gray-400 max-w-md mx-auto">Featured products will appear here once vendors beging listing products on SwiftBazaar</p>
                    </div>
                )}

                {!loading && !error && products.length > 0 && (
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} onAddToCart={(selectedProduct) => {
                                console.log("Add to cart:", selectedProduct);
                            }}/>
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}