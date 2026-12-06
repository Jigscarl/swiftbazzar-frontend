import { useEffect, useState } from "react";
import {Link, useParams} from "react-router-dom";
import {ArrowLeft, PackageSearch, RefreshCw} from "lucide-react";
import Navbar from "../../components/common/Navbar";
import ProductCard from "../../components/marketplace/ProductCard";
import categoryService from "../../services/categoryService";
import productService from "../../services/productService";

export default function CategoryProduct(){
    const {id: categoryId} = useParams();
    const [category, setCategory] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const loadCategory = async() => {
        try {
            setLoading(true);
            setError("");
            const [categoryData, productData] = await Promise.all([categoryService.getById(categoryId), productService.getProducts({categoryId}),]);
            setCategory(categoryData);
            const productList = Array.isArray(productData) ? productData : productData.items ?? [];
            setProducts(productList);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to load category products."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCategory();
    }, [categoryId]);

    return (
        <>
        <Navbar/>
        <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-emerald-600 mb-6">
                <ArrowLeft size={16}/>
                Back to marketplace
                </Link>

                <div className="mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold">
                        {category?.name || "Category"}
                    </h1>

                    {category?.description && (
                        <p className="text-[var(--text-muted)] mt-3 max-w-2xl">
                            {category.description}
                        </p>
                    )}

                    {!loading && !error && (
                        <p className="text-sm text-[var(--text-muted)] mt-3">
                            {products.length} {products.length === 1 ? "product" : "products"}
                        </p>
                    )}
                </div>

                {loading && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) =>(
                            <div key={item} className="h-80 rounded-2xl bg-gray-200 dark:bg-gray-800 animate-pulse"/>
                        ))}
                    </div>
                )}

                {!loading && error && (
                    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-10 text-center">
                        <p className="text-red-500 mb-4">{error}</p>
                        <button onClick={loadCategory} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800">
                            <RefreshCw size={16}/>
                            Try again
                        </button>
                    </div>
                )}

                {!loading && !error && products.length === 0 && (
                    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-12 text-center">
                        <PackageSearch size={44} className="mx-auto text-[var(--text-muted)] mb-4"/>
                        <h2 className="text-xl font-semibold">
                            No products in this category yet
                        </h2>
                        <p className="text-[var(--text-muted)] mt-2">
                            Check back later as vendors add products to SwiftBazaar
                        </p>
                    </div>
                )}
                {!loading && !error && products.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product}/>
                        ))}
                    </div>
                )}
            </div>
        </main>
        </>
    )
}