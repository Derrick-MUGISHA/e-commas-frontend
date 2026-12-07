import Footer from "../components/share/Footer";
import Navigation from "../components/share/Navigation";
import { quickLinks, socialLinks, supportLinks } from "../data/Footer";
import { navigationItems } from "../data/navigation";
import { useMe } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useWishlist } from "../hooks/useWishlist";

export default function UserLayout({ children }) {
  const { data: user } = useMe();
  const { data: cart } = useCart();
  const { items: wishlist } = useWishlist();

  return (
    <>
      <Navigation
        menuItems={navigationItems}
        isAuthenticated={Boolean(user)}
        userEmail={user?.email}
        showDashboard={["SELLER", "ADMIN"].includes(user?.role)}
        cartCount={cart?.itemCount || 0}
        wishlistCount={wishlist.length}
      />
      {children}
      <Footer socialLinks={socialLinks} quickLinks={quickLinks} supportLinks={supportLinks} />
    </>
  );
}
