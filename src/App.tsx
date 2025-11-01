import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Layout from "./components/layout";
import NewUser from "./pages/NewUser";
import EditUser from "./pages/EditUser";
import ProtectedRoute from "./components/ProtectedRoute";

const App: React.FC = () => {

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/new" element={<NewUser />} />
        <Route path="/dashboard/edit/:id" element={<EditUser />} />
      </Route>
    </Routes>
  );
};

export default App;
