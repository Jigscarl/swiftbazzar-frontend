import {useState} from "react";
import {Link} from "react-router-dom";
import {LayoutDashboard, ShoppingBag, MapPin, UserRound, Settings, LogOut, Menu, X, Package, ArrowRight,ShoppingCart,} from "lucide-react";
import {useAuth} from "../../context/AuthContext";
import ThemeToggle from "../../components/common/ThemeToggle";

export default function CustomerDashboard(){
    const {user, logout} = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const navigation = [
        {
            name: "Overview",
            icon: LayoutDashboard,
            href: "#overview",
        
        },
        {
            name: "My Orders",
            icon: Package,
            href: "#orders",
        },
        {
            name: "My Address",
            icon: MapPin,
            href: "#address",
        },
        {
            name: "My Profile",
            icon: UserRound,
            href: "profile",
        },
        {
            name: "Settings",
            icon: Settings,
            href: "#settings",
        }
    ];

    const handleLogout = async () =>{
        try{
            setLoggingOut(true);
            await logout();
            window.location.assign("/login");
        } catch {
            setLoggingOut(false);
        }
    };

    const displayName =[ user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.fullName || "customer";
    return (
        <div className="min-h-screen bg-[var(--bg-main)]">
            {sidebarOpen && (
            <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)}/>
            )}

            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-[var(--bg-card)] border-r border-[var(--border-color)] flex flex-col transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
                <div className="h-20 flex items-center justify-between px-6 border-b border-[var(--border-color)]">
                    <Link to="/" className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-emerald-700 flex items-center justify-center text-white">
                        <ShoppingCart size={22}/>
                      </div>
                      <span className="text-xl font-bold">
                        <span className="text-emerald-700">Swift </span>
                        <span className="text-yellow-500">Bazzar</span>
                      </span>
                    </Link>
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-[var(--text-muted)]" aria-label="Close sidebar">
                        <X size={22}/>
                    </button>
                </div>

                <div className="p-5 border-b border-[var(--border-color)]">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                            {displayName.charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <p className="font-semibold text-[var(--text-main)] truncate">
                                {displayName}
                            </p>
                            <p className="text-xs text-[var(--text-muted)] truncate">
                                {user?.email || "Customer account"}
                            </p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[var(--text-muted)] px-3 mb-3">
                        Customer menu
                    </p>

                    {navigation.map((item, index) => {
                        const Icon = item.icon;
                        
                        return (
                            <a key={item.name} href={item.href} onClick={() => setSidebarOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${index === 0 ? "bg-emerald-700 text-white" : "text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-emerald-700"}`}>
                                <Icon size={19}/>
                                {item.name}
                            </a>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-[var(--border-color)]">
                    <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm text-[var(--text-muted)] hover:text-emerald-700">
                      <ShoppingBag size={19}/>
                      Continue shopping
                    </Link>
                    <button onClick={handleLogout} disabled={loggingOut} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-sm text-red-600 hover:bg-red-50 rounded-lg disabled:opacity-60">
                        <LogOut size={18}/>
                        {loggingOut ? "Signing out..." : "sign out"}
                    </button>

                </div>
            </aside>

            <main className="lg:ml-72 min-h-screen">
                <header className="h-20 bg-[var(--bg-card)] border-b border-[var(--border-color)] px-5 sm:px-8 flex items-center justify-between sticky top-0 z-30">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-[var(--text-main)]" aria-label="open sidebar">
                            <Menu size={24}/>
                        </button>
                        <div>
                            <h1 className="font-bold text-lg text-[var(--text-main)]">
                                Customer Dashboard
                            </h1>
                            <p className="text-xs text-[var(--text-muted)] hidden sm:block">
                                Manage your SwiftBazaar account
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <ThemeToggle/>

                        <Link to="/cart" className="w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-main)] hover:bg-[var(--bg-secondary)]" aria-label="Shopping cart">
                          <ShoppingCart size={20}/>
                        </Link>
                    </div>
                </header>

                <div className="p-5 sm:p-8 max-w-7xl mx-auto">
                    <section id="overview" className="mb-8">
                        <div className="rounded-2xl bg-emerald-800 text-white p-6 sm:p-8 relative overflow-hidden">
                            <div className="relative z-10 max-w-xl">
                                <p className="text-emerald-100 text-sm mb-2">
                                    Your account overview
                                </p>
                                <h2 className="text-2xl sm:text-3xl font-bold">
                                    Welcome back, {displayName} 
                                </h2>
                                <p className="text-emerald-100 mt-3 text-sm loading-6">
                                    Manage your orders, update your account and discover products from businesses around you.
                                </p>
                                <Link to="/" className="inline-flex items-center gap-2 mt-6 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-semibold px-5 py-3 rounded-lg transition">
                                  Explore marketplace
                                  <ArrowRight size={18}/>
                                </Link>
                            </div>
                            <ShoppingBag size={189} className="absolute -right-8 -bottom-12 text-white/10"/>
                        </div>
                    </section>
                    <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-5">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                                    <Package size={20}/>
                                </div>
                                <h3 className="font-semibold text-[var(--text-main)]">
                                    My Orders
                                </h3>
                            </div>
                            <p className="text-sm text-[var(--text-muted)]">
                                Your order history and delivery updates will appear here
                            </p>
                            <a href="#orders" className="inline-flex items-center gap-2 mt-4 text-sm text-emerald-700 font-semibold">
                                View orders <ArrowRight size={16}/>
                            </a>
                        </div>
                        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-5">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-lg bg-yellow-100 text-yellow-700 flex items-center justify-center">
                                    <MapPin size={20}/>
                                </div>
                                <h3 className="font-semibold text-[var(--text-main)]">Delivery Address</h3>
                            </div>
                            <p className="text-sm text-[var(--text-muted)]">
                                Manage your delivery locations and saved addresses
                            </p>
                            <a href="#addresses" className="inline-flex items-center gap-2 mt-4 text-sm text-emerald-700 font-semibold">
                                Manage addresses <ArrowRight size={16}/>
                            </a>
                        </div>
                    </section>
                    <section id="orders" className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                        <div className="flex items-center justify-between mb-5">
                            <h3 className="font-bold text-lg text-[var(--text-main)]">
                                Recent Orders
                            </h3>
                        </div>
                        <div className="py-10 text-center">
                            <Package size={40} className="mx-auto text-[var(--text-muted)] mb-3"/>
                            <h4 className="font-semibold text-[var(--text-main)]">No order history available</h4>
                            <p className="text-sm text-[var(--text-muted)] mt-2">Your purchases will appear here once you place an order</p>
                            <Link to="/" className="inline-block mt-5 text-sm font-semibold text-emerald-700 hover:underline">
                              Start shopping
                            </Link>
                        </div>
                    </section>
                    <section id="addresses" className="bg=[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                        <h3 className="font-bold text-lg text-[var(--text-main)] mb-4">Saved Addresses</h3>
                        <div className="py-8 text-center">
                            <MapPin size={36} className="mx-auto text-[var(--text-muted)] mb-3"/>
                            <p className="font-medium text-[var(--text-main)]">
                                No saved addresses yet
                            </p>
                            <p className="text-sm text-[var(--text-muted)] mt-2">
                                Your saved delivery addresses will appear here.
                            </p>
                        </div>
                    </section>
                    <section id="profile" className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 mb-6">
                        <h3 className="font-bold text-lg text-[var(--text-main)] mb-5">Account information</h3>
                        <div className="grid grid-cols sm:grid-cols-2 gap-5">
                            <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Full name</p>
                                <p className="font-medium text-[var(--text-main)]">{displayName}</p>
                            </div>
                            <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Email address</p>
                                <p className="font-medium text-[var(--text-main)] break-all">{user?.email || "Not available"}</p>
                            </div>
                            <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">
                                    Account role
                                </p>
                                <p className="font-medium text-[var(--text-main)]">{user?.role || "Customer"}</p>
                            </div>
                            <div>
                                <p className="text-xs text-[var(--text-muted)] mb-1">Phone number</p>
                                <p className="font-medium text-[var(--text-main)]">{user?.phoneNumber || "Not provided"}</p>
                            </div>
                        </div>
                    </section>
                    <section id="settings" className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6">
                        <section id="settings" className="bg-[var(--border-color)] rounded-xl p-6">
                            <h3 className="font-bold text-lg text=[var(--text-main)]">Account Settings</h3>
                            <p className="text-sm text-[var(--text-muted)] mt-2">
                                Account preferences and security settings will be available here.
                            </p>
                        </section>
                        <footer className="text-center text-xs text-[var(--text-muted)] mt-10">
                            SwiftBazaar. Commerce made closer and easier.
                        </footer>
                    </section>
                </div>
            </main>
            
        </div>
    );
}