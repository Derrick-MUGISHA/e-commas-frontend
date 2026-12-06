
import {
    LayoutDashboard,
    Package,
    ClipboardList,
    LayoutGrid,
    ReceiptText,
    Users
} from "lucide-react";

// Sidebar links shown in the dashboard, per role.
export const dashboardLinks = [
    {
        name: "Overview",
        icon: LayoutDashboard,
        link: "/dashboard",
        roles: ["SELLER", "ADMIN"]
    },
    {
        name: "Products",
        icon: Package,
        link: "/dashboard/products",
        roles: ["SELLER", "ADMIN"]
    },
    {
        name: "Shop orders",
        icon: ClipboardList,
        link: "/dashboard/shop-orders",
        roles: ["SELLER"]
    },
    {
        name: "All orders",
        icon: ReceiptText,
        link: "/dashboard/orders",
        roles: ["ADMIN"]
    },
    {
        name: "Categories",
        icon: LayoutGrid,
        link: "/dashboard/categories",
        roles: ["ADMIN"]
    },
    {
        name: "Users",
        icon: Users,
        link: "/dashboard/users",
        roles: ["ADMIN"]
    }
];

export const roles = [
    { value: "USER", label: "Customer" },
    { value: "SELLER", label: "Seller" },
    { value: "ADMIN", label: "Admin" }
];

export const imageViews = [
    "FRONT",
    "BACK",
    "LEFT",
    "RIGHT",
    "TOP",
    "BOTTOM",
    "DETAIL",
    "LIFESTYLE",
    "OTHER"
];
