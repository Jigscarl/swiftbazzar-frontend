import { useCallback, useEffect,useMemo,useState } from "react";
import {Link} from "react-router-dom";
import {ArrowLeft,Package,RefreshCw,Search,ShoppingBag,Eye,CalendarDays,Store} from "lucide-react";
import orderService from "../../services/orderService";
import ThemeToggle from "../../components/common/ThemeToggle";

const statusStyles = {
    Pending: "bg-yellow-100 text-yellow-800",
    Confirmed: "bg-blue-100 text-blue-800",
    Processing: "bg-indigo-100 text-indigo-800",
    Shipped: "bg-purple-100 text-purple-800",
    "Out for delivery": "bg-orange-100 text-orange-800",
    Delivered: "bg-emerald-100 text-emerald-800",
    Cancelled: "bg-red-100 text-red-800",
    Refunded: "bg=gray-100 text-gray-700",

};

function formatDate(value){
    if(!value) return "Date unavailable";
    const date = new Date(value);

    if(Number.isNaN(date.getTime())){
        return "Date unavailable";
    }
    return new Intl.DateTimeFormat("en-KE", {
        day: "numeric",
        month: "short",
        year: "numeric",
    }).format(date);
}

function formatCurrency(value){
    const amount = Number(value);
    if(!Number.isFinite(amount)) return "Amount unavailable";
    return new Intl.NumberFormat("en-KE", {
        style: "currency",
        currency: "KES",
        maximumFractionDigits: 2,
    }).format(amount);
}

function getStatusClass(status){
    return (
        statusStyles[status] || "bg-gray-100 text-gray-700"
    );
}

