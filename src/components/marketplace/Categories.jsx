import {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import { ArrowRight, Layers3,RefreshCcw } from "lucide-react";
import categoryService from "../../services/categoryService";

export default function Categories(){
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const loadCategories = async () => {
        try{
            setLoading(true);
            setError("");
            const data = await categoryService.getAll();
            setCategories(Array.isArray(data) ? data : data.items ?? []);
        }
        catch (err) {
            setError(err.response?.data?.message || "Unable to load categories.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    return (
        <section className="py-14">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between gap-4 mb-8">
                    <div>
                        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Expolre SwiftBazaar</p>
                        <h2 className="text-2xl sm:text-3xl font-bold mt-1">Shop by category</h2>
                        <p className="text-[var(--text-muted)] mt-2">
                            Find products across different categories.
                        </p>
                    </div>
                </div>
                {loading && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="h-44 rounded-2xl bg-gray-200 dark:bg-gray-800 animate-pulse"/>
                        ))}
                    </div>
                )}
                {loading && error && (
                    <div className="border border-[var(--border-color)] bg-[var(--bg-card)] rounded-2xl p-8 text-center">
                        <p className="text-red-500 mb-4">{error}</p>
                        <button onClick={loadCategories} className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800">
                            <RefreshCcw size={16}/>
                            Retry
                        </button>
                    </div>
                )}
                {!loading && !error && categories.length === 0 && (
                    <div className="border border-[var(--border-color)] bg-[var(--bg-card)] rounded-2xl p-8 text-center">
                        <Layers3 size={36} className="mx-auto text-[var(--text-muted)] mb-3"/>
                        <h3 className="font-semibold">No categories available</h3>
                        <p className="text-[var(--text-muted)] text-sm mt-2">Categories will appear here when they become available</p>
                    </div>
                )}

                {!loading && !error && categories.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                        {categories.map((category) => (
                            <Link key={category.id} to={`/categories/${category.id}`} className="group relative min-h-44 overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] hover:shadow-lg transition-all">
                                {category.imageUrl ? (
                                    <img src={category.imageUrl} alt={category.name} loading="lazy" className="absolute inset-0 w-full h-full  object-cover group-hover:scale-105 transition-transform duration-500"/>
                                ) : (
                                    <div className="absolute inset-0 bg-[var(--bg-secondary)] flex items-center justify-center">
                                        <Layers3 size={42} className="text-emerald-600 dark:text-emerald-400"/>
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 t0-transparent"/>
                                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                                    <h3 className="font-bold text-lg line-clamp-2">{category.name}</h3>
                                    {category.description && (
                                        <p className="text-xs text-white/80 mt-1 line-clamp-2">{category.description}</p>
                                    )}
                                    <div className="flex items-center gap-1 text-xs text-yellow-300 font-semibold mt-3 group-hover:gap-2 transition-all">
                                        Explore category
                                        <ArrowRight size={14}/>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}