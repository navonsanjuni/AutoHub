import { Routes, Route } from "react-router-dom";
import Container from "@mui/material/Container";
import NavBar from "./components/NavBar";
import SyncUser from "./components/SyncUser";
import Home from "./pages/Home";
import CarDetail from "./pages/CarDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Profile from "./pages/Profile";
import Footer from "./components/Footer";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import CreateCarForm from "./components/CreateCarForm";
import DeleteCarForm from "./admin/DeleteCarForm";
import AdminSidebar from "./admin/AdminSidebar";
import { useAuth0 } from '@auth0/auth0-react';

export default function App() {
  const { user, isAuthenticated, isLoading } = useAuth0();
  const isAdmin = user?.['https://dev-cqspxi77o88ut6a8.us.auth0.com/roles']?.includes('admin');

  if (isLoading) return <div>Loading...</div>; // Show a spinner or message

  return (
    <>
      <NavBar />
      <SyncUser />
      <div style={{ display: 'flex' }}>
        {isAuthenticated && isAdmin ? (
          <>
            <AdminSidebar />
            <Container maxWidth="lg" sx={{ mt: 10, mb: 10 }}>
              <Routes>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/create-car" element={<CreateCarForm onCreated={() => window.location.href = '/'} />} />
                <Route path="/admin/delete-car" element={<DeleteCarForm onDeleted={() => window.location.href = '/'} />} />
              </Routes>
            </Container>
          </>
        ) : (
          <Container maxWidth="lg" sx={{ mt: 10, mb: 10 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cars/:id" element={<CarDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </Container>
        )}
      </div>
      <Footer />
    </>
  );
}