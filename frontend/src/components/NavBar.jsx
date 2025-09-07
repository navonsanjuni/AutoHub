import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";
import "./NavBar.css";

export default function NavBar() {
  const { isAuthenticated, isLoading, loginWithRedirect, logout, user } = useAuth0();
  const isAdmin = user?.['https://dev-cqspxi77o88ut6a8.us.auth0.com/roles']?.includes('admin');

  if (isLoading) return <div style={{height: "64px"}}></div>; // Prevent flash on refresh

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">AutoHub</Link>
      <div className="navbar-links">
        {!isAuthenticated ? (
          <>
            <button onClick={() => loginWithRedirect({ screen_hint: "signup" })}>Sign Up</button>
            <button onClick={() => loginWithRedirect()}>Sign In</button>
          </>
        ) : (
          <>
            <Link to="/cart">Cart</Link>
            <Link to="/checkout">Checkout</Link>
            <Link to="/profile">Profile</Link>
            {isAdmin && (
              <>
                <Link to="/admin">Admin</Link>
                <Link to="/admin/create-car">Add Car</Link>
                <Link to="/admin/delete-car">Delete Car</Link>
              </>
            )}
            <button onClick={() => logout({ returnTo: window.location.origin })}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}