export default function OrderHistory(){
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    

    const fetchOrders = useCallback(async () => {
        try {
            setLoading(true);
            setError("");
            const response = await orderService.getMyOrders();
            const records = Array.isArray(response) ? response : response?.items;

            if(!Array.isArray(records)){
                throw new Error("The orders response has an unexpected format.");
            }
            setOrders(records);
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Unable to load your orders.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    const filteredOrders = useMemo(() => {
        return orders.filter((order) => {
            const orderStatus = order.status || "Pending";

            const matchesStatus = statusFilter === "All" || orderStatus.toLowerCase() === statusFilter.toLocaleLowerCase();
            const query = searchTerm.trim().toLowerCase();

            const matchesSearch = !query || String(order.orderNumber || order.id || "").toLowerCase().includes(query);
            return matchesStatus && matchesSearch;
        });
    }, [orders, statusFilter, searchTerm]);

    const orderStatuses = [
        "All",
        "Pending",
        "Confirmed",
        "Processing",
        "Shipped",
        "Out for delivery",
        "Delivered",
        "Cancelled"
    ];

    return (
        <div className="min-h-screen bg-[var(--bg-main)]">
            <header className="bg-[var(--bg-card)] border-b border-[var(--border-color)]">
                <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
                    <Link to="/customer/dashbord" className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-white">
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
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <Link to="/customer/dashbord" className="inline-flex items-center gap-2 text-sm text-emerald-700 hover:underline mb-4">
                          <ArrowLeft size={16}/>
                          Back to dashboard
                        </Link>
                        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-main)]">My Orders</h1>
                        <p className="text-sm text-[var(--text-muted)] mt-2">
                            View your purchases and check their fulfilment status
                        </p>
                    </div>
                    <button onClick={fetchOrders} disabled={loading} className="inline-flex items-center justify-center gap-2 border border-[var(--border-color)] rounded-lg px-4 py-3 text-sm font-medium text-[var(--text-main)] hover:bg-[var(--bg-secondary)] disabled:opacity-60">
                        <RefreshCw size={17} className={loading ? "animate-spin" : ""}/>
                    </button>
                </div>
                <section className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-5 mb-6">
                    <div className="relative mb-5">
                        <Search size={18} className="absolute left-3 top-1/2 - translate-y-1/2 text-gray-400"/>
                        <input type="search" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search by order number..." className="w-full rounded-lg border border-[var(--border-color)] bg-transparent py-3 pl-10 pr-4 text-[var(--text-main)] outline-none focus:border-emerald-600"/>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-1">
                        {orderStatuses.map((status) => (
                            <button key={status} onClick={() => setStatusFilter(status)} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                                statusFilter === status ? "bg-emerald-700 text-white" : "bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-emerald-700"
                            }`}>
                                {status}
                            </button>
                        ))}
                    </div>
                </section>

                {loading && (
                    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-12 text-center">
                        <RefreshCw size={30} className="mx-auto text-emerald-700 animate-spin"/>
                        <p className="mt-4 text-sm text-[var(--text-muted)]">Loading your orders...</p>
                    </div>
                )}

                {!loading && error && (
                    <div className="bg-[var(--bg-card)] border border-red-200 rounded-xl p-8 text-center">
                        <p className="font-semibold text-red-600">We couldn't load your orders.</p>
                        <p className="text-sm text-[var(--text-muted)] mt-2">{error}</p>
                        <button onClick={fetchOrders} className="mt-5 px-5 py-2.5 rounded-lg bg-emerald-700 text-white font-medium hover:bg-emerald-800">
                            Try again
                        </button>
                    </div>
                )}
                {!loading && !error && filteredOrders.length === 0 && (
                    <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-10 sm:p-14 text-center">
                        <div className="w-16 h-16 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center mx-auto">
                            <Package size={30} className="text-emerald-700"/>
                        </div>
                        <h2 className="text-lg font-bold text-[var(--text-main)] mt-5">
                            {orders.length === 0 ? "You haven't placed any orders yet" : "No matching orders"}
                        </h2>
                        <p className="text-sm text-[var(--text-muted)] mt-2">
                            {orders.length === 0 ? "Your purchase will appear here after you place your first order." : "Try changing your search or order status filter."}
                        </p>

                        {orders.length === 0 && (
                            <Link to="/" className="inline-flex items-center gap-2 mt-6 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-800">
                                Explore marketplace
                            </Link>
                        )}
                    </div>
                )}

                {!loading && !error && filteredOrders.length > 0 && (
                    <div className="space-y-4">
                        {filteredOrders.map((order) => {
                            const vendorOrders = Array.isArray(order.vendorOrders) ? order.vendorOrders : [];

                            return (
                                <article key={order.id} className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-5 sm:p-6">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                        <div>
                                          <p className="text-xs text-[var(--text-muted)]">Order number</p>
                                          <h2 className="font-bold text-[var(--text-main)] mt-1">{order.orderNumber || order.id}</h2>
                                          <p className="flex items-center gap-2 text-sm text-[var(--text-muted)] mt-2">
                                            <CalendarDays size={15}/>
                                            {formatDate(order.createdAt)}  
                                          </p>  
                                        </div>
                                        <div className="flex flex-wrap items-center gap-3">
                                            <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusClass(order.status)}`}>{order.status || "Status unavailable"}</span>
                                            <span className="text-lg font-bold text-[var(--text-main)]">{formatCurrency(order.totalAmount)}</span>
                                        </div>
                                    </div>
                                    <div className="border-t border-[var(--border-color)] my-5"/>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <p className="text-xs text-[var(--text-muted)]">Payment status</p>
                                            <p className="text-sm font-medium text-[var(--text-main)]">{order.paymentStatus || "Not available"}</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-[var(--text-muted)] mb-1">Vendor orders</p>
                                            <p className="flex items-center gap-2 text-sm font-medium text-[var(--text-main)]">
                                                <Store size={16}/>
                                                {vendorOrders.length || "Not available"}
                                            </p>
                                        </div>
                                    </div>
                                    {vendorOrders.length > 0 && (
                                        <div className="mt-5 bg-[var(--bg-secondary)] rounded-lg p-4">
                                            <p className="text-xs font-semibold text-[var(--text-muted)] mb-3">
                                                VENDOR FULFILMENT
                                            </p>
                                            <div className="space-y-3">
                                                {vendorOrders.map((vendorOrder) => (
                                                    <div key={vendorOrder.id} className="flex justify-between items-center gap-3 text-sm">
                                                        <span className="text-[var(--text-muted)]">{vendorOrder.status || "Status unavailable"}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    <div className="mt-5 flex justify-end">
                                        <Link to={`/customer/orders/${order.id}`} className="inline-flex items-center gap-2 rounded-lg border border-emerald-700 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
                                          <Eye size={17}/>
                                          View order
                                        </Link>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </main>
        </div>
    );
}