import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useLocation,
} from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import { CartProvider } from "./context/CartContext";
import { OrderProvider } from "./context/OrderContext";

const ApiProducts = lazy(() => import("./components/ApiProducts"));
const Playground = lazy(() => import("./components/Playground"));
const ProductDetails = lazy(() => import("./components/ProductDetails"));
const Orders = lazy(() => import("./components/Orders"));

function AppRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <ErrorBoundary key={pathname}>
      <Suspense
        fallback={
          <div
            role="status"
            aria-atomic="true"
            className="flex min-h-75 items-center justify-center py-16"
          >
            <div
              aria-hidden="true"
              className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600"
            />
            <span className="sr-only">Loading page...</span>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<ApiProducts />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <CartProvider>
          <OrderProvider>
            <header className="border-b border-slate-200 bg-white px-4 py-3 shadow-xs">
              <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-bold tracking-tight text-slate-900">
                  Frontend Master Lab
                </span>
                <nav className="flex flex-wrap gap-2">
                  <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`
                    }
                  >
                    <span aria-hidden="true">🛒 </span>Shopping Cart
                  </NavLink>
                  <NavLink
                    to="/playground"
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`
                    }
                  >
                    <span aria-hidden="true">🧪 </span>Playground (Form Wizard)
                  </NavLink>
                  <NavLink
                    to="/orders"
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        isActive
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      }`
                    }
                  >
                    <span aria-hidden="true">📦 </span>Orders
                  </NavLink>
                </nav>
              </div>
            </header>

            <main>
              <AppRoutes />
            </main>
          </OrderProvider>
        </CartProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
