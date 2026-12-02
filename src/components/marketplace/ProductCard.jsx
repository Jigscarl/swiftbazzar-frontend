import {Heart, ShoppingCart,Star,Store,Tag} from "lucide-react";

export default function ProductCard({
    product, onAddToCart
}){
    const {id,name, price,imageUrl, categoryName, vendorName, averageRating,reviewCount,previousPrice} = product;
    const formatPrice = (value) => new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 0,
    }).format(value);

    const discount = previousPrice && previousPrice > price ? Math.round(((previousPrice-price)/ previousPrice) * 100) : null ;

    return (
        <article className="group bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
            <div className="relative aspect-square bg-gray-100 dark:bg-gray-800 overflow-hidden">
                {imageUrl ? (
                    <img src={imageUrl} alt={name} loading="lazy" className="w-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <Tag size={48}/>
                    </div>
                )}
                {discount && (
                    <span className="absolute top-3 left-3 bg-yellow-400 text-gray-900 text-xs font-bold px-3 py-1 rounded-full">-{discount}%</span>
                )}

                <button type="button" aria-label={`Add ${name} to favorites`} className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-gray-600 hover:text-red-500 flex items-center justify-center shadow-sm transitiob-colors">
                 <Heart size={18}/>
                </button>
            </div>

            <div className="p-4">
                {categoryName && (
                    <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">{categoryName}</p>
                )}

                <h3 className="font-semibold text-gray-900 dark:text-white mt-1 line-clamp-2 min-h-10">{name}</h3>
                {vendorName && (
                    <div className="flex items-center gap-1 mt-2 text-gray-500 dark:text-gray-400 text-xs">
                        <Store size={14}/>
                        <span className="truncate">{vendorName}</span>

                    </div>
                )}
                {averageRating != null && reviewCount > 0 && (
                    <div className="flex items-center gap-1 mt-3">
                        <Star size={14} className="fill-yellow-400 text-yellow-400"/>
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{Number(averageRating).toFixed(1)}</span>
                        <span className="text-xs text-gray-400">({reviewCount})</span>
                    </div>
                )}
                <div className="flex flex-wrap items-center gap-2 mt-3">
                    <span className="text-lg font-bold text-gray-900 dark:text-white">{formatPrice}</span>

                    {previousPrice > price && (
                        <span className="text-sm text-gray-400 line-through">{formatPrice(previousPrice)}</span>
                    )}
                </div>

                <button type="button" onClick={() => onAddToCart?.(product)} className="w-full mt-4 flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white py-2.5 rounded-xl text-sm font-semibold transition-colors">
                    <ShoppingCart size={17}/>
                    Add to cart
                </button>
            </div>
        </article>
    );
}