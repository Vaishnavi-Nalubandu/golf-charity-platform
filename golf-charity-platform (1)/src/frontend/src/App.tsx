import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Route, RouterProvider, useLocation } from "./components/Router";
import { AppProvider } from "./context/AppContext";
import AdminPage from "./pages/AdminPage";
import CharitiesPage from "./pages/CharitiesPage";
import CharityProfilePage from "./pages/CharityProfilePage";
import DashboardPage from "./pages/DashboardPage";
import HomePage from "./pages/HomePage";
import HowItWorksPage from "./pages/HowItWorksPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

const ROUTES_WITHOUT_LAYOUT = ["/login", "/signup"];

function AppContent() {
  const location = useLocation();
  const pathname = location.split("?")[0];
  const noLayout = ROUTES_WITHOUT_LAYOUT.includes(pathname);

  return (
    <div className="min-h-screen flex flex-col">
      {!noLayout && <Navbar />}
      <div className="flex-1">
        <Route path="/" exact>
          <HomePage />
        </Route>
        <Route path="/charities" exact>
          <CharitiesPage />
        </Route>
        <Route path="/charities/">
          {pathname.startsWith("/charities/") && pathname !== "/charities/" ? (
            <CharityProfilePage />
          ) : null}
        </Route>
        <Route path="/how-it-works" exact>
          <HowItWorksPage />
        </Route>
        <Route path="/pricing" exact>
          <HomePage />
        </Route>
        <Route path="/login" exact>
          <LoginPage />
        </Route>
        <Route path="/signup" exact>
          <SignupPage />
        </Route>
        <Route path="/dashboard" exact>
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        </Route>
        <Route path="/admin" exact>
          <ProtectedRoute adminOnly>
            <AdminPage />
          </ProtectedRoute>
        </Route>
      </div>
      {!noLayout && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <RouterProvider>
        <AppContent />
      </RouterProvider>
    </AppProvider>
  );
}
