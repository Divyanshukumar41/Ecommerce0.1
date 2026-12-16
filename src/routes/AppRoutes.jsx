
import {
    createBrowserRouter,
} from "react-router";

import CustomerLayout from "../components/layouts/cuustomerLayout/CustomerLayout";
import AuthLayout from "../components/layouts/authRoute/AuthLayout";

import { lazy, Suspense } from "react";
import LinearDeterminate from "../common/Loader";
import Home from "../pages/Home";

const ProductFilterPage = lazy(() => import("../pages/ProductFilterPage"));
const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Regiser"));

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
]);

export default router;
