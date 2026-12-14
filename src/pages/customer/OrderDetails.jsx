import { useCallback, useEffect, useState } from "react";
import {Link, useParams} from "react-router-dom";
import {ArrowLeft, Package, MapPin, CreditCard, Truck, RefreshCw,ShoppingBag,CalenderDays,CheckCircle2,Circle, Store} from "lucide-react";
import orderService from "../../services/orderService";
import ThemeToggle from "../../components/common/ThemeToggle";


function formateDate(value){
 if(!value) return "Not available";
 const date = new Date(value);
 if(Number.isNaN(date.getTime())) return "Not available";
 
 return new Intl.DateTimeFormat("en-KE", {
    dateStyle: "medium",
    timeStyle: "short",
     }).format(date);
}

function formatCurrency(value){
    const amount = Number(value);

    if (!Number.isFinite(amount)) return "Not available";
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency:"KES",
        maximumFractionDigits: 2
    }).format(amount);
}

const timelineSteps = [
    "Pending",
    "Confirmed",
    "Processing",
    "Shipped",
    "Out for delivery",
    "Delivered",
];

function TrackingTimeline({tracking}){
    const events = Array.isArray(tracking?.events) ? tracking.events : [];

    if(events.length === 0){
        return (
            <div className="py-6 text-center">
                <Truck size={32} className="mx-auto text-[var(--text-muted)] mb-3"/>
                <p className="font-medium text-[var(--text-main)]">
                   Tracking information unavailable
                </p>
                <p className="text-sm text-[var(--text-muted)] mt-2">Delivery updates will appear when tracking information is available</p>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            {events.map((event, index) => (
                <div key={event.id || `&{event.status}-${index}`} className="flex gap-4">
                    <div className="flex flex-col items-center">
                        <CheckCircle2 size={21} className="text-emerald-600"/>
                        {index !== events.length - 1 && (
                            <div className="w-0.5 h-10 bg-emerald-200 mt-1"/>
                        )}
                    </div>
                    <div className="pb-3">
                        <p className="font-semibold text-sm text-[var(--text-main)]">
                            {event.status || "Status update"}
                        </p>
                        {event.description && (
                            <p className="text-sm text-[var(--text-muted)] mt-1">
                                {event.description}
                            </p>
                        )}
                        <p className="text-xs text-[var(--text-muted)] mt-2">
                            {formateDate(event.createdAt)}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function OrderDetails(){
    const {orderId} = useParams();
    const [order, setOrder] = useState(null);
    const [tracking, setTracking] = useState(null);
    const [loading, setLoading] = useState(true);
    const [trackingLoading, setTrackingLoading] = useState(false);
    const [error, setError] = useState("");
    const fetchOrder = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const data = await orderService.getById(orderId);
            setOrder(data);

            try {
                setTrackingLoading(true);
                const trackingData = await orderService.getDeliveryTracking(orderId);
                setTracking(trackingData);
            } catch {
                setTracking(null);
            } finally{
                setTrackingLoading(false);
            }
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to retrieve this order."
            );
            setOrder(null);
        } finally{
            setLoading(false);
        }
    }, [orderId]);

    useEffect(() => {
        fetchOrder();
    }, [fetchOrder]);

    if (loading) {
        return (
            <div className="main-h-screen flex items-center justify-center bg-[var(--bg-main)]">
                <div className="text-center">
                    <RefreshCw size={32} className="mx-auto text-emerald-700 animate-spin"/>
                    <p className="mt-3 text-sm text-[var(--text-muted)]">
                        Loading order details...
                    </p>
                </div>
            </div>
        );
    }

    if(error || !order) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[var(--bg-main)] px-5">
                <div className="max-w-md text-center">
                    <Package size={42} className="mx-auto text-[var(--text-muted)] mb-4"/>
                    <h1 className="text-xl font-bold text-[var(--text-main)]">Unable to load order</h1>
                    <p className="text-sm text-[var(--text-muted)] mt-2">
                        {error || "This order could not be found."}
                    </p>
                    <button onClick={fetchOrder} className="mt-5 bg-emerald-700 text-white rounded-lg px-5 py-3">
                        Try again
                    </button>
                    <div>
                        <Link to="/customer/orders" className="inline-block mt-4 text-sm text-emerald-700 hover:underline">
                         Return to orders
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const vendorOrders = Array.isArray(order.vendorOrders) ? order.vendorOrders : [];
    const items = Array.isArray(order.item) ? order.items : [];
    const currentStatus = order.status || "Pending";
    const currentStep = timelineSteps.indexOf(currentStatus);
    const address = order.deliveryAddress;

    return (
        <div className="min-h-screen bg-[var(--bg-main)]">
            <header className="bg-[var(--bg-card)] border-b border-[var(--border-color)]">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-emerald-700 rounded-xl flex items-center justify-center text-white">
                        <ShoppingBag size={22}/>
                      </div>
                      <span className="text-xl font-bold">
                        <span className="text-emerald-700">Swift</span>
                        <span className="text-yellow-500">Bazaar</span>
                      </span>
                    </Link>
                    <ThemeToggle/>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
                    <div>
                        <Link to="/customer/orders" className="inline-flex items-center gap-2 text-sm text-emerald-700 mb-4 hover:underline">
                          <ArrowLeft size={16}/>
                          Back to orders
                        </Link>
                        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-main)]">
                            Order details
                        </h1>
                        <p className="text-sm text-[var(--text-muted)] mt-2">
                            Order #{order.orderNumber || order.id}
                        </p>
                    </div>
                    <button onClick={fetchOrder} className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[var(--border-color)] text-[var(--text-main)] hover:bg-[var(--bg-secondary)]">
                        <RefreshCw size={17}/>
                        Refresh
                    </button>
                </div>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                   <div className="flex flex-col sm:flex-row sm:justify-between gap-5">
                    <div>
                        <p className="text-xs text-[var(--text-muted)]">
                            ORDER STATUS
                        </p>
                        <h2 className="text-xl font-bold text-[var(--text-main)] mt-2">{currentStatus}</h2>
                        <p className="flex items-center gap-2 text-sm text-[var(--text-muted)] mt-3">
                            <CalenderDays size={16}/>
                            Placed {formateDate(order.createdAt)}
                        </p>
                    </div>
                    <div className="sm:text-right">
                        <p className="text-xs text-[var(--text-muted)]">
                            TOTAL ORDER VALUE
                        </p>
                        <p className="text-2xl font-bold text-emerald-700 mt-2">{formatCurrency(order.totalAmount)}</p>
                        <p className="text-sm text-[var(--text-muted)] mt-2">Payment: {order.paymentStatus || "Not available"}</p>
                    </div>
                   </div>
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                    <h2 className="font-bold text-lg text-[var(--text-main)] mb-6">Order progress</h2>
                    <div className="space-y-5">
                        {timelineSteps.map((step, index) => {
                            const completed = currentStep >= 0 && index <= currentStep;
                            const active = index === currentStep;
                            return (
                                <div key={step} className="flex items-center gap-4">
                                    {completed ? (
                                        <CheckCircle2 size={23} className="text-emerald-600"/>
                                    ) : (
                                        <Circle size={23} className="text-gray-400"/>
                                    )}
                                    <div>
                                        <p className={`text-sm font-semibold ${completed ? "text-emerald-700" : "text-[var(--text-muted)]"}`}>
                                            {step}
                                        </p>
                                        {active && (
                                            <p className="text-xs text-[var(--text-muted)] mt-1">Current order status</p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    {currentStatus === "cancelled" && (
                        <p className="mt-5 text-sm text-red-600">This order has beem cancelled</p>
                    )}
                    {currentStatus === "Refunded" && (
                        <p className="mt-5 text-sm text-red-600">This order has been refunded</p>
                    )}
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                    <h2 className="font-bold text-lg text-[var(--text-main)] mb-5">Delivery tracking</h2>

                    {trackingLoading ? (
                        <p className="text-sm text-[var(--text-muted)]">Loading delivery updates...</p>
                    ) : (
                        <TrackingTimeline tracking={tracking}/>
                    )}
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                    <h2 className="font-bold text-lg text-[var(--text-main)] mb-5">Vendor fulfilment</h2>

                    {vendorOrders.length === 0 ? (
                        <p className="text-sm text-[var(--text-muted)]">
                            Vendor fulfilment information is not available.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {vendorOrders.map((vendorOrder) => (
                                <div key={vendorOrder.id} className="border border-[var(--border-color)] rounded-lg p-4">
                                    <div className="flex flex-wrap justify-between gap-3">
                                        <div className="flex flex-wrap justify-between gap-3">
                                            <div className="flex items-center gap-3">
                                                <Store className="text-emerald-700" size={21}/>
                                                <div>
                                                    <p className="font-semibold text-[var(--text-main)]">{vendorOrder.vendorName || "Vendor"}</p>
                                                    <p className="text-xs text-[var(--text-muted)] mt-1">{vendorOrder.vendorNumber || venderOrder.id}</p>
                                                </div>
                                            </div>
                                            <span className="text-sm text-emerald-700 font-semibold">{vendorOrder.status || "Not available"}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                    <h2 className="font-bold text-lg text-[var(--text-main)] mb-5">Ordered products</h2>
                    {items.length === 0 ? (
                        <p className="text-sm text-[var(--text-muted)]">Product details are not available.</p>
                    ) : (
                        <div className="space-y-4">
                            {items.map((items, index) => (
                                <div key={item.id || index} className="flex justify-between gap-4 border-b border-[var(--border-color)] pb-4 last:border-0">
                                    <div>
                                        <p className="font-medium text-[var(--text-main)]">{item.productName || item.name || "Product"}</p>
                                        <p className="text-sm text-[var(--text-muted)] mt-1">Quantity: {item.quantity}</p>
                                    </div>
                                    <p className="font-semibold text-[var(--text-main)]">{formatCurrency(item.unitPrice * item.quantity)}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                    <h2 className="font-bold text-lg text-[var(--text-main)] mb-5">Delivery address</h2>
                    {address ? (
                        <div className="flex gap-3">
                            <MapPin className="text-emerald-700 shrink-0" size={22}/>
                            <div>
                                <p className="font-semibold text-[var(--text-main)] mt-1">
                                    {address.recipientName || "Recipient"}
                                </p>
                                <p className="text-sm text-[var(--text-muted)]">{address.addressLine1}</p>

                                {address.addressLine2 && (
                                    <p className="text-sm text-[var(--text-muted)]">{address.addressLine2}</p>
                                )}

                                <p className="text-sm text-[var(--text-muted)]">
                                    {[address.city, address.county].filter(Boolean).join(", ")}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-[var(--text-muted)]">
                            Delivery address information is unavailable.
                        </p>
                    )}
                </section>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <CreditCard className="text-emerald-700" size={22}/>
                        <h2 className="font-bold text-lg text-[var(--text-main)]">
                            Payment information
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <p className="text-xs text-[var(--text-muted)]">Payment method</p>
                            <p className="font-medium text-[var(--text-main)] mt-1">{order.paymentMethod || "Not available"}</p>
                        </div>
                        <div>
                            <p className="text-xs text-[var(--text-main)] mt-1">{order.paymentStatus || "Not available"}</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );


}