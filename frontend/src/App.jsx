import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskWithPagination from "./pages/TaskWithPagination";
import TaskWithoutPagination from "./pages/TaskWithoutPagination";
import AdminPanel from "./pages/AdminPanel";

const Layout = ({ children }) => (
  <>
    <Navbar />
    {children}
  </>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/tasks" element={
            <ProtectedRoute>
              <Layout><TaskWithPagination /></Layout>
            </ProtectedRoute>
          } />

          <Route path="/tasks-all" element={
            <ProtectedRoute>
              <Layout><TaskWithoutPagination /></Layout>
            </ProtectedRoute>
          } />

          <Route path="/admin" element={
            <ProtectedRoute adminOnly>
              <Layout><AdminPanel /></Layout>
            </ProtectedRoute>
          } />

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;