import { Link } from "react-router-dom";
import {ArrowLeft , SoppingBag , Trash2 , Minus , Plus ,ShoppingCart,ShoppingBag,} from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function Cart(){
    const{items, removeFromCArt, updateQuantity, itemCount ,subtotal}= useCart();
    const formatPrice = (value) => new Intl.NumberFormat("en-KE",{
            style : "currency",
            currency : "KES",
            maximumFractionDigits : 2,
        }).format(value);
        
    return (
        <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="mb-8">
                    <Link to="/" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-emerald-600 dark:text-gray-400 mb-5 transition-colors">
                    <ArrowLeft size={16}/>
                    Continue shopping
                    </Link>
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div>
                            <h1 className="text-3xl font-bold">Shopping Cart</h1>
                            <p className="text-[var(--text-muted)] mt-2">Review your items before processing</p>
                        </div>
                        <span className="text-sm text-[var(--text-muted)]">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
                    </div>
                </div>
                {items.length === 0 ? (
                    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-10 md:p-16 text-center">
                        <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center mx-auto mb-5">
                            <ShoppingBag size={36} className="text-emerald-700 dark:text-emerald-400"/>
                        </div>
                        <h2 className="text-xl font-bold mb-2">Your cart is empty</h2>
                        <p className="text-[var(--text-muted)] max-w-md mx-auto mb-7">
                            You haven't added anything to your cart yet. Explore the marketplace and find something you need.
                       </p>
                       <Link to="/" className="inline flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold transition-colors">
                        <ShoppingCart size={18}/>
                        Explore marketplace
                       </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-4">
                            {items.map((item) => (
                                <article key={item.productId} className="flex flex-col sm:flex-row gap-4 p-4 sm:p-5 bg-[var(--bg-cord)] border border-[var(--border-color)] rounded-2xl">
                                    <div className="w-full sm:w-32 h-32 shrink-0 rounded-xl bg-gray-100 dark:bg-gray-800 overflow-hidden">
                                        {item.imageUrl ? (
                                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover"/>
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                <ShoppingBag size={32}/>
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                                        <div>
                                            <h3 className="font-semibold text-lg break-words">
                                                {item.name}
                                            </h3>
                                            {item.vendorName && (
                                                <p className="text-sm text-[var(--text-muted)] mt-1">Sold by {item.vendorName}</p>
                                            )}
                                            <p className="text-emerald-700 dark:text-emerald-400 font-bold mt-2">{formatPrice(item.price)}</p>
                                        </div>
                                        <div className="flex items-center justify-between flex-wrap gap-4 mt-4">
                                            <div className="flex items-center border border-[var(--border-color)] rounded-lg overflow-hidden">
                                                <button type="button" onClick={() =>updateQuantity(item.productId, item.quantity - 1)} aria-label={`Decrease ${item.name} quantity`} className="w-10 h-10 flex items-center justify-center hover:bg-[var(--bg-secondary)] transition-colors">
                                                    <Minus size={16}/>
                                                </button>
                                                <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                                                <button type="button" onClick={() => updateQuantity(item.productId, item.quantity + 1)} aria-label={`increase ${item.name} quantity`} className="w-10 h-10 flex items-center justify-center hover:bg-[var(--bg-secondary)] transition-colors">
                                                    <Plus size={16}/>
                                                </button>
                                            </div>
                                            <button type="button" onClick={() => removeFromCArt(item.productId)} className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition-colors">
                                                <Trash2 size={16}/>
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                    <div className="sm:text-right sm:min-w-28">
                                        <p className="font-bold">{formatPrice(item.price * item.quantity)}</p>
                                        <p className="text-xs text-[var(--text-muted)] mt-1">{item.quantity} * {formatPrice(item.price)}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <aside className="lg:col-span-1">
                            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 sticky top-6">
                                <h2 className="text-lg font-bold mb-5">Order Summary</h2>
                                <div className="space-y-4 text-sm">
                                    <div className="flex justify-between gap-3">
                                        <span className="text-[var(--text-muted)]">Items ({itemCount})</span>
                                        <span>{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <span className="text-[var(--text-muted)]">Delivery fee</span>
                                        <span className="text-[var(--text-muted)]">Calculated at checkout</span>
                                    </div>
                                    <div className="border-t border-[var(--border-color)] pt-4 flex justify-between items-center">
                                        <span className="font-semibold">Subtotal</span>
                                    </div>
                                </div>
                                <button type="button" disabled className="w-full mt-6 bg-emerald-700 text-white py-3 rounded-xl font-semibold opacity-60 cursor-not-allowed">
                                    Proceed to checkout
                                </button>
                                <p className="text-xs text-center text-[var(--text-muted)] mt-3">Checkout will be enabled when we build the order and delivery</p>
                                <Link to="/" className="block text-center text-sm text-emerald-700 dark:text-emerald-400 font-medium mt-5 hover:underline">Continue shopping</Link>
                            </div>
                        </aside>
                    </div>
                )}
            </div>
        </div>

    );
}