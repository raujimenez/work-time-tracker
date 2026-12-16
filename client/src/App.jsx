import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { Layout } from "antd";

import TopBar from "./components/TopBar";
import Signup from "./components/userCreation/Signup";
import Login from "./components/userCreation/Login";
import Dashboard from "./components/Dashboard";
import CreateTask from "./components/tasks/CreateTask";
import CreateTaskDevelopment from "./components/tasks/CreateTaskDevelopment";
import ManageTask from "./components/tasks/ManageTask";

const isLoggedIn = () =>
  localStorage.getItem("loggedin") === "true" && Boolean(localStorage.getItem("token"));

const RequireAuth = ({ children }) =>
  isLoggedIn() ? children : <Navigate to="/login" replace />;

const RedirectIfLoggedIn = ({ children }) =>
  isLoggedIn() ? <Navigate to="/dashboard" replace /> : children;

function App() {
  return (
    <div className="App">
      <Layout style={{ minHeight: "100vh" }}>
      <Router>
        <TopBar />
          <Routes>
            <Route path="/signup" element={<RedirectIfLoggedIn><Signup /></RedirectIfLoggedIn>} />
            <Route path="/login" element={<RedirectIfLoggedIn><Login /></RedirectIfLoggedIn>} />
            <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
            <Route path="/create-task" element={<RequireAuth><CreateTask /></RequireAuth>} />
            <Route path="/create-task/development" element={<RequireAuth><CreateTaskDevelopment /></RequireAuth>} />
            <Route path="/manage-task" element={<RequireAuth><ManageTask /></RequireAuth>} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </Router>
      </Layout>
    </div>
  );
}

export default App;
