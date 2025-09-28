import React from "react";
import { Layout, Menu, Dropdown } from "antd";
import { Link, Outlet, useLocation } from "react-router-dom";
import { UserOutlined, LoginOutlined } from '@ant-design/icons';
import { useUser } from '../contexts/UserContext';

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
  const { user, logout } = useUser();
  
  const handleMenuClick = (e) => {
    if (e.key === 'logout') {
      logout();
    }
  };
  
  const menuItems = [
    {
      key: 'logout',
      label: '退出登录',
    },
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
        <Header style={{ background: "#fff", padding: "0 16px", display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
          {user ? (
            <Dropdown menu={{ items: menuItems, onClick: handleMenuClick }}>
              <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <UserOutlined style={{ marginRight: 8 }} />
                <span>{user.name}</span>
              </div>
            </Dropdown>
          ) : (
            <Link to="/login" style={{ display: 'flex', alignItems: 'center' }}>
              <LoginOutlined style={{ marginRight: 8 }} />
              <span>登录</span>
            </Link>
          )}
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