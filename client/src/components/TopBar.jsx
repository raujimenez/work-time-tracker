import React from "react";
import { Link } from "react-router-dom";
import { Layout, Menu } from "antd";

const TopBar = () => {
  const items = [
    { key: "dashboard", label: <Link to="/dashboard">Dashboard</Link> },
    { key: "login", label: <Link to="/login">Login</Link> },
    { key: "signup", label: <Link to="/signup">Create Account</Link> },
    {
      key: "logout",
      label: <Link to="/login" onClick={() => localStorage.clear()}>Logout</Link>,
    },
  ];

  return (
    <Layout.Header>
      <Menu theme="dark" mode="horizontal" selectable={false} items={items} />
    </Layout.Header>
  );
};

export default TopBar;
