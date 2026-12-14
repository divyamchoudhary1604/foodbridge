import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import { FoodProvider } from "./context/FoodContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import ErrorBoundary from "./components/common/ErrorBoundary";
import PageLoader from "./components/common/PageLoader";

// Keep Home eagerly loaded for fast initial paint; lazy-load secondary routes for code splitting
import Home from "./pages/Home";

const FoodList = lazy(() => import("./pages/FoodList"));
const FoodDetails = lazy(() => import("./pages/FoodDetails"));
const DonateFood = lazy(() => import("./pages/DonateFood"));
const VolunteerDelivery = lazy(() => import("./pages/VolunteerDelivery"));
const RecipeIdeas = lazy(() => import("./pages/RecipeIdeas"));
const GitHubViewer = lazy(() => import("./pages/GitHubViewer"));
const Cart = lazy(() => import("./pages/Cart"));
const About = lazy(() => import("./pages/About"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const NotFound = lazy(() => import("./pages/NotFound"));
const ImpactDashboard = lazy(() => import("./pages/ImpactDashboard"));

// Dashboard nested pages (code-split into separate chunks)
const DashboardLayout = lazy(() => import("./pages/dashboard/DashboardLayout"));
const DashboardOverview = lazy(() => import("./pages/dashboard/DashboardOverview"));
const MyDonations = lazy(() => import("./pages/dashboard/MyDonations"));
const MyClaims = lazy(() => import("./pages/dashboard/MyClaims"));
const RescueChecklist = lazy(() => import("./pages/dashboard/RescueChecklist"));
const VolunteerDashboard = lazy(() => import("./pages/dashboard/VolunteerDashboard"));
const NGODashboard = lazy(() => import("./pages/dashboard/NGODashboard"));

import "./styles/global.css";

/**
 * Root Application with Role-Based Access Control (RBAC),
 * Route-level Code Splitting (React.lazy + Suspense), and ErrorBoundary.
 */
function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <FoodProvider>
            <Navbar />

            <ErrorBoundary>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/food" element={<FoodList />} />
                  <Route path="/food/:id" element={<FoodDetails />} />
                  <Route path="/recipes" element={<RecipeIdeas />} />
                  <Route path="/github" element={<GitHubViewer />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />

                  {/* Protected: Donors + Admin */}
                  <Route
                    path="/donate"
                    element={
                      <ProtectedRoute allowedRoles={["Donor", "Admin"]}>
                        <DonateFood />
                      </ProtectedRoute>
                    }
                  />

                  {/* Protected: Volunteers + Admin */}
                  <Route
                    path="/deliveries"
                    element={
                      <ProtectedRoute allowedRoles={["Volunteer", "Admin"]}>
                        <VolunteerDelivery />
                      </ProtectedRoute>
                    }
                  />

                  {/* Dashboard with Nested Routes */}
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <DashboardLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<DashboardOverview />} />

                    {/* Impact Dashboard — all authenticated users */}
                    <Route path="impact" element={<ImpactDashboard />} />

                    {/* Donor Dashboard */}
                    <Route
                      path="my-donations"
                      element={
                        <ProtectedRoute allowedRoles={["Donor", "Admin"]}>
                          <MyDonations />
                        </ProtectedRoute>
                      }
                    />

                    {/* Volunteer Dashboard */}
                    <Route
                      path="volunteer"
                      element={
                        <ProtectedRoute allowedRoles={["Volunteer", "Admin"]}>
                          <VolunteerDashboard />
                        </ProtectedRoute>
                      }
                    />

                    {/* NGO Dashboard */}
                    <Route
                      path="ngo"
                      element={
                        <ProtectedRoute allowedRoles={["NGO", "Admin"]}>
                          <NGODashboard />
                        </ProtectedRoute>
                      }
                    />

                    {/* NGO Claims */}
                    <Route
                      path="my-claims"
                      element={
                        <ProtectedRoute allowedRoles={["NGO", "Admin"]}>
                          <MyClaims />
                        </ProtectedRoute>
                      }
                    />

                    {/* Volunteer Checklist */}
                    <Route
                      path="checklist"
                      element={
                        <ProtectedRoute allowedRoles={["Volunteer", "Admin"]}>
                          <RescueChecklist />
                        </ProtectedRoute>
                      }
                    />
                  </Route>

                  {/* 404 */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>

            <Footer />
          </FoodProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
