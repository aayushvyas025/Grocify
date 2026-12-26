import { lazy } from "react";
import { Route, Routes } from "react-router-dom";

const HomePage = lazy(() => import("../pages/Home"));
const AuthPage = lazy(() => import("../pages/Auth"));
const AllProductsPage = lazy(() => import("../pages/AllProducts"));
const CheckoutPage = lazy(() => import("../pages/Checkout"));
const DeliveryDetailsPage = lazy(() => import("../pages/DeliveryDetails"));
const FlashDealsPage = lazy(() => import("../pages/FlashDeals"));
const NotFoundPage = lazy(() => import("../pages/NotFound"));
const OrderTrackingPage = lazy(() => import("../pages/OrderTracking"));
const ProductPage = lazy(() => import("../pages/Product"));
const SerachOrderResultPage = lazy(() => import("../pages/SearchOrderResult"));
const UserOrderPage = lazy(() => import("../pages/UserOrder"));

function MainRoutes() {
  const user = false;
  return (
    <Routes>
      <Route path={"/"} element={<HomePage />} />
    </Routes>
  );
}

export default MainRoutes;
