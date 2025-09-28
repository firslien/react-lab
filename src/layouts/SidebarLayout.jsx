import React from "react";
import { Layout, Menu } from "antd";
import { Link, Outlet, useLocation } from "react-router-dom";

const { Sider, Content, Header } = Layout;

const items = [
  {
    key: "/products",
    label: <Link to="/products">产品</Link>,
  },
  {
    key: "/orders",
    label: <Link to="/orders">订单</Link>,
  }
];

export default function SidebarLayout() {
  const location = useLocation();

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
          React-Lab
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
        <Header style={{ background: "#fff" }} />
        <Content style={{ margin: 16 }}>
          <div style={{ padding: 16, background: "#fff", minHeight: 360 }}>
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}