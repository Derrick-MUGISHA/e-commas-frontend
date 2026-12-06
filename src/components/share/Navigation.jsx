
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    ShoppingCart,
    Menu,
    X,
    Search,
    Heart,
    CircleUserRound,
    LogIn,
    UserPlus,
    LayoutDashboard
} from "lucide-react";

import Logo from "../Logo";

export default function Navigation({
    menuItems = [],
    isAuthenticated = false,
    showDashboard = false,
    cartCount = 0,
    wishlistCount = 0
}) {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const getLinkClass = ({ isActive }) => `
        flex items-center gap-2 rounded-xl px-4 py-3
        text-sm font-medium transition-all duration-300
        ${
            isActive
                ? "bg-green-400/20 text-green-800 shadow-inner border border-green-300/50"
                : "text-emerald-900 border border-transparent hover:bg-green-100/70 hover:text-green-600"
        }
    `;

    const iconButtonClass = `
        relative flex h-11 w-11 shrink-0
        items-center justify-center rounded-xl
        border border-green-200/60
        bg-white/60 text-emerald-800
        backdrop-blur-xl
        transition-all duration-300
        hover:bg-green-100/80
        hover:shadow-md hover:shadow-green-500/10
    `;

    const primaryButtonClass = `
        flex items-center justify-center gap-2
        rounded-xl border border-white/60
        bg-linear-to-br from-green-400 to-emerald-600
        px-4 py-3 text-sm font-semibold text-white
        shadow-md shadow-green-500/25
        transition-all duration-300
        hover:shadow-lg hover:shadow-green-500/40
    `;

    const secondaryButtonClass = `
        flex items-center justify-center gap-2
        rounded-xl border border-green-300/60
        bg-green-50/60 px-4 py-3
        text-sm font-semibold text-emerald-800
        backdrop-blur-xl transition-all duration-300
        hover:bg-green-100
    `;

    return (
        <header className="sticky top-0 z-50 w-full px-3 py-3">

            <nav className="
                mx-auto max-w-7xl
                rounded-2xl border border-green-200/60
                bg-white/70 backdrop-blur-2xl
                shadow-lg shadow-green-900/5
            ">

                {/* Main Navigation Header */}
                <div className="
                    flex items-center justify-between
                    gap-3 px-4 py-4 md:px-6
                ">

                    <Logo />

                    {/* Navigation Actions */}
                    <div className="flex items-center gap-2 md:gap-3">

                        {/* Search */}
                        <NavLink
                            to="/search"
                            aria-label="Search products"
                            className={`${iconButtonClass} hidden sm:flex`}
                        >
                            <Search size={21} />
                        </NavLink>

                        {/* Wishlist */}
                        <NavLink
                            to="/wishlist"
                            aria-label={`Wishlist, ${wishlistCount} items`}
                            className={`${iconButtonClass} hidden sm:flex`}
                        >
                            <Heart size={21} />

                            {wishlistCount > 0 && (
                                <span className="
                                    absolute -right-1 -top-1
                                    flex h-5 min-w-5 items-center
                                    justify-center rounded-full
                                    bg-emerald-600 px-1
                                    text-[10px] font-bold text-white
                                    ring-2 ring-white
                                ">
                                    {wishlistCount}
                                </span>
                            )}
                        </NavLink>

                        {/* Shopping Cart */}
                        <NavLink
                            to="/cart"
                            aria-label={`Shopping cart, ${cartCount} items`}
                            className={iconButtonClass}
                        >
                            <ShoppingCart size={21} />

                            {cartCount > 0 && (
                                <span className="
                                    absolute -right-1 -top-1
                                    flex h-5 min-w-5 items-center
                                    justify-center rounded-full
                                    bg-emerald-600 px-1
                                    text-[10px] font-bold text-white
                                    ring-2 ring-white
                                ">
                                    {cartCount}
                                </span>
                            )}
                        </NavLink>

                        {/* Desktop Authentication */}
                        <div className="
                            hidden items-center gap-2
                            border-l border-green-200/60
                            pl-3 lg:flex
                        ">

                            {isAuthenticated ? (
                                <>
                                    {showDashboard && (
                                        <NavLink
                                            to="/dashboard"
                                            className={secondaryButtonClass}
                                        >
                                            <LayoutDashboard size={19} />
                                            Dashboard
                                        </NavLink>
                                    )}

                                    <NavLink
                                        to="/profile"
                                        className={secondaryButtonClass}
                                    >
                                        <CircleUserRound size={19} />
                                        My Account
                                    </NavLink>
                                </>
                            ) : (
                                <>
                                    <NavLink
                                        to="/login"
                                        className={secondaryButtonClass}
                                    >
                                        <LogIn size={18} />
                                        Login
                                    </NavLink>

                                    <NavLink
                                        to="/register"
                                        className={primaryButtonClass}
                                    >
                                        <UserPlus size={18} />
                                        Register
                                    </NavLink>
                                </>
                            )}

                        </div>

                        {/* Mobile Menu Toggle */}
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen((prev) => !prev)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-navigation"
                            className={`${iconButtonClass} lg:hidden`}
                        >
                            {isMenuOpen ? (
                                <X size={22} />
                            ) : (
                                <Menu size={22} />
                            )}
                        </button>

                    </div>
                </div>

                {/* Desktop Navigation Links */}
                <ul className="
                    hidden items-center justify-center
                    gap-2 border-t border-green-200/50
                    px-6 py-2 lg:flex
                ">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <li key={item.link}>
                                <NavLink
                                    to={item.link}
                                    className={getLinkClass}
                                    end={item.link === "/"}
                                >
                                    <Icon size={19} strokeWidth={1.8} />
                                    <span>{item.name}</span>
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div
                        id="mobile-navigation"
                        className="
                            border-t border-green-200/50
                            p-4 lg:hidden
                        "
                    >

                        <ul className="flex flex-col gap-2">
                            {menuItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <li key={item.link}>
                                        <NavLink
                                            to={item.link}
                                            className={getLinkClass}
                                            end={item.link === "/"}
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <Icon size={20} />
                                            <span>{item.name}</span>
                                        </NavLink>
                                    </li>
                                );
                            })}

                            <li>
                                <NavLink
                                    to="/search"
                                    className={getLinkClass}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <Search size={20} />
                                    Search
                                </NavLink>
                            </li>

                            <li>
                                <NavLink
                                    to="/wishlist"
                                    className={getLinkClass}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <Heart size={20} />
                                    Wishlist
                                </NavLink>
                            </li>
                        </ul>

                        {/* Mobile Authentication */}
                        <div className="
                            mt-4 grid gap-3
                            border-t border-green-200/60 pt-4
                        ">
                            {isAuthenticated ? (
                                <div className={`grid gap-3 ${showDashboard ? "grid-cols-2" : ""}`}>
                                    {showDashboard && (
                                        <NavLink
                                            to="/dashboard"
                                            className={secondaryButtonClass}
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            <LayoutDashboard size={20} />
                                            Dashboard
                                        </NavLink>
                                    )}

                                    <NavLink
                                        to="/profile"
                                        className={secondaryButtonClass}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <CircleUserRound size={20} />
                                        My Account
                                    </NavLink>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-3">
                                    <NavLink
                                        to="/login"
                                        className={secondaryButtonClass}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <LogIn size={18} />
                                        Login
                                    </NavLink>

                                    <NavLink
                                        to="/register"
                                        className={primaryButtonClass}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <UserPlus size={18} />
                                        Register
                                    </NavLink>
                                </div>
                            )}
                        </div>

                    </div>
                )}

            </nav>
        </header>
    );
}
