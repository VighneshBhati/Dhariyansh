import React, { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatBot from "./components/ChatBot";
import CartDrawer from "./src/components/CartDrawer";
import { CartProvider } from "./src/context/CartContext";
import { AuthProvider } from "./src/context/AuthContext";

// Pages — eager loaded for instant render
import Home from "./src/pages/Home";
import Consoles from "./src/pages/Consoles";
import Games from "./src/pages/Games";
import Accessories from "./src/pages/Accessories";
import Sell from "./src/pages/Sell";
import AuthPage from "./src/pages/AuthPage";
import ProfilePage from "./src/pages/ProfilePage";

// Admin
import AdminLayout from "./src/components/admin/AdminLayout";
import LoginPage from "./src/pages/admin/LoginPage";
import AdminDashboard from "./src/pages/admin/AdminDashboard";
import AdminInventory from "./src/pages/admin/AdminInventory";
import AdminSellRequests from "./src/pages/admin/AdminSellRequests";
import AdminSettings from "./src/pages/admin/AdminSettings";

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-display overflow-x-hidden">
    <Header />
    <div className="flex-1">{children}</div>
    <Footer />
    <ChatBot />
    <CartDrawer />
  </div>
);

const App: React.FC = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>
          {/* Auth — standalone page */}
          <Route path="/auth" element={<AuthPage />} />

          {/* Admin — standalone layout */}
          <Route path="/admin/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="inventory" element={<AdminInventory />} />
            <Route path="requests" element={<AdminSellRequests />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Main public pages — all flat routes, no nested Routes */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/consoles" element={<MainLayout><Consoles /></MainLayout>} />
          <Route path="/games" element={<MainLayout><Games /></MainLayout>} />
          <Route path="/accessories" element={<MainLayout><Accessories /></MainLayout>} />
          <Route path="/sell" element={<MainLayout><Sell /></MainLayout>} />
          <Route path="/profile" element={<MainLayout><ProfilePage /></MainLayout>} />

          {/* Catch-all → home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
