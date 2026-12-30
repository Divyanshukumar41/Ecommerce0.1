export const authRedirect = (location, role) => {
    // 1. Check intended destination
    const from = location.state?.from;

    if (from) {
        return from;
    }
    // 2. Default role-based destination
    const roleRoutes = {
        Admin: "/admin/dashboard",
        Customer: "/",
        Seller: "/seller/dashboard",
        DeliveryPartner: "/delivery/dashboard",
    };

    return roleRoutes[role] || "/";
};