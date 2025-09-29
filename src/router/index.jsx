import React, { Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SidebarLayout from "../layouts/SidebarLayout";

const Home = React.lazy(() => import("../views/home"));
const NotFound = React.lazy(() => import("../views/404"));

// 创建一个包装组件来处理懒加载
const LazyWrapper = ({ children }) => {
  const { t } = useTranslation('common');
  return (
    <Suspense fallback={<div>{t('loading')}</div>}>{children}</Suspense>
  );
};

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
    path: "*",
    element: (
      <LazyWrapper>
        <NotFound />
      </LazyWrapper>
    ),
  },
]);

export default router;