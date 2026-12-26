import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import UserAccountLayout from "../layout/UserAccountLayout";

const HomePage = lazy(() => import("../pages/Home"));
const AuthPage = lazy(() => import("../pages/Auth"));
const AllProductsPage = lazy(() => import("../pages/AllProducts"));
const CheckoutPage = lazy(() => import("../pages/Checkout"));
const DeliveryDetailsPage = lazy(() => import("../pages/DeliveryDetails"));
const FlashDealsPage = lazy(() => import("../pages/FlashDeals"));
const NotFoundPage = lazy(() => import("../pages/NotFound"));
const OrderTrackingPage = lazy(() => import("../pages/OrderTracking"));
const ProductPage = lazy(() => import("../pages/Product"));
const SearchOrderResultPage = lazy(() => import("../pages/SearchOrderResult"));
const UserOrderPage = lazy(() => import("../pages/UserOrder"));

function MainRoutes() {
  const user = false;
  return (
    <Routes>
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<AllProductsPage />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/search" element={<SearchOrderResultPage />} />
        <Route path="/deals" element={<FlashDealsPage />} />
        {/* <Route
          path="/user"
          element={
            user ? (
              <UserAccountLayout />
            ) : (
              <Navigate to="/auth?state=login" replace />
            )
          }
        >
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="order" element={<UserOrderPage />} />
          <Route path="order/:id" element={<OrderTrackingPage />} />
          <Route path="delivery-details" element={<DeliveryDetailsPage />} />
        </Route> */}
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default MainRoutes;
