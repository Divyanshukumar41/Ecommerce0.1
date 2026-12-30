import { createBrowserRouter } from "react-router";

import CustomerLayout from "../components/layouts/cuustomerLayout/CustomerLayout";
import AuthLayout from "../components/layouts/authRoute/AuthLayout";

import { lazy, Suspense } from "react";
import LinearDeterminate from "../common/Loader";
import Home from "../pages/customer/Home";
import AdminLayout from "../components/layouts/admin/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import ProtectedRoleBaseRoute from "./ProtectedRoleBaseRoute";
import { roles } from "../utils/role";
import Cart from "../pages/customer/Cart";
import Checkout from "../pages/customer/Checkout";

const ProductFilterPage = lazy(
  () => import("../pages/customer/ProductFilterPage"),
);
const Login = lazy(() => import("../pages/auth/Login"));
const Register = lazy(() => import("../pages/auth/Regiser"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <CustomerLayout />,
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<LinearDeterminate />}>
            <Home />
          </Suspense>
        ),
      },
      {
        path: "products/:id?",
        element: (
          <Suspense fallback={<LinearDeterminate />}>
            <ProductFilterPage />
          </Suspense>
        ),
      },
      {
        path: "cart",
        element: (
          <Suspense fallback={<LinearDeterminate />}>
            <Cart />
          </Suspense>
        ),
      },
      {
        path: "/",
        element: <ProtectedRoleBaseRoute allowedRoles={["Customer"]} />,
        children: [
          {
            path: "checkout",
            element: (
              <Suspense fallback={<LinearDeterminate />}>
                <Checkout />
              </Suspense>
            ),
          },
        ],
      },
    ],
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: (
          <Suspense fallback={<LinearDeterminate />}>
            <Login />
          </Suspense>
        ),
      },
      {
        path: "register",
        element: (
          <Suspense fallback={<LinearDeterminate />}>
            <Register />
          </Suspense>
        ),
      },
    ],
  },

  {
    path: "/admin",
    element: (
      <ProtectedRoleBaseRoute allowedRoles={[roles.ADMIN]}>
        <AdminLayout />
      </ProtectedRoleBaseRoute>
    ),
    children: [
      {
        path: "dashboard",
        element: (
          <Suspense fallback={<LinearDeterminate />}>
            <Dashboard />
          </Suspense>
        ),
      },
    ],
  },
]);

export default router;
