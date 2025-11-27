import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import StorePage from "./pages/StorePage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import ProductDetailsPage from "./pages/ProductDetailsPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { RequireAdmin, RequireAuth } from "./components/ProtectedRoutes.jsx";

function App() {
  return (
    <div data-theme="business" className="min-h-screen flex flex-col">
      <AuthProvider>
        <CartProvider>
          <Navbar />

          <main className="flex-1">
            <div className="max-w-6xl mx-auto px-4 py-6">
              <Routes>
                <Route path="/" element={<Navigate to="/store" replace />} />
                <Route path="/store" element={<StorePage />} />

                <Route path="/auth/login" element={<LoginPage />} />

                <Route
                  path="/cart"
                  element={
                    <RequireAuth>
                      <CartPage />
                    </RequireAuth>
                  }
                />

                <Route
                  path="/admin"
                  element={
                    <RequireAdmin>
                      <AdminPage />
                    </RequireAdmin>
                  }
                />

                <Route path="/products/:productId" element={<ProductDetailsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </div>
          </main>

          <Footer />
        </CartProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
