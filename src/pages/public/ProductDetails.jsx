import { useEffect, useState } from "react";
import {Link, useParams} from "react-router-dom"
import { ArrowLeft, Minus, Plus, ShoppingCart, Store, Package, RefreshCcw, Tag, } from "lucide-react";
import Navbar from "../../components/common/Navbar";
import productService from "../../services/productService";
import { useCart } from "../../context/CartContext";

export default function ProductDetails(){
    const {productId} = useParams();
    const {addToCart} = useCart();
    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(true);
    const [addedMessage, setAddedMessage] = useState("");

    const formatPrice = (value) => new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 2,
    }).format(value ?? 0);

    const loadProduct = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await productService.getProductById(productId);
            setProduct(data);

            const images = data.imageUrls ?? [];
            setSelectedImage(data.imageUrl || images[0] || "");
        } catch (err) {
            if (err.response?.status === 404){
                setError("This product could not be found.");
            } else {
                setError(
                    err.response?.data?.message || "Unable to load product details"
                );
            }
        } finally{
            setLoading(false);
        }
    };

    useEffect (() => {
        setProduct(null);
        setQuantity(1);
        setAddedMessage("");
        loadProduct();
    }, [productId]);

    const stockQuantity = product?.stockQuantity;
    const stockKnown = Number.isFinite(stockQuantity);
    const inStock = stockKnown && stockQuantity > 0;
    const handleQuantityChange = (nextQuantity) => {
        if (nextQuantity < 1) return;

        if (stockKnown && nextQuantity > stockQuantity) return;

        setQuantity(nextQuantity);
    };

    const handleAddToCart = () => {
        if (!product || !instock || quantity < 1) return;
        for (let i = 0; i < quantity; i++){
            addToCart(product);
        }
        setAddedMessage(`${quantity} item(s) added to your cart.`);
    };
    const images = product ? [...new set([product.imageUrl, ... (product.imageUrls ?? [])].filter(Boolean))] : [];

    return (
        <>
        <Navbar/>
        <main className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Link to="/" className="inline-flex items-center gap-2 text-sm text-[var(--text-muted)] hover:text-emerald-600 mb-6">
                <ArrowLeft size={16}/>
                Back to marketplace
                </Link>

                {loading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
                        <div className="aspect-square rounded-2xl bg-gray-200 dark:bg-gray-800"/>
                        <div className="space-y-4">
                            <div className="h-8 w-3/4 rounded bg-gray-200 dark:bg-gray-800"/>
                            <div className="h-5 w-1/2 rounded bg-gray-200 dark:bg-gray-800"/>
                            <div className="h-32 rounded bg-gray-200 dark:bg-gray-800"/>
                            <div className="h-12 rounded bg-gray-200 dark:bg-gray-800"/>
                        </div>
                    </div>
                )}
                {!loading && error && (
                    <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-10 text-center">
                        <Package size={42} className="mx-auto text-[var(--text-muted)] mb-4"/>
                        <h1 className="text-xl font-semibold">Product unavailable</h1>
                        <p className="text-[var(--text-muted)] mt-2">{error}</p>

                        <button type="button" onClick={loadProduct} className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white">
                            <RefreshCcw size={16}/>
                            Retry
                        </button>
                    </div>
                )}

                {!loading && !error && product && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                        <div>
                            <div className="aspect-square rounded-2xl overflow-hidden bg-[var(--bg-card)] border border-[var(--border-color)]">
                                {selectedImage ? (
                                    <img src="{selectedImage}" alt={product.name} className="w-full h-full object-contain"/>
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-[var(--text-muted)]">
                                        <Tag size={64}/>

                                    </div>
                                )}
                            </div>

                            {images.length > 1 && (
                                <div className="flex gap-3 mt-4 overflow-x-auto">
                                    {images.map((image, index) => (
                                        <button key={`${image}- ${index}`} type="button" onClick={() => setSelectedImage(image)} className={`w-20 h-20 shrink-0 rounded-xl overflow-hidden border-2
                                            ${selectedImage === image ? "border-emerald-600" : "border-[var(--border-color)]"}`} aria-label={`View product image ${index + 1}`}>
                                                <img src={image} alt="" className="w-full h-full object-cover"/>
                                            </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div >
                            {product.categoryName && (
                                <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                                    {product.categoryName}
                                </p>
                            )}
                            <h1 className="text-2xl sm:text-3xl font-bold mt-2">{product.name}</h1>

                            {product.vendorName && (
                                <div className="flex items-center gap-2 mt-4 text-[var(--text-muted)]">
                                    <Store size={18}/>
                                    <span>Sold by {product.vendorName}</span>
                                </div>
                            )}
                            <div className="mt-6">
                                <p className="text-3xl font-bold text-emerald-700 dark:text-emerald-400">
                                    {formatPrice(product.price)}
                                </p>

                                {product.previousPrice > product.price && (
                                    <p className="text-sm text-[var(--text-muted)] line-through mt-1">
                                        {formatPrice(product.previousPrice)}
                                    </p>
                                )}
                            </div>
                            <div className="mt-5">
                                {stockKnown ? (
                                    instock ? (
                                        <p className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                                            In stock - {stockQuantity} available
                                        </p>
                                    ) : (
                                        <p className="text-sm text-red-500 font-medium">Currently out of stock</p>
                                    )

                                ) : (
                                    <p className="text-sm text-[var(--text-muted)]">Availability not confirmed</p>
                                )}
                            </div>

                            <div className="border-t border-[var(--border-color)] mt-6 pt-6">
                                <h2 className="font-semibold text-lg mb-3">Product description</h2>
                                <p className="text-[var(--text-muted)] leading-7 whitespace-pre-line">
                                    {product.description || "No description privided."}
                                </p>
                            </div>
                            <div className="mt-7">
                                <p className="text-sm font-medium mb-3">Quantity</p>
                                <div className="inline-flex items-center border border-[var(--border-color)] rounded-xl overflow-hidden">
                                    <button type="button" onClick={() => handleQuantityChange(quantity - 1)} disabled={quantity <= 1} className="w-11 h-11 flex items-center justify-center hover:bg-[var(--bg-secondary)] disabled:opacity=40" aria-label="Decrease quantity">
                                     <Minus size={16}/>
                                    </button>
                                    <span className="w-12 text-center font-semibold">{quantity}</span>
                                    <button type="button" onClick={() => handleQuantityChange(quantity + 1)} disabled= {stockKnown && quantity >= stockQuantity} className="w-11 h-11 flex items-center justify-center hover:bg-[var(--bg-secondary)] disabled:opacity-40" aria-label="Increase quantity">
                                        <Plus size={16}/>
                                    </button>
                                </div>
                            </div>
                            <button type="button" onClick={handleAddToCart} disabled={!instock || !productId || product.price == null} className="w-full mt-6 flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold transition-colors">
                                <ShoppingCart size={19}/>
                                Add {quantity} to cart
                            </button>
                            {addedMessage && (
                                <p className="mt-3 text-sm text-emerald-600 dark:text-emerald-400 text-center">{addedMessage}</p>
                            )}
                            {product.vendorName && (
                                <div className="mt-6 p-4 rounded-xl bg-[var(--bg-secondary)]">
                                    <div className="flex items-center gap-3">
                                        <Store size={20} className="text-emerald-600"/>
                                        <div>
                                            <p className="font-medium">{product.vendorName}</p>
                                            <p className="text-xs text-[var(--text-muted)] mt-1">Marketplace seller</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </main>
        </>
    );
}
