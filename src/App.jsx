import { Route, Routes } from "react-router-dom";
import ProductPage from "./pages/ProductPage";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import CategoriesPage from "./pages/CategoriesPage";
import CategoryProductsPage from "./pages/CategoryProductsPage";
import ShopsPage from "./pages/ShopsPage";
import ShopPage from "./pages/ShopPage";
import OffersPage from "./pages/OffersPage";
import WishlistPage from "./pages/WishlistPage";
import NotFoundPage from "./pages/NotFoundPage";

import AboutPage from "./pages/info/AboutPage";
import ContactPage from "./pages/info/ContactPage";
import FaqPage from "./pages/info/FaqPage";
import PrivacyPage from "./pages/info/PrivacyPage";
import TermsPage from "./pages/info/TermsPage";

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import VerifyEmailPage from "./pages/auth/VerifyEmailPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

import AccountPage from "./pages/account/AccountPage";
import SettingsPage from "./pages/account/SettingsPage";
import CartPage from "./pages/account/CartPage";
import CheckoutPage from "./pages/account/CheckoutPage";
import OrdersPage from "./pages/account/OrdersPage";
import OrderPage from "./pages/account/OrderPage";
import OpenShopPage from "./pages/account/OpenShopPage";

import DashboardPage from "./pages/dashboard/DashboardPage";
import ProductsPage from "./pages/dashboard/ProductsPage";
import ProductFormPage from "./pages/dashboard/ProductFormPage";
import ShopOrdersPage from "./pages/dashboard/ShopOrdersPage";
import AdminOrdersPage from "./pages/dashboard/AdminOrdersPage";
import CategoriesAdminPage from "./pages/dashboard/CategoriesAdminPage";
import UsersPage from "./pages/dashboard/UsersPage";
import UserPage from "./pages/dashboard/UserPage";

import RequireAuth from "./components/auth/RequireAuth";

const STAFF = ["SELLER", "ADMIN"];
const SHOPPERS = ["USER", "SELLER"];

export default function App(){

  return (
    <Routes>
      {/* Store: open to everyone */}
      <Route path='/' element={<HomePage />} />
      <Route path='/shop' element={<HomePage />} />
      <Route path='/products/:id' element={<ProductPage />} />
      <Route path='/search' element={<SearchPage />} />
      <Route path='/categories' element={<CategoriesPage />} />
      <Route path='/categories/:id' element={<CategoryProductsPage />} />
      <Route path='/shops' element={<ShopsPage />} />
      <Route path='/shops/:slug' element={<ShopPage />} />
      <Route path='/offers' element={<OffersPage />} />
      <Route path='/wishlist' element={<WishlistPage />} />

      {/* Information */}
      <Route path='/about' element={<AboutPage />} />
      <Route path='/contact' element={<ContactPage />} />
      <Route path='/faq' element={<FaqPage />} />
      <Route path='/privacy' element={<PrivacyPage />} />
      <Route path='/terms' element={<TermsPage />} />

      {/* Sign in and password */}
      <Route path='/login' element={<LoginPage />} />
      <Route path='/register' element={<RegisterPage />} />
      <Route path='/verify-email' element={<VerifyEmailPage />} />
      <Route path='/forgot-password' element={<ForgotPasswordPage />} />
      <Route path='/reset-password' element={<ResetPasswordPage />} />

      {/* Signed-in customers */}
      <Route path='/profile' element={<RequireAuth><AccountPage /></RequireAuth>} />
      <Route path='/settings' element={<RequireAuth><SettingsPage /></RequireAuth>} />
      <Route path='/cart' element={<RequireAuth roles={SHOPPERS}><CartPage /></RequireAuth>} />
      <Route path='/checkout' element={<RequireAuth roles={SHOPPERS}><CheckoutPage /></RequireAuth>} />
      <Route path='/orders' element={<RequireAuth><OrdersPage /></RequireAuth>} />
      <Route path='/orders/:id' element={<RequireAuth><OrderPage /></RequireAuth>} />
      <Route path='/open-shop' element={<RequireAuth roles={["USER"]}><OpenShopPage /></RequireAuth>} />

      {/* Sellers and admins */}
      <Route path='/dashboard' element={<RequireAuth roles={STAFF}><DashboardPage /></RequireAuth>} />
      <Route path='/dashboard/products' element={<RequireAuth roles={STAFF}><ProductsPage /></RequireAuth>} />
      <Route path='/dashboard/products/new' element={<RequireAuth roles={STAFF}><ProductFormPage /></RequireAuth>} />
      <Route path='/dashboard/products/:id/edit' element={<RequireAuth roles={STAFF}><ProductFormPage /></RequireAuth>} />
      <Route path='/dashboard/shop-orders' element={<RequireAuth roles={["SELLER"]}><ShopOrdersPage /></RequireAuth>} />

      {/* Admins only */}
      <Route path='/dashboard/orders' element={<RequireAuth roles={["ADMIN"]}><AdminOrdersPage /></RequireAuth>} />
      <Route path='/dashboard/categories' element={<RequireAuth roles={["ADMIN"]}><CategoriesAdminPage /></RequireAuth>} />
      <Route path='/dashboard/users' element={<RequireAuth roles={["ADMIN"]}><UsersPage /></RequireAuth>} />
      <Route path='/dashboard/users/:id' element={<RequireAuth roles={["ADMIN"]}><UserPage /></RequireAuth>} />

      {/* Any other address */}
      <Route path='*' element={<NotFoundPage />} />
    </Routes>
  )

}
