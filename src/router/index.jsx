import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import SidebarLayout from "../layouts/SidebarLayout";

const Home = React.lazy(() => import("../views/home"));
const Login = React.lazy(() => import("../views/login"));
const NotFound = React.lazy(() => import("../views/404"));

// 创建一个包装组件来处理懒加载
const LazyWrapper = ({ children }) => (
  <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
);

const Products = React.lazy(() => import("../views/products"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <SidebarLayout />,
    children: [
      {
        index: true,
        element: (
          <LazyWrapper>
            <Home />
          </LazyWrapper>
        ),
      },
      {
        path: "products",
        element: (
          <LazyWrapper>
            <Products />
          </LazyWrapper>
        ),
      },
],
  },
   {
    path: "login",
    element: (
      <LazyWrapper>
        <Login />
      </LazyWrapper>
    ),
  },
  {
    path: "*",
    element: (
      <LazyWrapper>
        <NotFound />
      </LazyWrapper>
    ),
  },
]);

export default router;