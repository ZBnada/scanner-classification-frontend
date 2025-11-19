// App.tsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";

// Renommer Dashboard/Home en DashboardHome pour éviter la confusion
import DashboardHome from "./pages/Dashboard/Home";
import Employees from "./pages/Dashboard/ManageEmployee/Employees";
import Documents from "./pages/Dashboard/ManageDocuments/Documents";
import AddEmployee from "./pages/Dashboard/ManageEmployee/AddEmployee";
import EditEmployee from "./pages/Dashboard/ManageEmployee/EditEmployee";
import ForgotPasswordForm from "./components/auth/ForgotPasswordForm";
import ResetPasswordForm from "./components/auth/ResetPasswordForm";

// NOUVELLE PAGE HOME (Landing Page)
import Home from "./pages/Home";

import { getCurrentUser, isAuthenticated } from "./services/authService";

// Composant de protection des routes
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiresAdmin?: boolean;
}

const ProtectedRoute = ({ children, requiresAdmin = false }: ProtectedRouteProps) => {
  const authenticated = isAuthenticated();
  const currentUser = getCurrentUser();

  if (!authenticated) {
    return <Navigate to="/signin" replace />;
  }

  if (requiresAdmin && currentUser?.role !== "admin") {
    return <Navigate to="/admin" replace />;
  }

  return <>{children}</>;
};

// Layout wrapper pour admin
const AdminLayout = () => <AppLayout />;

export default function App() {
  return (
    <>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* ==================== PUBLIC ROUTES ==================== */}
          {/* Landing Page - Accessible à tous */}
          <Route path="/" element={<Home />} />
          
          {/* Auth Routes */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/reset-password" element={<ForgotPasswordForm />} />
          <Route path="/reset-password/confirm" element={<ResetPasswordForm />} />

          {/* ==================== PROTECTED ADMIN ROUTES ==================== */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="profile" element={<UserProfiles />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="blank" element={<Blank />} />
            
            {/* Employees - Admin Only */}
            <Route 
              path="manage-employees" 
              element={
                <ProtectedRoute requiresAdmin={true}>
                  <Employees />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="manage-employees/add" 
              element={
                <ProtectedRoute requiresAdmin={true}>
                  <AddEmployee />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="manage-employees/edit/:id" 
              element={
                <ProtectedRoute requiresAdmin={true}>
                  <EditEmployee />
                </ProtectedRoute>
              } 
            />
            
            {/* Documents */}
            <Route path="manage-documents" element={<Documents />} />
            
            {/* Forms & Tables */}
            <Route path="form-elements" element={<FormElements />} />
            <Route path="basic-tables" element={<BasicTables />} />
            
            {/* UI Elements */}
            <Route path="alerts" element={<Alerts />} />
            <Route path="avatars" element={<Avatars />} />
            <Route path="badge" element={<Badges />} />
            <Route path="buttons" element={<Buttons />} />
            <Route path="images" element={<Images />} />
            <Route path="videos" element={<Videos />} />
            
            {/* Charts */}
            <Route path="line-chart" element={<LineChart />} />
            <Route path="bar-chart" element={<BarChart />} />
          </Route>

          {/* ==================== FALLBACK ROUTE ==================== */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </>
  );
}