import {useState} from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard,Package,Warehouse,ShoppingBag,ChartNoAxesCombined,Store,Settings,Menu,X,Logout,ChevronsRight,ShoppingBasket } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ThemeToggle from "../components/common/ThemeToggle";

const navigation = [
    {
        name: "Overview",
        path: "/vendor/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Products",
        path: "/vendor/products",
        icon: Package,
    },
    {
        name: "Inventory",
        path: "/vendor/inventory",
        icon: Warehouse,
    },
    {
        name: "Orders",
        path: "/vendor/orders",
        icon: ShoppingBag,
    },
    {
        name: "Sales",
        path: "/vendor/sales",
        icon: ChartNoAxesCombined,
    },
    {
        name: "Store Profile",
        path: "/vendor/store",
        icon: Store,
    },
    {
        name: "Settings",
        path: "/vendor/settings",
        icon: Settings,
    },
];

export default function VendorLayout(){
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const {user, logout} = useAuth();
    const navigate = useNavigate();
    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login", {replace: true});
        } catch {
            navigate("/login", {replace: true});
        }
    };

    const displayName = 
    user?.fullName ||
    user?.name ||
    user?.email ||
    "Vendor account";

    const sidebarContent = (
        <div className="flex h-full flex-col">
            <div className="flex h-20 items-center justify-between border-b border-[var(--border-color)] px-6">
                <NavLink to="/" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
                    <ShoppingBasket size={23}/>
                  </div>
                  <span className="text-xl font-bold tracking-tight">
                    <span className="text-emerald-700 dark:text-emerald-400">Swift</span>
                    <span className="text-[var(--text-main)]">Bazaar</span>
                  </span>
                </NavLink>
                <button onClick={() => setSidebarOpen(false)} className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] lg:hidden" aria-label="Close sidebar">
                    <X size={21}/>
                </button>
            </div>
            <div className="border-b border-[var(--border-color)] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Vendor workspace</p>
                <div className="mt-3 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
                        {displayName.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[var(--text-main)]">{displayName}</p>
                        <p className="text-xs text-[var(--text-muted)]">Vendor account</p>
                    </div>
                </div>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-5">
                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">Workspace</p>
                {navigation.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink key={item.path} to={item.path} end onClick={() => setSidebarOpen(false)} className={({isActive}) => `flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${isActive ? "bg-emerald-700 text-white shadow-sm" : "text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-emerald-700 dark:hover:text-emerald-400"} `}>
                            <span className="flex items-center gap-3">
                                <Icon size={19}/>
                                {item.name}
                            </span>
                            <ChevronsRight size={16} className="opacity-60"/>
                        </NavLink>
                    )
                })}
            </nav>
            <div className="border-t border-[var(--border-color)] p-4">
                <div className="mb-3 flex items-center justify-between px-2">
                    <span className="text-sm text-[var(--text-muted)]">Appearance</span>
                    <ThemeToggle/>
                </div>
                <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950/30">
                  <Logout size={19}/>
                  Sign out
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-[var(--border-color)] bg-[var(--bg-card)] lg:block">
                {sidebarContent}
            </aside>
            {sidebarOpen && (
                <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)}/>
            )}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-[var(--border-color)] bg-[var(--bg-card)] transition-transform duration-300 lg:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
                {sidebarContent}
            </aside>

            <div className="min-h-screen lg:pl-72">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] lg:hidden" aria-label="Open sidebar">
                            <Menu size={22}/>
                        </button>
                        <div>
                            <p className="text-sm font-semibold">Vendor Workspace</p>
                            <p className="hidden text-xs text-[var(--text-muted)] sm:block">Manage your businesses on SwiftBazaar</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <NavLink to="/" className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] sm:flex">
                          Visit marketplace
                          <ChevronsRight size={16}/>
                        </NavLink>
                    </div>
                </header>
                <main className="p-4 sm:p-6 lg:p-8">
                    <Outlet/>
                </main>
            </div>
        </div>
    );
}