

export function getRoleDashboard(role){
    const dashboards = {
        Customer: "/customer/dashboard",
        Vendor: "/vendor/dashboard",
        Rider: "/rider/dashboard",
        Admin: "/admin/dashboard",

    };

    return dashboards[role] || "/";
}