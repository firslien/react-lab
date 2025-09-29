import React from "react";
import { Layout, Menu } from "antd";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../components/LanguageSwitcher";

const { Sider, Content, Header } = Layout;

export default function SidebarLayout() {
  const location = useLocation();
  const { t } = useTranslation('navigation');

  const items = [
    {
      key: "/products",
      label: <Link to="/products">{t('menu.products')}</Link>,
    },
    {
      key: "/orders",
      label: <Link to="/orders">{t('menu.orders')}</Link>,
    }
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider collapsible>
        <div
          style={{ 
            height: 48, 
            margin: 16, 
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#1890ff",
            fontSize: "20px",
            fontWeight: "bold"
          }}
        >
{t('appName')}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={items}
          style={{ background: 'transparent' }}
        />
      </Sider>
      <Layout>
        <Header style={{ background: "#fff", padding: "0 24px", display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
          <LanguageSwitcher />
        </Header>
        <Content style={{ margin: 16 }}>
          <div style={{ padding: 16, background: "#fff", minHeight: 360 }}>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}